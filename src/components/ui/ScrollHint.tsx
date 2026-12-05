'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';

// Waits for the intro to finish, then shows a small "Scroll" cue at the bottom of the hero.
// It fades away for good as soon as the visitor scrolls.
const SHOW_DELAY_MS = 1600;
const HIDE_AFTER_PX = 24;

export default function ScrollHint() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    let timer: number | undefined;
    const reveal = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (window.scrollY <= HIDE_AFTER_PX) setVisible(true);
      }, SHOW_DELAY_MS);
    };

    const onScroll = () => {
      if (window.scrollY > HIDE_AFTER_PX) {
        setDismissed(true);
        setVisible(false);
      }
    };

    if (window.__preloaderDone === true) reveal();
    window.addEventListener('preloaderComplete', reveal, { once: true });
    const failSafe = window.setTimeout(reveal, 8000);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(failSafe);
      window.removeEventListener('preloaderComplete', reveal);
      window.removeEventListener('scroll', onScroll);
    };
  }, [dismissed]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute right-3 top-[50dvh] z-20 flex -translate-y-1/2 flex-col items-center gap-4 transition-opacity duration-700 sm:right-6 md:right-8 ${
        visible && !dismissed ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink/60 [writing-mode:vertical-rl]">
        Scroll
      </span>
      <span className="relative block h-14 w-px overflow-hidden bg-ink/20">
        {!reduced && <span className="scroll-hint-drop absolute left-0 top-0 block h-1/2 w-px bg-ink/80" />}
      </span>
    </div>
  );
}
