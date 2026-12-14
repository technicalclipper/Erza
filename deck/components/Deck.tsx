'use client';

import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {NAME} from '@/lib/brand';
import {ErzaMark} from './ErzaMark';

export type SlideDef = {id: string; label: string; node: ReactNode};

/** Small or portrait screens read the deck as one long page. Keep in sync with globals.css. */
const SCROLL_QUERY = '(max-width: 900px), (orientation: portrait) and (max-width: 1100px)';

export function Deck({slides}: {slides: SlideDef[]}) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [scrollMode, setScrollMode] = useState(false);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));
  // True until the first slide is placed, so a link to slide 7 opens there without sliding past the cover.
  const [instant, setInstant] = useState(true);
  const sections = useRef<(HTMLElement | null)[]>([]);

  const step = useCallback((dir: number) => setIndex((i) => Math.max(0, Math.min(n - 1, i + dir))), [n]);

  const goTo = useCallback(
    (i: number) => {
      setIndex(i);
      if (window.matchMedia(SCROLL_QUERY).matches) sections.current[i]?.scrollIntoView({behavior: 'smooth'});
    },
    [],
  );

  // Pick the layout mode, and open the slide named in the URL hash.
  useEffect(() => {
    const mq = window.matchMedia(SCROLL_QUERY);
    const update = () => setScrollMode(mq.matches);
    update();
    mq.addEventListener('change', update);

    const openHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = slides.findIndex((s) => s.id === id);
      if (i < 0) return;
      setIndex(i);
      if (mq.matches) sections.current[i]?.scrollIntoView();
    };
    openHash();
    const settle = window.setTimeout(() => setInstant(false), 60);
    window.addEventListener('hashchange', openHash);
    return () => {
      window.clearTimeout(settle);
      mq.removeEventListener('change', update);
      window.removeEventListener('hashchange', openHash);
    };
  }, [slides]);

  // Keep the URL hash on the current slide, so a link can open any slide.
  useEffect(() => {
    const url = index === 0 ? window.location.pathname : `#${slides[index].id}`;
    window.history.replaceState(null, '', url);
  }, [index, slides]);

  // Presenting: keys, wheel and swipe move one slide at a time.
  useEffect(() => {
    if (scrollMode) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return;
      const onButton = !!t.closest('button, a');
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
          step(1);
          break;
        case ' ':
        case 'Enter':
          if (onButton) return;
          step(e.shiftKey ? -1 : 1);
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          step(-1);
          break;
        case 'Home':
          setIndex(0);
          break;
        case 'End':
          setIndex(n - 1);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    // One wheel or trackpad gesture moves one slide, however long its momentum lasts.
    let gesture = false;
    let timer = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (gesture = false), 220);
      if (gesture || Math.abs(d) < 8) return;
      gesture = true;
      step(d > 0 ? 1 : -1);
    };

    let x0 = 0;
    let y0 = 0;
    const onTouchStart = (e: TouchEvent) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 50) return;
      const d = Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
      step(d > 0 ? 1 : -1);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, {passive: true});
    window.addEventListener('touchstart', onTouchStart, {passive: true});
    window.addEventListener('touchend', onTouchEnd, {passive: true});
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.clearTimeout(timer);
    };
  }, [scrollMode, step, n]);

  // Reading on a phone: slides animate in as they scroll into view.
  useEffect(() => {
    if (!scrollMode) return;
    const els = sections.current.filter(Boolean) as HTMLElement[];
    const reveal = new IntersectionObserver(
      (entries) => {
        const hits = entries.filter((e) => e.isIntersecting).map((e) => Number((e.target as HTMLElement).dataset.i));
        if (hits.length) setSeen((s) => new Set([...s, ...hits]));
      },
      {threshold: 0.12},
    );
    const current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setIndex(Number((e.target as HTMLElement).dataset.i));
      },
      {rootMargin: '-50% 0px -50% 0px'},
    );
    els.forEach((el) => {
      reveal.observe(el);
      current.observe(el);
    });
    return () => {
      reveal.disconnect();
      current.disconnect();
    };
  }, [scrollMode]);

  return (
    <main className={`deck${instant ? ' is-instant' : ''}`}>
      <div className="ambient" aria-hidden />
      <div className="progress" aria-hidden>
        <span style={{transform: `scaleX(${(index + 1) / n})`}} />
      </div>

      {slides.map((s, i) => {
        const isCurrent = i === index;
        const active = scrollMode ? seen.has(i) : isCurrent;
        return (
          <section
            key={s.id}
            data-i={i}
            data-slide={s.id}
            data-pos={i < index ? 'before' : i > index ? 'after' : 'current'}
            className={`slide${active ? ' is-active' : ''}`}
            aria-label={`Slide ${i + 1} of ${n}: ${s.label}`}
            inert={!scrollMode && !isCurrent}
            ref={(el) => {
              sections.current[i] = el;
            }}
          >
            <div className="frame">{s.node}</div>
          </section>
        );
      })}

      <nav className="dots" aria-label="Slides">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={i === index ? 'on' : ''}
            aria-label={`Go to slide ${i + 1}: ${s.label}`}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => goTo(i)}
          >
            <span>{s.label}</span>
          </button>
        ))}
      </nav>

      <footer className="hud">
        <div className="hud-left">
          <ErzaMark className="mark-xs" />
          <span className="hud-name">{NAME}</span>
          <span className="hud-sep">/</span>
          <span className="hud-label">{slides[index].label}</span>
        </div>
        <div className="hud-right">
          <span className="hud-count">
            {String(index + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span>
          </span>
          <button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous slide">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" onClick={() => step(1)} disabled={index === n - 1} aria-label="Next slide">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button type="button" onClick={toggleFullscreen} aria-label="Toggle full screen (F)" title="Full screen (F)">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
        </div>
      </footer>
    </main>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.();
}
