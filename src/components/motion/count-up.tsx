'use client';

import { useEffect, useRef } from 'react';

type Props = { from: number; to: number; decimals: number; suffix?: string; duration?: number };

/** Server HTML holds the final value. When motion is allowed, it counts up once the number is on screen. */
export function CountUp({ from, to, decimals, suffix = '', duration = 1000 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const format = (n: number) => `${n.toFixed(decimals)}${suffix}`;
    el.textContent = format(from);

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          el.textContent = format(from + (to - from) * (1 - Math.pow(1 - p, 3)));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to, decimals, suffix, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {to.toFixed(decimals)}
      {suffix}
    </span>
  );
}
