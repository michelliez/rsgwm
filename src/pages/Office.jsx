// pages/Office.jsx
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import { PageHero, Section } from '../components/ui';
import { Heading, Reveal } from '../components/motion';

export default function Office({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;

  const offices = [
    { name: t.contact.ny1, address: t.contact.ny1address, city: t.contact.ny1city, image: photos.city },
    { name: t.contact.ny2, address: t.contact.ny2address, city: t.contact.ny2city, image: photos.towers },
    { name: t.contact.nj, address: t.contact.njaddress, city: t.contact.njcity, image: photos.residence }
  ];

  return (
    <>
      <PageHero photo={photos.bridge} title={t.contact.office}>
        {tr('Conveniently located in New York and New Jersey', '便利地位于纽约和新泽西')}
      </PageHero>

      <Section>
        <div className="grid gap-x-5 gap-y-12 md:grid-cols-3">
          {offices.map((office, i) => (
            <Reveal key={office.name} delay={i * 0.12}>
              <article className="flex flex-col">
                <img src={office.image} alt="" className="aspect-[4/3] w-full rounded-3xl bg-sand object-cover md:aspect-[4/5]" />
                <h2 className="mt-6 text-2xl">{office.name}</h2>
                <address className="mt-3 leading-relaxed text-muted not-italic">
                  {office.address}<br />{office.city}<br />{t.contact.njphone}
                </address>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${office.address} ${office.city}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-moss hover:underline"
                >
                  {tr('Get Directions', '获取路线')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <div className="px-3 md:px-5">
        <div className="rounded-3xl bg-sand">
          <Section className="!py-14 md:!py-20">
            <Heading className="mb-10 text-[2rem] md:text-[2.5rem]">{tr('Headquarters Contact Information', '总部联系信息')}</Heading>
            <dl className="grid gap-8 md:grid-cols-3">
              {[
                [tr('Phone Number', '电话号码'), t.contact.njphone],
                [tr('Email', '电子邮件'), t.contact.emailaddr],
                [tr('Website', '网站'), t.contact.website]
              ].map(([label, value]) => (
                <div key={label} className="border-t border-pine/25 pt-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="mt-1 text-xl md:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </div>
    </>
  );
}
