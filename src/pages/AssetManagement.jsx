// pages/AssetManagement.jsx
import React from 'react';
import { Check } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import { PageHero, RuledList, Section, SectionHeading, Stats } from '../components/ui';
import { Heading, Reveal, Words } from '../components/motion';

export default function AssetManagement({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  const strategies = [
    {
      ...t.strategies.growth,
      points: tr(
        ['Developed and tested since 2009', 'Monthly or quarterly rebalancing', 'Superior risk/return ratio vs S&P 500'],
        ['自2009年开发和测试', '每月或每季度再平衡', '优于标普500的风险/回报比']
      )
    },
    {
      ...t.strategies.balanced,
      points: tr(
        ['Modern portfolio theory', 'Quality stock selection', 'Mixed stock & bond allocation'],
        ['现代投资组合理论', '优质股票选择', '股票和债券混合配置']
      )
    },
    {
      ...t.strategies.custom,
      points: tr(
        ['Personalized asset allocation', 'Based on risk tolerance', 'Aligned with investment timeline'],
        ['个性化资产配置', '基于风险承受能力', '与投资时间表对齐']
      )
    }
  ];

  return (
    <>
      <PageHero photo={photos.city} title={tr('Asset Management', '资产管理')}>
        {tr('Proprietary quantitative strategies developed since 2009', '自2009年开发的专有量化策略')}
      </PageHero>

      <Section className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
        <img src={photos.planning} alt="" className="aspect-[4/3] h-full max-h-[600px] w-full rounded-3xl bg-sand object-cover" />
        <div>
          <Heading>{t.strategies.title}</Heading>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted">
            <Words>{tr(
                'RSA Capital has developed multiple quantitative statistical investment models since 2009. Our strategies utilize advanced mathematical and statistical analysis to select high-quality, low-risk stocks and bonds based on industry-specific characteristics and risk indices.',
                'RSA Capital自2009年以来开发了多个量化统计投资模型。我们的策略利用先进的数学和统计分析，根据行业特定特征和风险指数选择高质量、低风险的股票和债券。'
              )}</Words>
            <Words>{tr(
                'Our core products include multiple investment strategies for US stocks, bonds, ETFs, and funds, with long-term "return/risk ratios" that significantly exceed the S&P 500 index.',
                '我们的核心产品包括美国股票、债券、ETF和基金的多种投资策略，长期"回报/风险比"显著超过标普500指数。'
              )}</Words>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {strategies.map((strategy, i) => (
            <Reveal key={strategy.title} delay={i * 0.12}>
              <article className={`flex h-full flex-col rounded-3xl p-6 md:p-10 ${i === 0 ? 'bg-pine text-white' : 'bg-sand'}`}>
                <h3 className="text-[28px] leading-tight">{strategy.title}</h3>
                <p className={`mb-8 mt-4 leading-relaxed ${i === 0 ? 'text-white/85' : 'text-muted'}`}>{strategy.desc}</p>
                <ul className={`mt-auto border-t ${i === 0 ? 'border-white/25' : 'border-line'}`}>
                  {strategy.points.map(point => (
                    <li key={point} className={`flex gap-3 border-b py-3 ${i === 0 ? 'border-white/25' : 'border-line'}`}>
                      <Check className="mt-1 h-4 w-4 shrink-0" />{point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHeading title={tr('Asset Protection & Risk Management', '资产保护与风险管理')}
          text={tr('Comprehensive protection strategies for multi-generational wealth preservation', '多代财富保全的全面保护策略')}
        />
        <RuledList items={[
            [tr('Comprehensive Protection', '全面保护'), tr('Innovative asset protection products not available in local markets', '本地市场无法获得的创新资产保护产品')],
            [tr('Risk Assessment', '风险评估'), tr('Quantitative analysis considering various risk levels to maximize returns', '考虑各种风险水平的量化分析以最大化回报')],
            [tr('Multi-generational Planning', '多代规划'), tr('Family asset protection and wealth transfer strategies', '家族资产保护和财富转移策略')],
            [tr('Dynamic Rebalancing', '动态再平衡'), tr('Continuous adjustment based on market cycles for long-term stable growth', '根据市场周期持续调整以实现长期稳定增长')]
          ].map(([title, desc]) => ({ title, desc }))} />
      </Section>

      <Section className="!pb-0 !pt-0">
        <Stats items={[
          { value: '2009', label: tr('Strategy Development', '策略开发') },
          { value: '8+', label: tr('Asset Management Strategies', '内部投资策略') },
          { value: tr('Outperform', '优于'), label: tr('vs S&P 500', '标普500') },
          { value: tr('Global', '全球'), label: tr('Investment Reach', '投资覆盖') }
        ]} />
      </Section>
    </>
  );
}
