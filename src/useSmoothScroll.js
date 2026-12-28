import { useEffect } from 'react';

const EASE = 0.1; // share of the remaining distance covered per 60 Hz frame
const WHEEL_SPEED = 0.8;

// Glides mouse-wheel scrolling. Touch, keyboard and scrollbar stay native.
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let target = 0;
    let position = 0;
    let frame = 0;
    let lastTime = 0;

    const step = (time) => {
      const elapsed = Math.min(time - lastTime, 50);
      lastTime = time;
      position += (target - position) * (1 - Math.pow(1 - EASE, elapsed / 16.67));
      const done = Math.abs(target - position) < 0.5;
      if (done) position = target;
      window.scrollTo(0, position);
      frame = done ? 0 : requestAnimationFrame(step);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const scrollsItself = (node) => {
      for (let el = node; el instanceof Element && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
      }
      return false;
    };

    const onWheel = (e) => {
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || sideways || scrollsItself(e.target)) return;
      e.preventDefault();

      if (!frame) {
        position = target = window.scrollY;
        lastTime = performance.now();
        frame = requestAnimationFrame(step);
      }
      const pixels = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + pixels * WHEEL_SPEED));
    };

    // Any other way of moving the page takes over straight away.
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointerdown', stop);
    window.addEventListener('keydown', stop);
    window.addEventListener('popstate', stop);
    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', stop);
      window.removeEventListener('popstate', stop);
    };
  }, []);
}
