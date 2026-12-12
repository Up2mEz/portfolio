import { CalendarBlank, GraduationCap, Laptop } from '@phosphor-icons/react/dist/ssr';
import { Section } from '@/components/layout/section';
import { about, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const icons = { school: GraduationCap, calendar: CalendarBlank, laptop: Laptop } as const;

export function About({ locale }: { locale: Locale }) {
  return (
    <Section id="about" title={ui.aboutTitle[locale]}>
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <p data-reveal className="max-w-[40rem] text-lg md:col-span-7">{about.body[locale]}</p>
        <ul data-reveal className="grid gap-5 md:col-span-5" style={{ '--d': '120ms' } as React.CSSProperties}>
          {about.facts.map((f) => {
            const Icon = icons[f.icon];
            return (
              <li key={f.text.en} className="flex items-start gap-3 border-t border-rule pt-5 first:border-t-0 first:pt-0">
                <Icon size={22} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{f.text[locale]}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
