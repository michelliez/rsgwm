// pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import { getTeamMembers } from '../teamMembers';
import TradingViewWidget from '../components/TradingViewWidget';
import Carousel from '../components/Carousel';
import { ButtonLink, ClosingPanel, PhotoPanel, RuledList, Section, SectionHeading, Stats, StreamPanel } from '../components/ui';
import { Bubbles, Counter, Heading, Reveal, Words } from '../components/motion';

const tickerConfig = {
  symbols: [
    { proName: 'AMEX:SPY', title: 'S&P 500 ETF' },
    { proName: 'NASDAQ:QQQ', title: 'NASDAQ-100 ETF' },
    { proName: 'FRED:DGS10', title: '10Y Treasury' }
  ],
  colorTheme: 'light',
  isTransparent: true,
  showSymbolLogo: false,
  displayMode: 'compact'
};

export default function Home({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  const services = [
    { title: t.services.wealth.title, desc: tr('Proprietary quantitative investment strategies', '专有量化投资策略'), photo: photos.planning },
    { title: t.services.asset.title, desc: tr('Global protection solutions', '全球资产保护方案'), photo: photos.towers },
    { title: t.services.estate.title, desc: tr('Multi-generational wealth transfer', '多代财富传承'), photo: photos.meeting },
    { title: t.services.financial.title, desc: tr('Cross-border transaction expertise', '跨境交易专业知识'), photo: photos.city }
  ];

  return (
    <>
      <div className="xl:pt-5">
        <PhotoPanel photo={photos.bridge} camera className="flex min-h-[calc(100svh-5.5rem)] items-end p-6 md:p-10 lg:p-15 xl:min-h-[calc(100svh-2.5rem)]">
          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <h1 className="text-[2.75rem] md:text-[4rem]">
                <Heading as="span" delay={0.4} className="block">{t.hero.title}</Heading>
                <Heading as="span" delay={0.6} className="block">{t.hero.subtitle}</Heading>
              </h1>
              <Words delay={0.8} className="mt-5 max-w-xl leading-relaxed md:text-lg">{t.hero.description}</Words>
              <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3 md:gap-6">
                <ButtonLink to="/contact" variant="white">{t.hero.cta}</ButtonLink>
                <ButtonLink to="/overview" variant="glass">{t.hero.learn}</ButtonLink>
              </Reveal>
            </div>
            <div className="flex items-end justify-between gap-6 lg:flex-col lg:gap-24">
              <div className="glass w-64 rounded-[1.25rem] p-6">
                <p className="text-[2.5rem] leading-tight"><Counter value="300+" /></p>
                <p className="mt-1">{t.stats.clients}</p>
              </div>
              <button
                type="button"
                onClick={() => document.getElementById('explore').scrollIntoView({ behavior: 'smooth' })}
                className="hidden min-h-11 cursor-pointer items-center gap-2 text-[0.9rem] lg:flex"
              >
                {tr('Scroll to Explore', '向下探索')}
                <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" />
              </button>
            </div>
          </div>
        </PhotoPanel>
      </div>

      <div id="explore" className="mx-auto flex max-w-[85rem] scroll-mt-4 flex-col gap-3 px-5 pt-8 md:flex-row md:items-center md:gap-8 md:px-10 lg:px-15">
        <div className="min-w-0 flex-1">
          <TradingViewWidget type="ticker-tape" config={tickerConfig} language={language} height={46} />
        </div>
        <Link to="/market-insights" className="flex min-h-11 items-center whitespace-nowrap text-[0.9rem] font-medium text-moss hover:underline">
          {tr('View Market Insights →', '查看市场洞察 →')}
        </Link>
      </div>

      <div className="relative isolate overflow-hidden">
        <svg aria-hidden="true" viewBox="0 0 1400 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full [mask-image:linear-gradient(#000_45%,transparent)]">
          <path d="M-100 170C200 20 420 330 760 230S1200 0 1500 120V400H-100Z" opacity="0.3" className="stream-band fill-blush" />
          <path d="M-100 290C260 180 520 380 860 300S1240 170 1500 260V400H-100Z" opacity="0.4" className="stream-band fill-blush" style={{ animationDelay: '-9s' }} />
        </svg>
        <Section className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-32">
          <Reveal className="h-full">
            <img src={photos.meeting} alt="" className="aspect-[4/3] h-full w-full rounded-[1.25rem] bg-sand object-cover md:max-h-[36rem]" />
          </Reveal>
          <div className="flex flex-col justify-between gap-14">
            <div>
              <Heading>{t.overview.rsg.title}</Heading>
              <Words className="mt-5 leading-relaxed">{t.overview.rsg.content}</Words>
              <Link to="/overview" className="mt-7 inline-block border-b border-ink pb-1.5 text-[0.9rem] font-medium transition-colors duration-300 hover:border-gold hover:text-moss">
                {t.hero.learn}
              </Link>
            </div>
            <Stats className="grid-cols-2" items={[
              { value: '10+', label: t.stats.aum },
              { value: '300+', label: t.stats.clients },
              { value: '40+', label: t.stats.experience },
              { value: '6', label: t.stats.advisors }
            ]} />
          </div>
        </Section>
      </div>

      <div className="relative isolate overflow-x-clip">
        <Bubbles />
        <Section>
          <SectionHeading title={t.commitments.title} gradient>
            <ButtonLink to="/overview">{t.hero.learn}</ButtonLink>
          </SectionHeading>
          <RuledList items={t.commitments.items} />
        </Section>
      </div>

      <div className="relative pb-18 md:pb-28">
        <Section className="!pb-0 !pt-0">
          <SectionHeading
            title={t.services.title}
            text={tr('Comprehensive wealth management solutions tailored to your family\'s unique needs', '为您家族的独特需求量身定制的全面财富管理解决方案')}
          >
            <ButtonLink to="/services">{tr('View All Services', '查看所有服务')}</ButtonLink>
          </SectionHeading>
        </Section>
        <Carousel label={t.services.title} previousLabel={tr('Previous', '上一个')} nextLabel={tr('Next', '下一个')}>
          {services.map((service, i) => (
            <React.Fragment key={service.title}>
              <Link
                to="/services"
                className={`group flex h-[22rem] w-[17rem] shrink-0 flex-col justify-between rounded-[1.25rem] p-7 transition-colors duration-300 md:h-[26rem] md:w-[24rem] ${i % 2 ? 'bg-pine text-white hover:bg-moss' : 'bg-sand hover:bg-[#e6d8c8]'}`}
              >
                <ArrowUpRight className="h-7 w-7 self-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                <div>
                  <h3 className="text-[1.75rem]">{service.title}</h3>
                  <p className="mt-4 leading-relaxed">{service.desc}</p>
                </div>
              </Link>
              <img src={service.photo} alt="" draggable="false" className="h-[22rem] w-[19rem] shrink-0 rounded-[1.25rem] bg-sand object-cover md:h-[26rem] md:w-[36rem]" />
            </React.Fragment>
          ))}
        </Carousel>
      </div>

      <StreamPanel
        title={tr('Why Choose RockyStream?', '为什么选择RockyStream？')}
        items={[
          { title: tr('FINRA Registered Since 2014', '2014年FINRA注册'), desc: tr('Trusted regulatory compliance and transparency', '值得信赖的监管合规和透明度') },
          { title: tr('40+ Years Wall Street Experience', '40年以上华尔街经验'), desc: tr('Senior advisors from Goldman Sachs, Morgan Stanley, and more', '来自高盛、摩根士丹利等顶级机构的资深顾问') },
          { title: tr('Personalized Service', '个性化服务'), desc: tr('Dedicated family office approach for each client', '为每位客户提供专属的家族办公室服务') }
        ]}
      />

      <Section>
        <SectionHeading
          title={t.team.title}
          text={tr('20-40 years of Wall Street and investment banking expertise', '20-40年华尔街和投资银行专业知识')}
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {getTeamMembers(language).map((member, i) => (
            <Reveal key={member.id} delay={i * 0.08}>
              <Link to="/team" className="group">
                <div className="overflow-hidden rounded-2xl bg-sand">
                  <img src={member.image} alt={member.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-3 font-medium leading-snug">{member.name}</h3>
                <p className="mt-1 text-sm leading-snug text-muted">{member.title}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <ClosingPanel
        photo={photos.city}
        title={tr('Ready to Secure Your Financial Future?', '准备好保障您的财务未来了吗？')}
        text={tr('Schedule a confidential consultation with our expert advisors', '与我们的专家顾问预约保密咨询')}
        action={tr('Contact Us Today', '立即联系我们')}
      />
    </>
  );
}
