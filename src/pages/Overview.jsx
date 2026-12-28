// pages/Overview.jsx
import React from 'react';
import { Check } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import { PageHero, RuledList, Section, SectionHeading, StreamPanel } from '../components/ui';
import { Heading, Reveal, Words } from '../components/motion';

export default function Overview({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  return (
    <>
      <PageHero photo={photos.towers} title={t.overview.title}>
        {tr('FINRA Registered Investment Advisor since 2014', '2014年FINRA注册投资顾问')}
      </PageHero>

      <Section className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div>
          <Heading>{t.overview.rsg.title}</Heading>
          <Words className="mt-6 text-base leading-relaxed text-muted">{t.overview.rsg.content}</Words>
          {language === 'zh' && (
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              <p>
                RSG国际财富为众多企业和家庭提供企业传承规划、家族财富管理、家族资产多代传承、基金端的角度满足用户需求，为客户提供资产法律保护、安全保险、保值增值和家族财富多代传承、风险管理、金融投资等一系列全面的一站式的服务。
              </p>
              <p>
                随着近年中国经济的高速发展，中国境内的跨境资产保全/管理、家族信托、家族资产传承等服务的需求量显著增加。我们提出了整体式的全链条的全案式服务系列，以满足中国大陆客户从基础项目需求到社会地位提升的一系列价值诉求。超高净值人士的价值管理不仅体现在资产有效增值上，而且是包含家族凝聚力传承、家族理念传承、家族资产传承、个人精神与物质需求、企业发展延续等一系列需求的整合体。
              </p>
            </div>
          )}
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-xl">{tr('Established 2014', '成立于2014年')}</p>
            <p className="mt-1 text-muted">{tr('New York, New York', '纽约，纽约')}</p>
          </div>
        </div>
        <img src={photos.meeting} alt="" className="aspect-[4/3] h-full max-h-[640px] w-full rounded-3xl bg-sand object-cover" />
      </Section>

      <Section className="grid gap-10 !pt-0 md:grid-cols-2 md:gap-16 lg:gap-24">
        <img src={photos.analysis} alt="" loading="lazy" className="aspect-[4/3] h-full max-h-[640px] w-full rounded-3xl bg-sand object-cover max-md:order-last" />
        <div>
          <Heading>{t.overview.rsa.title}</Heading>
          <Words className="mt-6 text-base leading-relaxed text-muted">{t.overview.rsa.content}</Words>
          {language === 'zh' && (
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              <p>
                集团旗下拥有注册于美国金融管理局和纽约州的专业投资、资产管理和金融服务公司 RSA资本（RockyStream Advisor LLC），拥有华尔街顶级投资投行20年+35年实战背景的资深团队，为客户提供投资标的搜寻与IPO上市、特殊目的收购SPAC、跨境并购、海外融资、投资咨询、企业财税规划、海外公司架构设计等一系列资产端业务。
              </p>
              <p>
                集团拥有丰富的金融市场工作经验与品牌声誉，立足纽约这一全球金融中心，整合了华尔街顶级投资银行（包括摩根士丹利、瑞士信贷 Credit Suisse、德意志投资银行等）、全球最优秀的企业上市、融资、并购律师事务所和资产保护律师事务所、全球领先的税务师事务所，并拥有分布全球的众多战略合作伙伴。集团的服务水平和运作能力，在从业43年的历史中为来自美国、欧洲和亚洲的众多企业和个人提供IPO上市、特殊目的收购SPAC、境外融资等服务。
              </p>
            </div>
          )}
          <ul className="mt-8 border-t border-line">
            {[
              tr('Proprietary Quantitative Investment Strategies', '专有量化投资策略'),
              tr('Comprehensive Investment & Wealth Management', '全面的投资和财富管理'),
              tr('Tailored Solutions for Affluent Families', '为富裕家庭量身定制的解决方案')
            ].map(item => (
              <li key={item} className="flex gap-3 border-b border-line py-4 text-base">
                <Check className="mt-1 h-4 w-4 shrink-0 text-moss" />{item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <div className="px-3 md:px-5">
        <div className="rounded-3xl bg-sand">
          <Section>
            <SectionHeading title={t.overview.ma.title} text={t.overview.ma.content} />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                [tr('Cross-border Fundraising', '跨境融资'), tr('Global capital raising solutions for corporate clients', '为企业客户提供全球资本筹集解决方案')],
                [tr('M&A Advisory', '并购咨询'), tr('Strategic merger and acquisition guidance', '战略性并购指导')],
                [tr('SPAC Services', 'SPAC服务'), tr('Special purpose acquisition expertise since 2019', '自2019年起提供特殊目的收购专业知识')]
              ].map(([title, desc], i) => (
                <Reveal key={title} delay={i * 0.12}>
                  <div className="h-full rounded-2xl bg-white p-6 md:p-8">
                    <h3 className="text-2xl">{title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <Section className="grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div>
          <Heading>{t.commitments.title}</Heading>
          <Words className="mt-6 text-base leading-relaxed text-muted">{t.commitments.subtitle}</Words>
        </div>
        <RuledList items={t.commitments.items} />
      </Section>

      <StreamPanel
        title={tr('Our Core Values', '我们的核心价值观')}
        items={[
          { title: tr('Excellence', '卓越'), desc: tr('Uncompromising standards backed by decades of Wall Street experience', '数十年华尔街经验支持的不妥协标准') },
          { title: tr('Innovation', '创新'), desc: tr('Proprietary quantitative strategies and cutting-edge solutions', '专有量化策略和尖端解决方案') },
          { title: tr('Global Reach', '全球覆盖'), desc: tr('Serving high net-worth families from around the world', '为来自世界各地的高净值家庭提供服务') }
        ]}
      />
    </>
  );
}
