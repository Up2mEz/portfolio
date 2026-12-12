import { Trophy } from '@phosphor-icons/react/dist/ssr';
import { containerClass } from '@/components/layout/section';
import { earlier, recognition, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function Recognition({ locale }: { locale: Locale }) {
  return (
    <section aria-label={ui.recognitionLabel[locale]} className={cn(containerClass, 'pt-12')}>
      <ul data-reveal className="grid gap-8 md:grid-cols-3">
        {recognition.map((r) => (
          <li key={r.event} className="flex gap-4">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-ui bg-accent-soft text-accent">
              <Trophy size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold">{r.rank[locale]} <span className="ml-1 font-mono text-sm font-normal text-muted">{r.year}</span></p>
              <p className="mt-0.5 text-[0.95rem]">{r.event}</p>
              {r.note ? <p className="mt-0.5 text-sm text-muted">{r.note[locale]}</p> : null}
            </div>
          </li>
        ))}
      </ul>
      <ul data-reveal className="mt-8 grid gap-2 border-t border-rule pt-6 text-sm text-muted">
        {earlier.map((e) => (
          <li key={e.text.en}>
            <span className="font-mono">{e.year}</span> {e.text[locale]}
          </li>
        ))}
      </ul>
    </section>
  );
}
