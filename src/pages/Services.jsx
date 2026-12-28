// pages/Services.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import { ClosingPanel, PageHero, Section, StreamPanel } from '../components/ui';
import { Reveal } from '../components/motion';

export default function Services({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  const services = [
    {
      ...t.services.wealth,
      features: tr(
        ['Portfolio Management', 'Investment Strategy', 'Performance Tracking', 'Retirement Planning'],
        ['投资组合管理', '投资策略', '绩效跟踪', '退休规划']
      ),
      link: '/asset-management'
    },
    {
      ...t.services.asset,
      features: tr(
        ['Trust Formation', 'Legal Structuring', 'Risk Mitigation', 'Wealth Preservation'],
        ['信托设立', '法律架构', '风险缓解', '财富保全']
      ),
      link: '/asset-management'
    },
    {
      ...t.services.estate,
      features: tr(
        ['Will & Testament', 'Tax Planning', 'Legacy Strategy', 'Charitable Giving'],
        ['遗嘱', '税务规划', '传承策略', '慈善捐赠']
      ),
      link: '/contact'
    },
    {
      ...t.services.financial,
      features: tr(
        ['Cross-border Fundraising', 'M&A Advisory', 'SPAC Services', 'Investment Consulting'],
        ['跨境融资', '并购咨询', 'SPAC服务', '投资咨询']
      ),
      link: '/contact'
    }
  ];

  return (
    <>
      <PageHero photo={photos.planning} title={t.services.title}>
        {tr('Comprehensive financial solutions tailored to your family\'s unique needs', '为您家族的独特需求量身定制的全面金融解决方案')}
      </PageHero>

      <Section>
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 2) * 0.12}>
              <article className="flex h-full flex-col rounded-3xl bg-sand p-6 md:p-10">
                <h2 className="text-3xl">{service.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-muted">{service.desc}</p>
                <ul className="mb-8 mt-8 grid gap-x-8 border-t border-line sm:grid-cols-2">
                  {service.features.map(feature => (
                    <li key={feature} className="border-b border-line py-3">{feature}</li>
                  ))}
                </ul>
                <Link to={service.link} className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start font-medium text-moss hover:underline">
                  {tr('Learn More', '了解更多')}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <StreamPanel
        title={tr('Why Choose Our Services', '为什么选择我们的服务')}
        text={tr('Decades of experience, personalized attention, and proven results', '数十年的经验、个性化关注和经过验证的结果')}
        items={[
          { title: tr('Proven Track Record', '经过验证的业绩记录'), desc: tr('Over 10 years serving high net-worth families with consistent results', '超过10年为高净值家庭提供服务，取得稳定成果') },
          { title: tr('Expert Team', '专家团队'), desc: tr('40+ years combined Wall Street experience from top-tier firms', '来自顶级公司的40年以上华尔街经验') },
          { title: tr('Personalized Approach', '个性化方法'), desc: tr('Customized strategies designed specifically for your financial goals', '专门为您的财务目标设计的定制策略') }
        ]}
      />

      <div className="mt-16 md:mt-24">
        <ClosingPanel
          photo={photos.city}
          title={tr('Ready to Get Started?', '准备好开始了吗？')}
          text={tr('Schedule a consultation with our expert advisors today', '立即与我们的专家顾问预约咨询')}
          action={tr('Contact Us', '联系我们')}
        />
      </div>
    </>
  );
}
