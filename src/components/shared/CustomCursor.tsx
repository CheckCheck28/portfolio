'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { usePathname } from 'next/navigation';
import { useReducedMotion } from '@/lib/useReducedMotion';

// How long (ms) a point of the brush streak stays alive, and how many points it can hold.
const STREAK_LIFE = 300;
const STREAK_MAX_POINTS = 32;

interface StreakPoint {
  x: number;
  y: number;
  t: number;
}

export default function CustomCursor() {
  const cursorArrowRef = useRef<HTMLDivElement>(null);
  const streakCanvasRef = useRef<HTMLCanvasElement>(null);
  const cursorOutlineRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState<string>('');
  const [enabled, setEnabled] = useState<boolean>(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch || reduced) return;
    setEnabled(true);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('custom-cursor-active');
    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.remove('cursor-disabled');

    const cursorArrow = cursorArrowRef.current;
    const cursorOutline = cursorOutlineRef.current;
    const cursorTextEl = cursorTextRef.current;
    if (!cursorArrow || !cursorOutline || !cursorTextEl) return;

    setCursorText('');
    gsap.to(cursorArrow, { scale: 1, duration: 0.3 });
    gsap.to(cursorOutline, { scale: 1, autoAlpha: 0, backgroundColor: 'transparent', duration: 0.4 });
    gsap.to(cursorTextEl, { opacity: 0, duration: 0.2 });
  }, [pathname, enabled]);

  useEffect(() => {
    if (!enabled) return;

    const cursorArrow = cursorArrowRef.current;
    const canvas = streakCanvasRef.current;
    const cursorOutline = cursorOutlineRef.current;
    const cursorTextEl = cursorTextRef.current;
    if (!cursorArrow || !canvas || !cursorOutline || !cursorTextEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // The arrow's tip sits exactly on the pointer; the ring and label are centred on it.
    gsap.set(cursorArrow, { xPercent: 0, yPercent: 0, transformOrigin: '0 0' });
    gsap.set([cursorOutline, cursorTextEl], { xPercent: -50, yPercent: -50 });
    gsap.set([cursorArrow, cursorOutline], { autoAlpha: 0 });
    let hasMoved = false;

    // --- brush streak canvas ---
    let vw = 0;
    let vh = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const trail: StreakPoint[] = [];
    const head = { x: 0, y: 0 };
    let speed = 0;
    let dirty = false;

    const drawStreak = (now: number) => {
      if (trail.length < 2) {
        if (dirty) {
          ctx.clearRect(0, 0, vw, vh);
          dirty = false;
        }
        return;
      }
      ctx.clearRect(0, 0, vw, vh);
      dirty = true;

      // Faster movement paints a bolder stroke; it always thins to a point at the tail.
      const maxW = Math.min(10, 3.6 + speed * 0.3);
      const n = trail.length;
      const left: { x: number; y: number }[] = [];
      const right: { x: number; y: number }[] = [];
      for (let i = 0; i < n; i++) {
        const p = trail[i];
        const newer = trail[Math.max(0, i - 1)];
        const older = trail[Math.min(n - 1, i + 1)];
        let tx = newer.x - older.x;
        let ty = newer.y - older.y;
        const len = Math.hypot(tx, ty) || 1;
        tx /= len;
        ty /= len;
        const age = Math.min(1, (now - p.t) / STREAK_LIFE);
        const w = maxW * (1 - Math.pow(i / (n - 1), 1.7)) * Math.pow(1 - age, 0.5);
        left.push({ x: p.x - ty * (w / 2), y: p.y + tx * (w / 2) });
        right.push({ x: p.x + ty * (w / 2), y: p.y - tx * (w / 2) });
      }

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(left[0].x, left[0].y);
      for (let i = 1; i < n; i++) {
        const mx = (left[i - 1].x + left[i].x) / 2;
        const my = (left[i - 1].y + left[i].y) / 2;
        ctx.quadraticCurveTo(left[i - 1].x, left[i - 1].y, mx, my);
      }
      ctx.lineTo(left[n - 1].x, left[n - 1].y);
      ctx.lineTo(right[n - 1].x, right[n - 1].y);
      for (let i = n - 1; i >= 1; i--) {
        const mx = (right[i].x + right[i - 1].x) / 2;
        const my = (right[i].y + right[i - 1].y) / 2;
        ctx.quadraticCurveTo(right[i].x, right[i].y, mx, my);
      }
      ctx.lineTo(right[0].x, right[0].y);
      ctx.closePath();
      ctx.fill();

      // Rounded start of the stroke.
      ctx.beginPath();
      ctx.arc(trail[0].x, trail[0].y, maxW / 2, 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = () => {
      const dt = gsap.ticker.deltaRatio(60);
      const factor = 1 - Math.pow(1 - 0.15, dt);
      delayedMouse.current.x += (mouse.current.x - delayedMouse.current.x) * factor;
      delayedMouse.current.y += (mouse.current.y - delayedMouse.current.y) * factor;
      gsap.set(cursorArrow, { x: mouse.current.x, y: mouse.current.y });
      gsap.set([cursorOutline, cursorTextEl], {
        x: delayedMouse.current.x,
        y: delayedMouse.current.y,
      });

      const now = performance.now();
      if (hasMoved) {
        // The streak chases the pointer a little behind it, so there is a small gap while moving.
        const headFactor = 1 - Math.pow(1 - 0.2, dt);
        const px = head.x;
        const py = head.y;
        head.x += (mouse.current.x - head.x) * headFactor;
        head.y += (mouse.current.y - head.y) * headFactor;
        speed += (Math.hypot(head.x - px, head.y - py) / dt - speed) * 0.25;
        const last = trail[0];
        if (!last || Math.hypot(head.x - last.x, head.y - last.y) > 1.2) {
          trail.unshift({ x: head.x, y: head.y, t: now });
        }
      }
      while (trail.length && now - trail[trail.length - 1].t > STREAK_LIFE) trail.pop();
      if (trail.length > STREAK_MAX_POINTS) trail.length = STREAK_MAX_POINTS;
      drawStreak(now);
    };

    gsap.ticker.add(tick);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!hasMoved) {
        hasMoved = true;
        delayedMouse.current = { x: e.clientX, y: e.clientY };
        head.x = e.clientX;
        head.y = e.clientY;
        gsap.set([cursorOutline, cursorTextEl], { x: e.clientX, y: e.clientY });
        gsap.to(cursorArrow, { autoAlpha: 1, duration: 0.3 });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    let currentHoveredEl: HTMLElement | null = null;

    const cursorLeave = () => {
      setCursorText('');
      gsap.to(cursorArrow, { scale: 1, duration: 0.3 });
      gsap.to(cursorOutline, { scale: 1, autoAlpha: 0, backgroundColor: 'transparent', duration: 0.4 });
      gsap.to(cursorTextEl, { opacity: 0, duration: 0.2 });
    };

    const cursorEnter = (target: HTMLElement) => {
      const type = target.getAttribute('data-cursor');

      setCursorText('');

      if (type === 'view' || type === 'drag' || type === 'copy') {
        setCursorText(type.toUpperCase());
        gsap.to(cursorOutline, {
          autoAlpha: 1,
          scale: type === 'drag' ? 4 : type === 'copy' ? 3 : 2,
          backgroundColor: 'rgba(91, 140, 255,0.12)',
          duration: 0.4,
        });
        gsap.to(cursorTextEl, { opacity: 1, duration: 0.2 });
      } else {
        gsap.to(cursorOutline, { autoAlpha: 1, scale: 2, backgroundColor: 'rgba(91, 140, 255,0.18)', duration: 0.4 });
      }

      gsap.to(cursorArrow, { scale: 0, duration: 0.3 });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        'a, button, [data-cursor], [role="button"]'
      );
      if (target && target !== currentHoveredEl) {
        if (currentHoveredEl) cursorLeave();
        currentHoveredEl = target;
        cursorEnter(target);
      } else if (!target && currentHoveredEl) {
        cursorLeave();
        currentHoveredEl = null;
      }
    };

    const handleMouseLeavePage = () => {
      if (currentHoveredEl) {
        cursorLeave();
        currentHoveredEl = null;
      }
    };

    const checkElementUnderCursor = () => {
      if (mouse.current.x === 0 && mouse.current.y === 0) return;
      const elAtPoint = document.elementFromPoint(mouse.current.x, mouse.current.y) as HTMLElement | null;
      const target = elAtPoint?.closest<HTMLElement>(
        'a, button, [data-cursor], [role="button"]'
      );
      if (target !== currentHoveredEl) {
        if (currentHoveredEl) cursorLeave();
        currentHoveredEl = target || null;
        if (target) cursorEnter(target);
      }
    };

    let scrollCheckScheduled = false;
    const scheduleCheckElementUnderCursor = () => {
      if (scrollCheckScheduled) return;
      scrollCheckScheduled = true;
      requestAnimationFrame(() => {
        scrollCheckScheduled = false;
        checkElementUnderCursor();
      });
    };

    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeavePage);
    window.addEventListener('scroll', scheduleCheckElementUnderCursor, { passive: true });

    const lenis = window.__lenis;
    if (lenis) {
      lenis.on('scroll', scheduleCheckElementUnderCursor);
    }

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeavePage);
      window.removeEventListener('scroll', scheduleCheckElementUnderCursor);
      if (lenis) {
        lenis.off('scroll', scheduleCheckElementUnderCursor);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Arrow and streak share one layer, so the difference blend inverts them together
          against whatever is behind (dark on light sections, light on dark ones). */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[10000]"
        style={{ mixBlendMode: 'difference' }}
      >
        <canvas ref={streakCanvasRef} className="absolute left-0 top-0" />
        <div ref={cursorArrowRef} className="absolute left-0 top-0 opacity-0">
          <svg width="18" height="18" viewBox="-1 -1 18 18" className="block overflow-visible">
            <path
              d="M0 0 L15.5 6 L8.6 8.6 L6 15.5 Z"
              fill="#ffffff"
              stroke="#ffffff"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div
        ref={cursorOutlineRef}
        className="pointer-events-none fixed top-0 left-0 z-[10000] w-12 h-12 border-2 border-accent rounded-full opacity-0"
      />

      <div
        ref={cursorTextRef}
        className="pointer-events-none fixed top-0 left-0 z-[10001] opacity-0"
      >
        <span className="text-accent-light text-[11px] font-bold tracking-[0.15em]">
          {cursorText}
        </span>
      </div>
    </>
  );
}
