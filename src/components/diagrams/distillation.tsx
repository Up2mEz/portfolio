import type { CSSProperties } from 'react';
import { ArrowRight, Cpu } from '@phosphor-icons/react/dist/ssr';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

export function Distillation({ locale }: { locale: Locale }) {
  return (
    <figure className="grid gap-4" aria-label={t.distill.caption[locale]}>
      <div className="flex items-center gap-2 sm:gap-3">
        <span data-step style={step(0)} className="flex h-20 min-w-0 flex-[3] items-center justify-center rounded-ui border border-ink bg-surface px-2 text-center text-xs font-medium sm:px-3 sm:text-sm">
          {t.distill.teacher[locale]}
        </span>
        <ArrowRight data-step style={step(1)} size={18} className="shrink-0 text-accent" aria-hidden="true" />
        <span data-step style={step(2)} className="flex h-14 min-w-0 flex-[2] items-center justify-center rounded-ui border border-accent bg-accent-soft px-2 text-center text-xs font-medium sm:px-3 sm:text-sm">
          {t.distill.student[locale]}
        </span>
        <ArrowRight data-step style={step(3)} size={18} className="shrink-0 text-accent" aria-hidden="true" />
        <span data-step style={step(4)} className="flex size-10 shrink-0 items-center justify-center rounded-ui bg-ink text-paper sm:size-14">
          <Cpu size={26} aria-hidden="true" />
        </span>
      </div>
      <p data-step style={step(5)} className="text-right text-sm text-muted">{t.distill.device[locale]}</p>
      <figcaption className="text-xs text-muted">{t.distill.caption[locale]}</figcaption>
    </figure>
  );
}
