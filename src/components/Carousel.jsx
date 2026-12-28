import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// A native scroller, so touch, trackpad and keyboard work as usual.
// The mouse can drag it too.
export default function Carousel({ label, previousLabel, nextLabel, children }) {
  const track = useRef(null);
  const drag = useRef(null);
  const [scroll, setScroll] = useState({ left: 0, size: 0.4 });

  const update = () => {
    const el = track.current;
    const range = el.scrollWidth - el.clientWidth;
    setScroll({ left: range > 0 ? el.scrollLeft / range : 0, size: el.clientWidth / el.scrollWidth });
  };

  const move = (direction) => {
    track.current.scrollBy({ left: direction * track.current.clientWidth * 0.6, behavior: 'smooth' });
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };

  const onPointerMove = (e) => {
    if (!drag.current) return;
    if (e.buttons === 0) {
      drag.current = null;
      return;
    }
    const distance = e.clientX - drag.current.x;
    if (Math.abs(distance) > 5) drag.current.moved = true;
    track.current.scrollLeft = drag.current.left - distance;
  };

  // Letting go after a drag must not open the link under the mouse.
  const onClickCapture = (e) => {
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
    drag.current = null;
  };

  const arrow = 'flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-pine text-white transition-all duration-300 hover:bg-moss disabled:cursor-default disabled:opacity-35';

  return (
    <div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onClickCapture={onClickCapture}
        onDragStart={e => e.preventDefault()}
        className="flex cursor-grab select-none gap-4 overflow-x-auto px-5 [scrollbar-width:none] active:cursor-grabbing md:gap-6 md:px-[max(3.75rem,calc((100vw-85rem)/2+3.75rem))] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mx-auto mt-8 flex max-w-[85rem] items-center gap-8 px-5 md:gap-16 md:px-15">
        <div className="relative h-0.5 flex-1 overflow-hidden bg-line">
          <div
            className="absolute inset-y-0 left-0 bg-pine"
            style={{ width: `${scroll.size * 100}%`, transform: `translateX(${scroll.left * (1 / scroll.size - 1) * 100}%)` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label={previousLabel} disabled={scroll.left < 0.01} onClick={() => move(-1)} className={arrow}><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" aria-label={nextLabel} disabled={scroll.left > 0.99} onClick={() => move(1)} className={arrow}><ArrowRight className="h-5 w-5" /></button>
        </div>
      </div>
    </div>
  );
}
