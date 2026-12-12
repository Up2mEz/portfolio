import type { CSSProperties } from 'react';
import { Coins, FileMagnifyingGlass, QrCode, UserCheck } from '@phosphor-icons/react/dist/ssr';
import { diagramText as t } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const icons = [QrCode, Coins, FileMagnifyingGlass, UserCheck];
const step = (i: number): CSSProperties => ({ '--i': i }) as CSSProperties;

export function LendingFlow({ locale }: { locale: Locale }) {
  return (
    <figure aria-label={t.lending.caption[locale]}>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
        {t.lending.steps.map((label, i) => {
          const Icon = icons[i] ?? QrCode;
          const last = i === t.lending.steps.length - 1;
          return (
            <li key={label.en} className="relative flex flex-col items-center gap-3 text-center">
              <span
                data-step
                style={step(i)}
                className={`flex size-14 items-center justify-center rounded-ui border bg-surface ${last ? 'border-accent text-accent' : 'border-ink text-ink'}`}
              >
                <Icon size={26} aria-hidden="true" />
              </span>
              <span data-step style={step(i)} className="text-sm font-medium leading-snug">{label[locale]}</span>
              {!last ? (
                <span aria-hidden="true" className="absolute left-[calc(50%+2.25rem)] right-[calc(-50%+2.25rem)] top-7 hidden h-px bg-rule sm:block">
                  <span data-grow style={step(i + 1)} className="block h-full bg-accent" />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
