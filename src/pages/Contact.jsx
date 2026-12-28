// pages/Contact.jsx
import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle } from 'lucide-react';
import { translations } from '../translations';
import { photos } from '../photos';
import wechatQR from '../assets/wechat-qr.jpeg';
import { PageHero, Section } from '../components/ui';
import { Heading } from '../components/motion';

const emptyForm = { name: '', email: '', phone: '', message: '' };
const inputStyle = 'mt-2 block w-full rounded-xl border border-[#8f7f66] bg-white px-4 py-3 text-base placeholder:text-[#695a44] focus:border-moss focus:outline-2 focus:outline-moss';

export default function Contact({ language }) {
  const t = translations[language];
  const tr = (en, zh) => language === 'en' ? en : zh;
  const [formData, setFormData] = useState(emptyForm);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Contact from ${formData.name}`;
    const body = `Name: ${formData.name}\r\nEmail: ${formData.email}\r\nPhone: ${formData.phone}\r\n\r\nMessage:\r\n${formData.message}`;
    window.location.href = `mailto:${t.contact.emailaddr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData(emptyForm);
    }, 5000);
  };

  const field = (name) => ({
    name,
    value: formData[name],
    onChange: (e) => setFormData({ ...formData, [name]: e.target.value }),
    className: inputStyle
  });
  const required = <span className="text-red-700">*</span>;

  const offices = [
    [t.contact.ny1, t.contact.ny1address, t.contact.ny1city],
    [t.contact.ny2, t.contact.ny2address, t.contact.ny2city],
    [t.contact.nj, t.contact.njaddress, t.contact.njcity]
  ];

  return (
    <>
      <PageHero photo={photos.meeting} title={t.contact.title}>{t.contact.subtitle}</PageHero>

      <Section className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div className="rounded-3xl bg-sand p-6 md:p-10">
          <Heading className="mb-8 text-[2rem] md:text-[2.5rem]">{tr('Send Us a Message', '给我们留言')}</Heading>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block font-medium">
              {t.contact.name} {required}
              <input type="text" required autoComplete="name" placeholder={tr('John Doe', '张三')} {...field('name')} />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block font-medium">
                {t.contact.email} {required}
                <input type="email" required autoComplete="email" placeholder="john@example.com" {...field('email')} />
              </label>
              <label className="block font-medium">
                {t.contact.phone}
                <input type="tel" autoComplete="tel" placeholder="+1 (212) 555-0100" {...field('phone')} />
              </label>
            </div>
            <label className="block font-medium">
              {t.contact.message} {required}
              <textarea rows={6} required placeholder={tr('Tell us about your wealth management needs...', '告诉我们您的财富管理需求...')} {...field('message')} />
            </label>
            <button type="submit" className="flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-pine px-7 font-medium text-white transition-colors hover:bg-moss">
              {t.contact.submit}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div role="status">
            {formSubmitted && (
              <p className="mt-6 flex items-center gap-3 rounded-xl bg-white p-4 font-medium text-pine">
                <CheckCircle className="h-5 w-5 shrink-0" />{t.contact.success}
              </p>
            )}
          </div>
        </div>

        <div>
          <Heading className="mb-6 text-[2rem] md:text-[2.5rem]">{t.contact.office}</Heading>
          {offices.map(([name, address, city]) => (
            <div key={name} className="border-t border-line py-5">
              <h3 className="text-xl">{name}</h3>
              <p className="mt-2 leading-relaxed text-muted">{address}<br />{city}<br />{t.contact.njphone}</p>
            </div>
          ))}
          <dl className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-muted">{tr('Email', '电子邮件')}</dt>
              <dd className="mt-1 text-lg"><a href={`mailto:${t.contact.emailaddr}`} className="hover:text-moss hover:underline">{t.contact.emailaddr}</a></dd>
            </div>
            <div>
              <dt className="text-muted">{tr('Website', '网站')}</dt>
              <dd className="mt-1 text-lg">{t.contact.website}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <div className="px-3 md:px-5">
        <div className="rounded-3xl bg-pine text-white">
          <Section className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
            <div>
              <Heading>{tr('Connect on WeChat', '微信联系我们')}</Heading>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
                {tr('Scan the QR code to add us on WeChat for instant communication', '扫描二维码添加我们的微信，即时沟通')}
              </p>
              <h3 className="mb-4 mt-10 text-xl">{tr('Why Use WeChat?', '为什么使用微信？')}</h3>
              <ul className="grid gap-x-10 gap-y-3 text-white/90 lg:grid-cols-2">
                {[
                  tr('Instant messaging with our advisors', '与我们的顾问即时通讯'),
                  tr('Share documents securely', '安全共享文件'),
                  tr('Voice and video call support', '语音和视频通话支持'),
                  tr('Preferred by Chinese clients', '中国客户首选')
                ].map(item => (
                  <li key={item} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0" />{item}</li>
                ))}
              </ul>
            </div>
            <div className="w-fit text-center">
              <img src={wechatQR} alt="WeChat QR Code" className="h-60 w-60 rounded-3xl bg-white object-contain p-4" />
              <p className="mt-3">{tr('Official Account', '官方账号')}</p>
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}
