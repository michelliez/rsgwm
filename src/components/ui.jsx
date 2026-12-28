import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Counter, Heading, Reveal, Words } from './motion';

const buttonStyles = {
  white: 'bg-white text-ink hover:bg-sand',
  pine: 'bg-pine text-white hover:bg-moss',
  glass: 'glass text-white hover:bg-white/20'
};

export function ButtonLink({ to, variant = 'pine', children }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 text-[0.9rem] font-medium transition-colors duration-300 ${buttonStyles[variant]}`}
    >
      {children}
      {variant !== 'glass' && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </Link>
  );
}

export function Section({ children, className = '' }) {
  return (
    <section className={`mx-auto max-w-[85rem] px-5 py-18 md:px-10 md:py-28 lg:px-15 ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({ title, text, gradient, children }) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-16">
      {gradient
        ? <Reveal><h2 className="gradient-text w-fit pb-1 text-[2rem] md:text-[2.5rem]">{title}</h2></Reveal>
        : <Heading className="max-w-2xl text-[2rem] md:text-[2.5rem]">{title}</Heading>}
      <div className="flex max-w-md flex-col items-start gap-5 md:items-end md:text-right">
        {text && <Words className="leading-relaxed">{text}</Words>}
        {children}
      </div>
    </div>
  );
}

// Rounded, inset panel that widens as it scrolls in. Pine shows if the photo fails.
export function PhotoPanel({ photo, camera, grow, className = '', children }) {
  return (
    <div className="overflow-x-clip px-3 md:px-5">
      <section className={`relative isolate overflow-hidden rounded-3xl bg-pine text-white ${grow ? 'grow' : 'hero-in'} ${className}`}>
        <img src={photo} alt="" className={`absolute inset-0 -z-20 h-full w-full object-cover ${camera ? 'camera' : ''}`} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />
        {children}
      </section>
    </div>
  );
}

export function PageHero({ photo, title, children }) {
  return (
    <div className="xl:pt-5">
      <PhotoPanel photo={photo} camera className="flex min-h-[24rem] items-end p-6 md:min-h-[36rem] md:p-15">
        <div className="max-w-4xl">
          <Heading as="h1" delay={0.3} className="text-[2.5rem] md:text-[4rem]">{title}</Heading>
          <Words delay={0.6} className="mt-4 max-w-2xl leading-relaxed md:text-lg">{children}</Words>
        </div>
      </PhotoPanel>
    </div>
  );
}

export function ClosingPanel({ photo, title, text, action }) {
  return (
    <PhotoPanel photo={photo} grow className="flex min-h-[28rem] items-center justify-center p-6 text-center md:min-h-[40rem]">
      <div className="max-w-3xl">
        <Heading className="text-[2.5rem] md:text-[4rem]">{title}</Heading>
        <Words delay={0.3} className="mx-auto mb-8 mt-4 max-w-xl md:text-lg">{text}</Words>
        <Reveal delay={0.4}><ButtonLink to="/contact" variant="white">{action}</ButtonLink></Reveal>
      </div>
    </PhotoPanel>
  );
}

// Wave crests: path, shadow colour, highlight colour, drift time
const streamBands = [
  ['M-200 190C120 20 330 330 680 200S1240 10 1600 190V800H-200Z', '#ab9777', '#dcc9b4', '19s'],
  ['M-200 300C100 420 420 110 760 300S1260 390 1600 200V800H-200Z', '#8a7a5e', '#c9b096', '23s'],
  ['M-200 430C160 240 460 540 820 400S1240 260 1600 430V800H-200Z', '#4f5f43', '#ab9777', '17s'],
  ['M-200 560C180 640 500 400 880 550S1300 610 1600 470V800H-200Z', '#3a4632', '#7a8463', '26s'],
  ['M-200 680C200 560 560 740 900 650S1320 600 1600 680V800H-200Z', '#232318', '#4f5f43', '21s']
];

export function StreamPanel({ title, text, items }) {
  return (
    <div className="overflow-x-clip px-3 md:px-5">
      <section className="grow relative isolate overflow-hidden rounded-3xl bg-pine px-5 py-16 text-white md:px-10 md:py-28">
        <svg aria-hidden="true" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full">
          <defs>
            <linearGradient id="stream-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e6d8c8" />
              <stop offset="1" stopColor="#ab9777" />
            </linearGradient>
            {streamBands.map(([, dark, light], i) => (
              <linearGradient key={i} id={`stream-${i}`} x1="0.1" y1="0.9" x2="0.6" y2="0">
                <stop offset="0" stopColor={dark} />
                <stop offset="0.6" stopColor={dark} />
                <stop offset="1" stopColor={light} />
              </linearGradient>
            ))}
          </defs>
          <rect width="1400" height="700" fill="url(#stream-sky)" />
          {streamBands.map(([path, , , time], i) => (
            <path key={i} d={path} fill={`url(#stream-${i})`} className="stream-band" style={{ '--time': time, animationDelay: `${i * -5}s` }} />
          ))}
        </svg>
        <div className="mb-14 text-center md:mb-24">
          <Heading className="text-[2.5rem] text-ink md:text-[4rem]">{title}</Heading>
          {text && <Words className="mx-auto mt-4 max-w-xl text-ink md:text-lg">{text}</Words>}
        </div>
        <div className="mx-auto grid max-w-[80rem] gap-4 md:grid-cols-3 md:gap-8 md:pb-36">
          {items.map((item, i) => (
            <div key={item.title} className={['', 'md:translate-y-18', 'md:translate-y-36'][i]}>
              <Reveal delay={i * 0.2} className="h-full">
                <div className="h-full rounded-[1.25rem] border border-white/20 bg-[#232318]/70 p-6 md:min-h-[12.5rem]">
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/90">{item.desc}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Ruled list; the rule swells into a bar on hover.
export function RuledList({ items }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={item.title ?? item}>
          <Reveal delay={i * 0.08}>
            <div className="relative border-b border-line px-2 py-6 text-xl after:absolute after:inset-x-0 after:-bottom-px after:h-2 after:origin-left after:scale-x-0 after:rounded-b-xl after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 md:px-7 md:py-8 md:text-2xl">
              {item.title
                ? <div className="grid gap-2 md:grid-cols-2 md:gap-16"><h3>{item.title}</h3><p className="self-center text-base leading-relaxed text-muted">{item.desc}</p></div>
                : item}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Stats({ items, className = 'grid-cols-2 lg:grid-cols-4' }) {
  return (
    <dl className={`grid gap-x-6 gap-y-8 ${className}`}>
      {items.map(stat => (
        <div key={stat.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-2 text-[0.9rem]">{stat.label}</dt>
          <dd className="text-[clamp(1.4rem,7vw,2.5rem)] leading-tight text-pine lg:text-[clamp(2.25rem,3.6vw,3.25rem)]"><Counter value={stat.value} /></dd>
        </div>
      ))}
    </dl>
  );
}
