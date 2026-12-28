// pages/Team.jsx
import React from 'react';
import { translations } from '../translations';
import { photos } from '../photos';
import { getTeamMembers } from '../teamMembers';
import { PageHero, Section, Stats } from '../components/ui';
import { Reveal } from '../components/motion';

export default function Team({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  const stats = [
    { value: '40+', label: tr('Years Max Experience', '最多年限经验') },
    { value: '6', label: tr('Senior Advisors', '资深顾问') },
    { value: tr('Global', '全球'), label: tr('Network Reach', '网络覆盖') }
  ];

  return (
    <>
      <PageHero photo={photos.bridge} title={t.team.title}>
        {tr('20-40 years of Wall Street and investment banking expertise', '20-40年华尔街和投资银行专业知识')}
      </PageHero>

      <Section>
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {getTeamMembers(language).map((member, i) => (
            <Reveal key={member.id} delay={(i % 2) * 0.12}>
              <article className="flex h-full flex-col gap-6 rounded-3xl bg-sand p-5 sm:flex-row md:p-6">
                <img src={member.image} alt={member.name} className="aspect-square w-full shrink-0 self-start rounded-2xl object-cover sm:aspect-[4/5] sm:w-52" />
                <div className="sm:py-2">
                  <h2 className="text-[26px] leading-tight">{member.name}</h2>
                  <p className="mt-2 font-medium text-moss">{member.title}</p>
                  <p className="mt-5 leading-relaxed text-muted">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="!pb-0 !pt-0">
        <Stats items={stats} className="border-t border-line pt-10 sm:grid-cols-3" />
      </Section>
    </>
  );
}
