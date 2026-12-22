'use client';

import { useLayoutEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { otherLocale, type Locale } from '@/lib/i18n';

/** Text blocks that exist in the same order in both languages. */
const BLOCKS = 'main :is(h1, h2, h3, p, li, figure)';
const HEADER_BOTTOM = 80;

type Place = { path: string; index: number; count: number; top: number };

/** Lives outside React because switching locale remounts the whole layout, this component included. */
let place: Place | null = null;

function remember(path: string) {
  const blocks = [...document.querySelectorAll(BLOCKS)];
  let index = -1;
  let top = Infinity;
  blocks.forEach((el, i) => {
    const y = el.getBoundingClientRect().top;
    if (Math.abs(y - HEADER_BOTTOM) < Math.abs(top - HEADER_BOTTOM)) [index, top] = [i, y];
  });
  place = window.scrollY < HEADER_BOTTOM || index < 0 ? null : { path, index, count: blocks.length, top };
}

/** Puts the remembered block back at the same height on screen. Returns false if the new page is not ready. */
function restore({ index, count, top }: Place) {
  const blocks = document.querySelectorAll(BLOCKS);
  const block = blocks[index];
  if (!block || blocks.length !== count) return false;
  window.scrollBy({ top: block.getBoundingClientRect().top - top, behavior: 'instant' });
  return true;
}

/** Switches between /en and /th and keeps the reader on the paragraph they were reading. */
export function LanguageSwitch({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const other = otherLocale(locale);
  const href = pathname.replace(/^\/(en|th)/, `/${other}`);

  useLayoutEffect(() => {
    const saved = place;
    place = null;
    if (!saved || saved.path !== pathname) return;

    let frame = 0;
    let tries = 0;
    let cancelled = false;
    const run = () => {
      if (!restore(saved)) {
        if (++tries < 60) frame = requestAnimationFrame(run);
        return;
      }
      // The other language may still be loading its font, which changes line breaks. Correct once, unless the reader has moved.
      const y = window.scrollY;
      frame = requestAnimationFrame(() => {
        document.fonts.ready.then(() => {
          if (!cancelled && Math.abs(window.scrollY - y) < 2) restore(saved);
        });
      });
    };
    run();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <Link href={href} hrefLang={other} lang={other} scroll={false} onNavigate={() => remember(href)} className={className}>
      {other === 'th' ? 'ไทย' : 'EN'}
    </Link>
  );
}
