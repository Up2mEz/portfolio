'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Adds `is-in` to every [data-reveal] element once it scrolls into view. Pre-states live in globals.css. */
export function RevealObserver() {
  const pathname = usePathname();

  // Switching locale remounts <html>, and React drops the `js` class that the inline script added.
  // Mark what is already on screen as shown first, so nothing blinks, then turn the pre-states back on.
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains('js')) return;
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
    root.classList.add('js');
  }, [pathname]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
