import type { CSSProperties } from 'react';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

/** Illustrative proportions only. The real budgets are in the team repository. */
const segments = [
  { key: 'prompt', width: 'w-[42%]', tone: 'bg-muted' },
  { key: 'thinking', width: 'w-[33%]', tone: 'border border-accent bg-accent-soft' },
  { key: 'answer', width: 'w-[25%]', tone: 'bg-accent' },
] as const;

export function TokenBudget({ locale }: { locale: Locale }) {
  return (
    <figure className="grid gap-4" aria-label={t.tokens.caption[locale]}>
      <div className="flex h-12 gap-1.5">
        {segments.map((s, i) => (
          <span key={s.key} data-grow style={step(i)} className={`block rounded-ui ${s.width} ${s.tone}`} />
        ))}
      </div>
      <ul className="grid gap-1.5 text-sm text-muted sm:grid-cols-3">
        {segments.map((s, i) => (
          <li key={s.key} data-step style={step(i + 1)} className="flex items-center gap-2">
            <span aria-hidden="true" className={`size-3 shrink-0 rounded-sm ${s.tone}`} />
            {t.tokens[s.key][locale]}
          </li>
        ))}
      </ul>
      <figcaption className="text-xs text-muted">{t.tokens.caption[locale]}</figcaption>
    </figure>
  );
}
