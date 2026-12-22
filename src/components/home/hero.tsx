import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Car, EnvelopeSimple, GithubLogo, MagnifyingGlass, Storefront } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/ui/button';
import { hero, person, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const photo = '/hero-fuji.jpg';

const problemIcons = { car: Car, store: Storefront, search: MagnifyingGlass } as const;

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/**
 * The photo fills the right side from head to shoes, with a blurred copy behind the whole section so its edge has no seam.
 * In the source photo the person starts 25% from the left. The text column (md:w-[59%]) ends before that point
 * (48% + 25% of 52% = 61% of the section), so text never covers them. Keep both widths in sync.
 * On small screens the photo sits under the text.
 */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="relative isolate -mt-[5rem] overflow-hidden md:flex md:min-h-[clamp(34rem,calc(100svh-4.5rem),46rem)] md:items-center">
      <div aria-hidden="true" className="absolute inset-0 -z-20 opacity-35 [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]">
        <Image src={photo} alt="" fill sizes="20vw" className="scale-110 object-cover object-[50%_35%] blur-3xl" />
      </div>

      <div className="px-5 pb-6 pt-[6.5rem] md:w-[59%] md:pb-10 md:pl-[max(2rem,calc((100vw-1120px)/2+2rem))] md:pr-4 md:pt-24">
        <p className="hero-in text-base font-semibold sm:hidden" style={delay(0)}>{locale === 'th' ? person.nameTh : person.name}</p>
        <h1 className="hero-in mt-2 max-w-[36rem] text-balance text-[clamp(2.125rem,3.9vw,3.5rem)] sm:mt-0 font-semibold leading-[1.1] tracking-[-0.025em]" style={delay(60)}>
          {hero.headline.lead[locale]} <span className="text-accent">{hero.headline.accent[locale]}</span>
        </h1>
        <p className="hero-in mt-4 max-w-[29rem] text-base md:max-lg:max-w-[20rem] text-ink/85 sm:mt-5 sm:text-lg" style={delay(120)}>{hero.sub[locale]}</p>
        <ul className="hero-in mt-5 hidden max-w-[34rem] flex-wrap gap-2 sm:flex" style={delay(180)}>
          {hero.problems.map((p) => {
            const Icon = problemIcons[p.icon];
            return (
              <li key={p.slug}>
                <Link
                  href={`/${locale}/work/${p.slug}`}
                  className="flex min-h-11 items-center gap-2 rounded-ui border border-rule bg-surface px-3 text-sm transition-colors hover:border-ink"
                >
                  <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />
                  {p.text[locale]}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hero-in mt-6 flex flex-wrap gap-3 sm:mt-7" style={delay(240)}>
          <Button asChild size="lg">
            <a href={`mailto:${person.email}`}><EnvelopeSimple size={20} aria-hidden="true" />{ui.email[locale]}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.github} rel="noopener"><GithubLogo size={20} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="hero-in relative -z-10 aspect-[4/3] sm:aspect-[3/2] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[52%]" style={delay(120)}>
        <Image
          src={photo}
          alt={hero.photoAlt[locale]}
          fill
          priority
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover object-[30%_76%] [mask-image:linear-gradient(to_bottom,transparent,rgb(0_0_0/0.5)_9%,#000_20%)] md:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.06)_4%,rgb(0_0_0/0.25)_9%,rgb(0_0_0/0.6)_15%,rgb(0_0_0/0.9)_20%,#000_24%)]"
        />
      </div>
    </section>
  );
}
