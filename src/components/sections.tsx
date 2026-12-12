import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { Button } from '@/components/ui/button';
import { about, hero, person, recognition, skills, skillsWithoutCaseStudy, ui } from '@/content/site';
import { getProject, visibleProjects } from '@/content/projects';
import type { Locale } from '@/lib/i18n';

const wrap = 'mx-auto w-full max-w-[1120px] px-5 md:px-8';
const h2 = 'text-[1.75rem] font-semibold leading-tight tracking-tight';

export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className={`${wrap} grid items-center gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-20`}>
      <div className="md:col-span-7">
        <h1 className="text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em]">{hero.headline[locale]}</h1>
        <p className="mt-5 max-w-[34rem] text-lg text-muted">{hero.sub[locale]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><a href={`mailto:${person.email}`}>{ui.email[locale]}</a></Button>
          <Button asChild variant="outline"><a href={person.github} rel="noopener">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></Button>
        </div>
      </div>
      <div className="md:order-last md:col-span-5">
        <Image src="/profile.jpg" alt={hero.photoAlt[locale]} width={720} height={720} priority sizes="(min-width: 768px) 420px, 80vw" className="aspect-square w-full max-w-[26rem] rounded-ui object-cover md:ml-auto" />
      </div>
    </section>
  );
}

export function Recognition({ locale }: { locale: Locale }) {
  return (
    <section className="border-y border-rule bg-surface">
      <dl className={`${wrap} grid gap-x-10 gap-y-5 py-8 md:grid-cols-3`}>
        {recognition.map((r) => (
          <div key={r.event}>
            <dt className="font-semibold">{r.rank[locale]}<span className="ml-2 font-mono text-sm font-normal text-muted">{r.year}</span></dt>
            <dd className="mt-1 text-[0.95rem] text-muted">
              {r.event}
              {r.note ? <span className="mt-1 block">{r.note[locale]}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function WorkIndex({ locale }: { locale: Locale }) {
  return (
    <section id="work" className={`${wrap} pt-20`}>
      <h2 className={h2}>{ui.workTitle[locale]}</h2>
      <p className="mt-3 max-w-[40rem] text-muted">{ui.workIntro[locale]}</p>
      <ol className="mt-10 border-t border-ink">
        {visibleProjects.map((p) => (
          <li key={p.slug} className="border-b border-rule">
            <Link href={`/${locale}/work/${p.slug}`} className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
              <div className="md:col-span-7">
                <h3 className="text-2xl font-semibold tracking-tight group-hover:text-accent">{p.title} <span className="font-mono text-base font-normal text-muted">{p.year}</span></h3>
                <p className="mt-2 text-muted">{p.oneLine[locale]}</p>
              </div>
              <div className="md:col-span-5 md:text-right">
                <p className="font-mono text-[1.65rem] font-medium leading-tight text-accent tabular-nums">{p.metric.value}</p>
                <p className="mt-1 text-sm text-muted">{p.metric.label[locale]}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About({ locale }: { locale: Locale }) {
  return (
    <section id="about" className={`${wrap} pt-24`}>
      <h2 className={h2}>{ui.aboutTitle[locale]}</h2>
      <p className="mt-4 max-w-[65ch]">{about.body[locale]}</p>
    </section>
  );
}

export function Skills({ locale }: { locale: Locale }) {
  return (
    <section id="skills" className={`${wrap} pt-24`}>
      <h2 className={h2}>{ui.skillsTitle[locale]}</h2>
      <p className="mt-3 text-muted">{ui.skillsNote[locale]}</p>
      <dl className="mt-8 grid gap-6">
        {skills.map((g) => (
          <div key={g.group.en} className="grid gap-1 md:grid-cols-[13rem_1fr] md:gap-8">
            <dt className="font-semibold">{g.group[locale]}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1">
              {g.used.map((s) => {
                const first = s.slugs.map(getProject).find(Boolean);
                return first ? (
                  <Link key={s.name} href={`/${locale}/work/${first.slug}`} className="inline-flex min-h-11 items-center text-accent underline decoration-accent/40 hover:decoration-accent">{s.name}</Link>
                ) : <span key={s.name}>{s.name}</span>;
              })}
            </dd>
          </div>
        ))}
        <div className="grid gap-1 md:grid-cols-[13rem_1fr] md:gap-8">
          <dt className="font-semibold text-muted">{ui.skillsOther[locale]}</dt>
          <dd className="text-muted">{skillsWithoutCaseStudy.join(', ')}</dd>
        </div>
      </dl>
    </section>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  return (
    <section id="contact" className={`${wrap} py-24`}>
      <div className="border-t border-ink pt-10">
        <h2 className={h2}>{ui.contactTitle[locale]}</h2>
        <p className="mt-3 text-muted">{ui.contactBody[locale]}</p>
        <a href={`mailto:${person.email}`} className="mt-6 inline-block break-all text-[clamp(1.4rem,3.4vw,2.25rem)] font-semibold tracking-tight text-accent underline decoration-accent/40 underline-offset-8 hover:decoration-accent">{person.email}</a>
        <p className="mt-4 flex flex-wrap gap-x-6">
          <a href={person.github} rel="noopener" className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:text-accent">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href={person.linkedin} rel="noopener" className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:text-accent">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
        </p>
      </div>
    </section>
  );
}
