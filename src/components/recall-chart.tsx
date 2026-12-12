import { ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

// Recall@5 figures as reported in the team repository (52 answerable test questions). Axis starts at 0.
const rows = [
  { key: 'dense', value: 80.8, tone: 'bg-muted' },
  { key: 'hybrid', value: 88.5, tone: 'bg-accent' },
  { key: 'rerank', value: 91.3, tone: 'bg-muted' },
] as const;

export function RecallChart({ locale }: { locale: Locale }) {
  return (
    <figure>
      <figcaption className="mb-4 font-semibold">{ui.chart.title[locale]}</figcaption>
      <ul className="grid gap-4">
        {rows.map((r) => (
          <li key={r.key} className="grid grid-cols-[minmax(0,8.5rem)_1fr_3.5rem] items-center gap-3 text-[0.95rem] sm:grid-cols-[13rem_1fr_3.5rem]">
            <span>{ui.chart[r.key][locale]}</span>
            <span aria-hidden="true" className="block">
              <span className={`block h-3 rounded-ui ${r.tone}`} style={{ width: `${r.value}%` }} />
            </span>
            <span className="text-right font-mono tabular-nums">{r.value.toFixed(1)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">{ui.chart.source[locale]}</p>
    </figure>
  );
}
