import React, { useEffect, useRef, useState } from 'react';

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, inView];
}

// Chinese has no spaces, so each character (with its punctuation) is a "word".
const WORDS = /[（“《]*[\u3400-\u9fff][，。、！？：；）”》]*|[^\s\u3400-\u9fff]+|\s+/g;

// Text that rises in word by word. Long text speeds up so it never drags.
export function Words({ as: Tag = 'p', children, step = 0.02, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  const parts = children.match(WORDS) ?? [];
  const pace = Math.min(step, 0.9 / parts.length);

  return React.createElement(
    Tag,
    { ref, className: `${className} ${inView ? 'in-view' : ''}`, style: { '--step': `${pace}s` } },
    parts.map((part, i) => part.trim()
      ? <span key={i} className="word" style={{ '--i': i + delay / pace }}>{part}</span>
      : ' ')
  );
}

export function Heading({ as = 'h2', className = 'text-[2rem] md:text-[2.5rem]', delay, children }) {
  return <Words as={as} step={0.07} delay={delay} className={className}>{children}</Words>;
}

export function Reveal({ delay = 0, className = '', children }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`reveal ${className} ${inView ? 'in-view' : ''}`} style={{ '--delay': `${delay}s` }}>
      {children}
    </div>
  );
}

const COUNT_MS = 1600;

// Counts up to values like "300+". Years and words are shown as they are.
export function Counter({ value }) {
  const [ref, inView] = useInView();
  const [, digits, suffix] = value.match(/^(\d{1,3})(\D*)$/) ?? [];
  const [shown, setShown] = useState(() =>
    digits && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : Number(digits));

  useEffect(() => {
    if (!inView || !digits) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(Math.max(now - start, 0) / COUNT_MS, 1);
      setShown(Math.round(Number(digits) * progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView, digits]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{digits ? `${shown}${suffix}` : value}</span>
    </span>
  );
}

export function Bubbles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {[
        ['left-[34%] top-0 h-36 w-36', '13s'],
        ['right-[24%] top-[52%] h-32 w-32', '17s'],
        ['-right-10 bottom-0 h-80 w-80', '21s']
      ].map(([position, time]) => (
        <div
          key={position}
          className={`bubble absolute rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff_35%,#ead9c7_78%,var(--color-blush)_100%)] opacity-60 ${position}`}
          style={{ '--time': time }}
        />
      ))}
    </div>
  );
}
