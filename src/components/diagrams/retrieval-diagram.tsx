import type { CSSProperties } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react/dist/ssr';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;
const Line = ({ tone = 'bg-rule' }: { tone?: string }) => <span className={`block h-2 rounded-full ${tone}`} />;

/** 128-token match (2 rows) inside its 512-token parent (8 rows): the 1:4 ratio is real. */
export function RetrievalDiagram({ locale }: { locale: Locale }) {
  return (
    <figure className="grid gap-4" aria-label={t.retrieval.caption[locale]}>
      <div className="grid grid-cols-[auto_1fr] items-center gap-4">
        <div data-step style={step(0)} className="flex items-center gap-2 rounded-ui border border-ink bg-surface px-3 py-2 text-sm font-medium">
          <MagnifyingGlass size={18} aria-hidden="true" />
          {t.retrieval.query[locale]}
        </div>
        <div className="grid gap-1.5 rounded-ui border border-rule bg-surface p-3">
          <Line /><Line />
          <div className="relative grid gap-1.5 rounded-lg p-2">
            <span data-step style={step(2)} aria-hidden="true" className="absolute inset-0 rounded-lg border border-accent bg-accent-soft" />
            <span className="relative"><Line /></span>
            <span className="relative"><Line /></span>
            <span data-grow style={step(1)} className="relative grid gap-1.5">
              <Line tone="bg-accent" /><Line tone="bg-accent" />
            </span>
            <span className="relative"><Line /></span>
            <span className="relative"><Line /></span>
            <span className="relative"><Line /></span>
            <span className="relative"><Line /></span>
          </div>
          <Line /><Line />
        </div>
      </div>
      <ul className="grid gap-1.5 text-sm text-muted sm:grid-cols-2">
        <li data-step style={step(3)} className="flex items-center gap-2"><span aria-hidden="true" className="size-3 shrink-0 rounded-sm bg-accent" />{t.retrieval.matched[locale]}</li>
        <li data-step style={step(4)} className="flex items-center gap-2"><span aria-hidden="true" className="size-3 shrink-0 rounded-sm border border-accent bg-accent-soft" />{t.retrieval.returned[locale]}</li>
      </ul>
    </figure>
  );
}
