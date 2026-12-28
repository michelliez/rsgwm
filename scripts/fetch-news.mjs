// Fetches Federal Reserve press release titles, translates them into Chinese with an
// open-source model running on this machine, and saves public/news.json.
import { writeFile } from 'node:fs/promises';
import { getLlama, LlamaChatSession, QwenChatWrapper, resolveModelFile } from 'node-llama-cpp';
import { sameNumbers } from './same-numbers.mjs';

const FEED = 'https://www.federalreserve.gov/feeds/press_all.xml';
// These name individual people and banks, and aren't market news.
const SKIPPED_CATEGORIES = ['Enforcement Actions', 'Orders on Banking Applications'];
const MODEL = 'hf:Qwen/Qwen3-4B-GGUF/Qwen3-4B-Q4_K_M.gguf';
const STORY_COUNT = 8;
const PROMPT = `You translate Federal Reserve press release titles into Simplified Chinese for a financial news site.
Translate the whole title. Keep every number, percentage and date exact, in digits where the English uses digits. $1 billion is 10亿美元. "Billions" is 数十亿 and "millions" is 数百万.
Federal Reserve is 美联储, Federal Reserve Board is 美联储理事会, Federal Open Market Committee or FOMC is 联邦公开市场委员会, and Agencies is 美国监管机构.
To finalize a rule is 敲定规则, appraisal is 房产评估, threshold is 门槛, higher-priced mortgage loans is 高价抵押贷款, truth in lending is 诚信贷款, consumer leasing is 消费者租赁, credit union is 信用合作社, intermediary is 中介机构, discount rate is 贴现率.
Leave no English words except names such as FedNow, and put no spaces between Chinese characters.
Reply with the Chinese title only.`;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

function field(item, name) {
  const text = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '';
  return text
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ENTITIES[name])
    .trim();
}

const response = await fetch(FEED, { signal: AbortSignal.timeout(20_000) });
if (!response.ok) throw new Error(`${FEED} returned ${response.status}`);

const stories = ((await response.text()).match(/<item>[\s\S]*?<\/item>/g) ?? [])
  .filter(item => !SKIPPED_CATEGORIES.includes(field(item, 'category')))
  .map(item => ({ title: field(item, 'title'), url: field(item, 'link'), date: new Date(field(item, 'pubDate')) }))
  .filter(story => story.title && story.url.startsWith('https://www.federalreserve.gov/') && !isNaN(story.date))
  .sort((a, b) => b.date - a.date);

function isGoodTranslation(english, chinese) {
  return /[\u3400-\u9fff]/.test(chinese)
    && !chinese.includes('\n')
    && !/\b[a-z]{3,}\b/.test(chinese) // an ordinary English word was left in
    && sameNumbers(english, chinese);
}

const llama = await getLlama({ gpu: false, logLevel: 'error' });
const model = await llama.loadModel({ modelPath: await resolveModelFile(MODEL, 'models') });
const context = await model.createContext({ contextSize: 2048 });
const sequence = context.getSequence();

const news = [];
for (const story of stories) {
  if (news.length === STORY_COUNT) break;
  const session = new LlamaChatSession({
    contextSequence: sequence,
    chatWrapper: new QwenChatWrapper({ thoughts: 'discourage' }),
    systemPrompt: PROMPT
  });
  const titleZh = (await session.prompt(story.title, { temperature: 0, maxTokens: 300 })).trim()
    .replace(/。$/, '')
    .replace(/(?<=[\u3400-\u9fff]) +(?=[\u3400-\u9fff])/g, '');
  session.dispose();

  if (isGoodTranslation(story.title, titleZh)) {
    news.push({ ...story, titleZh });
  } else {
    console.log(`Skipped, translation failed the check: ${story.title} -> ${titleZh}`);
  }
}

if (!news.length) throw new Error('No headlines were translated');
await writeFile('public/news.json', JSON.stringify(news, null, 2));
console.log(`Saved ${news.length} headlines`);
process.exit();
