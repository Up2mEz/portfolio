import type { CSSProperties } from 'react';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

export function ValidationSplit({ locale }: { locale: Locale }) {
  return (
    <figure className="grid gap-3" aria-label={t.validation.caption[locale]}>
      <div className="flex h-12 gap-1.5">
        <span data-grow style={step(0)} className="flex w-[80%] items-center rounded-ui bg-muted px-3 text-sm text-paper">{t.validation.train[locale]}</span>
        <span data-grow style={step(1)} className="flex w-[20%] items-center rounded-ui bg-accent px-3 text-sm text-paper">{t.validation.valid[locale]}</span>
      </div>
      <div data-step style={step(2)} className="flex justify-between text-xs text-muted">
        <span>{t.validation.earlier[locale]}</span>
        <span>{t.validation.later[locale]}</span>
      </div>
      <figcaption className="text-xs text-muted">{t.validation.caption[locale]}</figcaption>
    </figure>
  );
}
