import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Heading, Reveal } from './motion';
import TradingViewWidget from './TradingViewWidget';

const feedConfig = {
  feedMode: 'market',
  market: 'stock',
  displayMode: 'regular',
  width: '100%',
  height: '100%',
  colorTheme: 'light',
  isTransparent: true
};

const headingStyle = 'mb-8 text-[2rem] md:text-[2.5rem]';

// Headlines come from scripts/fetch-news.mjs. If that file is missing, the
// TradingView feed (English headlines only) is shown instead.
export default function MarketNews({ language }) {
  const [news, setNews] = useState(null);
  const [failed, setFailed] = useState(false);
  const zh = language !== 'en';
  const tr = (en, zhText) => zh ? zhText : en;

  useEffect(() => {
    fetch('/news.json')
      .then(response => response.json())
      .then(setNews)
      .catch(() => setFailed(true));
  }, []);

  if (failed) {
    return (
      <>
        <Heading className={headingStyle}>{tr('Latest Market News', '最新市场新闻')}</Heading>
        <div className="rounded-3xl border border-line p-3">
          <TradingViewWidget type="timeline" config={feedConfig} language={language} height={600} />
        </div>
      </>
    );
  }
  if (!news) return <div className="min-h-[40rem]" />;

  const date = new Intl.DateTimeFormat(zh ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });

  return (
    <>
      <Heading className={headingStyle}>{tr('Federal Reserve News', '美联储新闻')}</Heading>
      <ul className="grid gap-4 md:grid-cols-2">
        {news.map((story, i) => (
          <li key={story.url}>
            <Reveal delay={(i % 2) * 0.1} className="h-full">
              <a
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-8 rounded-[1.25rem] bg-sand p-6 transition-colors duration-300 hover:bg-pine hover:text-white md:p-7"
              >
                <h3 className="text-xl leading-snug">{zh ? story.titleZh : story.title}</h3>
                <span className="flex items-center justify-between text-sm text-muted transition-colors duration-300 group-hover:text-white">
                  <span>{tr('Federal Reserve', '美联储')} · <time dateTime={story.date}>{date.format(new Date(story.date))}</time></span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted">
        {tr(
          'Source: Board of Governors of the Federal Reserve System. RockyStream is not affiliated with or endorsed by the Federal Reserve.',
          '来源：美国联邦储备系统理事会。RockyStream 与美联储没有关联，也未获其认可。标题由 AI 自动翻译，仅供参考，请以英文原文为准。'
        )}
      </p>
    </>
  );
}
