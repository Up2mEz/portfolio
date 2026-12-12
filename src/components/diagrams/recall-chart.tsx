import type { CSSProperties } from 'react';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

// Recall@5 as reported in the team repository (52 answerable test questions). Axis starts at 0.
const rows = [
  { key: 'dense', value: 80.8, tone: 'bg-muted' },
  { key: 'hybrid', value: 88.5, tone: 'bg-accent' },
  { key: 'rerank', value: 91.3, tone: 'bg-muted' },
] as const;

export function RecallChart({ locale }: { locale: Locale }) {
  return (
    <figure>
      <figcaption className="mb-4 font-semibold">{t.recall.title[locale]}</figcaption>
      <ul className="grid gap-4">
        {rows.map((r, i) => (
          <li key={r.key} className="grid grid-cols-[minmax(0,8.5rem)_1fr_3.5rem] items-center gap-3 text-[0.95rem] sm:grid-cols-[12rem_1fr_3.5rem]">
            <span>{t.recall[r.key][locale]}</span>
            <span aria-hidden="true" className="block">
              <span data-grow style={{ '--i': i, width: `${r.value}%` } as CSSProperties} className={`block h-3 rounded-full ${r.tone}`} />
            </span>
            <span className="text-right font-mono tabular-nums">{r.value.toFixed(1)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{t.recall.source[locale]}</p>
    </figure>
  );
}
