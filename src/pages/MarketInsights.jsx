// pages/MarketInsights.jsx
import React from 'react';
import { photos } from '../photos';
import { PageHero, Section } from '../components/ui';
import { Heading, Words } from '../components/motion';
import MarketNews from '../components/MarketNews';
import TradingViewWidget from '../components/TradingViewWidget';

const quoteConfigs = [
  'AMEX:SPY',
  'NASDAQ:QQQ',
  'AMEX:DIA',
  'FRED:DGS10',
  'TVC:GOLD',
  'TVC:USOIL'
].map(symbol => ({ symbol, width: '100%', colorTheme: 'light', isTransparent: true }));

export default function MarketInsights({ language }) {
  const tr = (en, zh) => language === 'en' ? en : zh;

  return (
    <>
      <PageHero photo={photos.analysis} title={tr('Market Insights', '市场洞察')}>
        {tr('Market data and latest financial news', '市场数据和最新金融新闻')}
      </PageHero>

      <Section>
        <Heading className="mb-8 text-[2rem] md:text-[2.5rem]">{tr('Market Overview', '市场概览')}</Heading>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quoteConfigs.map(config => (
            <div key={config.symbol} className="rounded-2xl border border-line p-2">
              <TradingViewWidget type="single-quote" config={config} language={language} height={72} />
            </div>
          ))}
        </div>
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center text-[0.9rem] font-medium text-moss hover:underline"
        >
          {tr('Market data by TradingView', '市场数据由 TradingView 提供')}
        </a>
      </Section>

      <Section className="!pt-0">
        <MarketNews language={language} />
      </Section>

      <div className="px-3 md:px-5">
        <div className="rounded-3xl bg-sand">
          <Section className="grid gap-6 md:grid-cols-2 md:gap-16">
            <h2 className="text-3xl md:text-[42px]">{tr('Market Analysis', '市场分析')}</h2>
            <Words className="text-lg leading-relaxed">{tr(
                'Our advisors recommend maintaining a diversified portfolio approach during this period of market uncertainty. Consider consulting with our wealth management team to review your investment strategy and ensure alignment with your long-term financial goals.',
                '我们的顾问建议在这段市场不确定时期保持多元化的投资组合策略。考虑咨询我们的财富管理团队，审查您的投资策略，确保与您的长期财务目标保持一致。'
              )}</Words>
          </Section>
        </div>
      </div>

      <Section className="!pb-0 !pt-8">
        <p className="max-w-4xl text-sm leading-relaxed text-muted">
          {tr(
            'Quotes may be delayed, and the Treasury yield is updated daily. Market data is for informational purposes only. Past performance does not guarantee future results. Consult with a financial advisor before making investment decisions.',
            '报价可能有延迟，国债收益率每日更新。市场数据仅供参考。过去的表现不能保证未来的结果。在做出投资决策之前，请咨询财务顾问。'
          )}
        </p>
      </Section>
    </>
  );
}
