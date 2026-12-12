import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CalendarBlank, EnvelopeSimple, GithubLogo } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { containerClass } from '@/components/layout/section';
import { hero, person, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className={cn(containerClass, 'grid items-center gap-10 pb-16 pt-10 md:grid-cols-12 md:gap-12 md:pb-20 md:pt-16')}>
      <div className="md:col-span-7">
        <h1 className="hero-in text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em]" style={delay(0)}>
          {hero.headline[locale]}
        </h1>
        <p className="hero-in mt-6 max-w-[32rem] text-lg text-muted" style={delay(120)}>{hero.sub[locale]}</p>
        <div className="hero-in mt-8 flex flex-wrap gap-3" style={delay(240)}>
          <Button asChild size="lg">
            <a href={`mailto:${person.email}`}><EnvelopeSimple size={20} aria-hidden="true" />{ui.email[locale]}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.github} rel="noopener"><GithubLogo size={20} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="hero-in grid gap-3 md:col-span-5" style={delay(180)}>
        <Image src="/profile.jpg" alt={hero.photoAlt[locale]} width={720} height={720} priority sizes="(min-width: 768px) 420px, 90vw" className="aspect-square w-full rounded-ui border border-rule object-cover" />
        <Card className="flex items-center gap-3 px-4 py-3 text-sm">
          <CalendarBlank size={20} className="shrink-0 text-accent" aria-hidden="true" />
          {hero.status[locale]}
        </Card>
      </div>
    </section>
  );
}
