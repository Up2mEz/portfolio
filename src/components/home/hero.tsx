import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Car, EnvelopeSimple, GithubLogo, MagnifyingGlass, Storefront } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/ui/button';
import { hero, person, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

const problemIcons = { car: Car, store: Storefront, search: MagnifyingGlass } as const;

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/**
 * Full-bleed split, starting under the floating header: text on the left, aligned to the page container, and the photo filling the right half to the screen edge.
 * On small screens the photo becomes a banner under the text.
 */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="-mt-[5rem] grid bg-[radial-gradient(52rem_30rem_at_8%_0%,var(--color-accent-soft),transparent_72%)] md:min-h-[32rem] md:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col justify-center px-5 pb-8 pt-[7rem] md:pb-10 md:pt-[6.5rem] md:pl-[max(2rem,calc((100vw-1120px)/2+2rem))] md:pr-12">
        <h1 className="hero-in text-balance text-[clamp(2rem,3.9vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em]" style={delay(0)}>
          {hero.headline.lead[locale]} <span className="text-accent">{hero.headline.accent[locale]}</span>
        </h1>
        <p className="hero-in mt-4 max-w-[30rem] text-base text-muted sm:mt-6 sm:text-lg" style={delay(120)}>{hero.sub[locale]}</p>
        <ul className="hero-in mt-5 hidden flex-wrap gap-2 sm:flex" style={delay(180)}>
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
        <div className="hero-in mt-6 flex flex-wrap gap-3 sm:mt-8" style={delay(240)}>
          <Button asChild size="lg">
            <a href={`mailto:${person.email}`}><EnvelopeSimple size={20} aria-hidden="true" />{ui.email[locale]}</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={person.github} rel="noopener"><GithubLogo size={20} aria-hidden="true" />GitHub<ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
        </div>
      </div>

      <div className="hero-in relative aspect-[16/9] md:aspect-auto" style={delay(180)}>
        <Image
          src="/profile-hero.jpg"
          alt={hero.photoAlt[locale]}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_72%] md:object-[50%_38%] md:[mask-image:linear-gradient(to_right,transparent_0%,rgb(0_0_0/0.04)_6%,rgb(0_0_0/0.16)_14%,rgb(0_0_0/0.4)_24%,rgb(0_0_0/0.72)_34%,rgb(0_0_0/0.92)_44%,#000_54%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(200deg,transparent_55%,rgb(182_58_10/0.16))]" />
      </div>
    </section>
  );
}
