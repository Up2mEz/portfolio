import type { CSSProperties } from 'react';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

/** Illustrative frames: 1 = occupied, 0 = free. The noisy row flips, the stable row holds. */
const raw = [1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1];
const stable = raw.map(() => 1);

function Row({ label, frames, start }: { label: string; frames: number[]; start: number }) {
  return (
    <div className="grid gap-2">
      <p className="text-sm text-muted">{label}</p>
      <div className="flex gap-1">
        {frames.map((f, i) => (
          <span
            key={i}
            data-step
            style={step(start + i * 0.15)}
            className={`h-8 flex-1 rounded-sm ${f ? 'bg-accent' : 'border border-rule bg-surface'}`}
          />
        ))}
      </div>
    </div>
  );
}

export function ParkingStability({ locale }: { locale: Locale }) {
  return (
    <figure className="grid gap-5" aria-label={t.parking.caption[locale]}>
      <Row label={t.parking.raw[locale]} frames={raw} start={0} />
      <Row label={t.parking.stable[locale]} frames={stable} start={1} />
      <figcaption className="text-xs text-muted">{t.parking.caption[locale]}</figcaption>
    </figure>
  );
}
