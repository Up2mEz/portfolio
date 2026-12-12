import type { CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowUpRight, EnvelopeSimple, GithubLogo } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/ui/button';
import { containerClass } from '@/components/layout/section';
import { hero, person, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className={cn(containerClass, 'grid items-center gap-6 pb-8 pt-6 md:grid-cols-12 md:gap-12 md:pb-12 md:pt-10')}>
      <div className="md:col-span-7">
        <h1 className="hero-in text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.025em]" style={delay(0)}>
          {hero.headline[locale]}
        </h1>
        <p className="hero-in mt-4 max-w-[32rem] text-base text-muted sm:mt-6 sm:text-lg" style={delay(120)}>{hero.sub[locale]}</p>
        <div className="hero-in mt-6 flex flex-wrap gap-3 sm:mt-8" style={delay(240)}>
          <Button asChild size="lg">
            <a href={`mailto:${person.email}`}><EnvelopeSimple size={20} aria-hidden="true" />{ui.email[locale]}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.github} rel="noopener"><GithubLogo size={20} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="hero-in md:col-span-5" style={delay(180)}>
        <Image src="/profile.jpg" alt={hero.photoAlt[locale]} width={720} height={720} priority sizes="(min-width: 768px) 420px, 90vw" className="aspect-[2/1] w-full sm:aspect-[4/3] rounded-ui border border-rule object-cover object-[50%_72%] sm:object-[50%_30%] md:aspect-[5/4]" />
      </div>
    </section>
  );
}
