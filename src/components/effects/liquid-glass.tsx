'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SVG = 'http://www.w3.org/2000/svg';
const HOSTS = '.glass, .glass-card';

/**
 * Displacement map for a rounded lens. The middle is neutral grey (no bend);
 * inside the rim the red and green channels push the sample inward, so the edge mirrors what is behind the glass.
 */
function lensMap(w: number, h: number, radius: number, rim: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - radius);
      const qy = Math.abs(py) - (h / 2 - radius);
      const corner = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const inside = radius - corner - Math.min(Math.max(qx, qy), 0);
      const t = Math.min(Math.max(1 - inside / rim, 0), 1);
      const bend = 1 - Math.sqrt(1 - t * t);
      let nx = 0;
      let ny = 0;
      if (corner > 0) {
        nx = (Math.max(qx, 0) / corner) * Math.sign(px);
        ny = (Math.max(qy, 0) / corner) * Math.sign(py);
      } else if (qx > qy) nx = Math.sign(px);
      else ny = Math.sign(py);
      const i = (y * w + x) * 4;
      image.data[i] = 128 - nx * bend * 127;
      image.data[i + 1] = 128 - ny * bend * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

function node(name: string, attrs: Record<string, string | number>) {
  const el = document.createElementNS(SVG, name);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
}

/**
 * Adds the two parts of the glass that CSS cannot do alone:
 * 1. Edge refraction on `.glass`, through an SVG filter in backdrop-filter. Only Chromium renders it;
 *    other browsers keep the blur, tint and rim from globals.css.
 * 2. A highlight that follows the pointer (`--gx`, `--gy`).
 * Web approximation of Apple's Liquid Glass, not an Apple component.
 */
export function LiquidGlass() {
  const pathname = usePathname();

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const host = (e.target as Element | null)?.closest?.<HTMLElement>(HOSTS);
      if (!host) return;
      const box = host.getBoundingClientRect();
      host.style.setProperty('--gx', `${e.clientX - box.left}px`);
      host.style.setProperty('--gy', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const chromium = /Chrome\//.test(navigator.userAgent);
    if (!chromium || window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return;

    const hosts = [...document.querySelectorAll<HTMLElement>('.glass')];
    const svg = node('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' });
    document.body.append(svg);
    const filters = new Map<Element, SVGElement>();

    const observer = new ResizeObserver((entries) => {
      entries.forEach(({ target }) => {
        const el = target as HTMLElement;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        if (!w || !h) return;
        const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
        const rim = Math.min(22, h * 0.4);
        const href = lensMap(w, h, radius, rim);
        if (!href) return;
        const id = `lens-${hosts.indexOf(el)}`;
        const filter = node('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' });
        filter.append(
          node('feImage', { href, x: 0, y: 0, width: w, height: h, result: 'map' }),
          node('feDisplacementMap', { in: 'SourceGraphic', in2: 'map', scale: rim * 3.6, xChannelSelector: 'R', yChannelSelector: 'G' }),
        );
        filters.get(el)?.remove();
        filters.set(el, filter);
        svg.append(filter);
        el.style.setProperty('--glass-lens', `url(#${id})`);
      });
    });
    hosts.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      hosts.forEach((el) => el.style.removeProperty('--glass-lens'));
      svg.remove();
    };
  }, [pathname]);

  return null;
}
