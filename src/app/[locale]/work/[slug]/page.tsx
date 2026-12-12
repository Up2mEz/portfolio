import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { TechLogo } from '@/components/brand/tech-logo';
import { CaseList } from '@/components/case-study/case-list';
import { CaseSection } from '@/components/case-study/case-section';
import { ProjectDiagram } from '@/components/diagrams/project-diagram';
import { RecallChart } from '@/components/diagrams/recall-chart';
import { MetricValue } from '@/components/home/metric-value';
import { containerClass } from '@/components/layout/section';
import { getProject, nextProject, visibleProjects } from '@/content/projects';
import { person, ui } from '@/content/site';
import { isLocale, locales } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => visibleProjects.map((p) => ({ locale, slug: p.slug })));

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(locale) || !p) return {};
  return { title: `${p.title} | ${person.name}`, description: p.role[locale] };
}

export default async function CaseStudy({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(locale) || !p) notFound();
  const next = nextProject(p.slug);

  return (
    <article className={cn(containerClass, 'py-12 md:py-16')}>
      <Link href={`/${locale}#work`} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
        <ArrowLeft size={16} aria-hidden="true" /> {ui.back[locale]}
      </Link>

      <header className="hero-in mt-6 grid gap-6 pb-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="font-mono text-sm text-muted">{p.kind[locale]} · {p.year}</p>
          <h1 className="mt-2 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{p.title}</h1>
          <p className="mt-3 max-w-[40rem] text-lg text-muted">{p.role[locale]}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <p className="font-mono text-4xl font-medium leading-tight text-accent"><MetricValue metric={p.metric} /></p>
          <p className="mt-1 text-sm text-muted">{p.metricLabel[locale]}</p>
        </div>
      </header>

      <div data-reveal className="rounded-ui border border-rule bg-gradient-to-br from-surface via-surface to-accent-soft/60 p-6 shadow-card md:p-10" aria-hidden="true">
        <ProjectDiagram id={p.diagram} locale={locale} />
      </div>

      <div className="mt-12 grid gap-10">
        <CaseSection title={ui.sections.context[locale]}><p className="max-w-[65ch]">{p.context[locale]}</p></CaseSection>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <CaseSection title={ui.sections.mine[locale]}><CaseList items={p.mine} locale={locale} /></CaseSection>
          {p.team.length > 0 ? <CaseSection title={ui.sections.team[locale]}><CaseList items={p.team} locale={locale} /></CaseSection> : null}
        </div>

        <CaseSection title={ui.sections.decisions[locale]}>
          <ol className="grid gap-8 md:max-w-[46rem]">
            {p.decisions.map((d) => (
              <li key={d.title.en}>
                <h3 className="text-lg font-semibold tracking-tight">{d.title[locale]}</h3>
                <p className="mt-1 text-muted">{d.body[locale]}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection title={ui.sections.result[locale]}>
          <p className="max-w-[65ch]">{p.result[locale]}</p>
          {p.chart === 'recall' ? <div className="mt-8 max-w-[40rem]"><RecallChart locale={locale} /></div> : null}
        </CaseSection>

        {p.images?.length ? (
          <CaseSection title={ui.sections.figures[locale]}>
            <div className="grid gap-6">
              {p.images.map((img) => (
                <figure key={img.src}>
                  <Image src={img.src} alt={img.alt[locale]} width={img.width} height={img.height} sizes="(min-width: 1152px) 1056px, 92vw" className="w-full rounded-ui border border-rule" />
                  <figcaption className="mt-2 text-sm text-muted">{img.caption[locale]}</figcaption>
                </figure>
              ))}
            </div>
          </CaseSection>
        ) : null}

        <CaseSection title={ui.sections.limits[locale]}><p className="max-w-[65ch]">{p.limits[locale]}</p></CaseSection>

        <CaseSection title={ui.sections.tools[locale]}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">{p.tools.map((t) => <li key={t}><TechLogo name={t} className="text-[0.95rem]" /></li>)}</ul>
          {p.link ? (
            <a href={p.link.href} rel="noopener" className="mt-5 inline-flex min-h-11 items-center gap-1 text-accent underline underline-offset-4">
              {p.link.label[locale]} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
          {p.privateNote ? <p className="mt-4 text-muted">{p.privateNote[locale]}</p> : null}
        </CaseSection>
      </div>

      {next ? (
      <Link
        href={`/${locale}/work/${next.slug}`}
        className="group mt-16 flex items-center justify-between gap-4 rounded-ui border border-rule bg-surface p-6 transition-colors hover:border-ink"
      >
        <span>
          <span className="block text-sm text-muted">{ui.next[locale]}</span>
          <span className="mt-1 block text-xl font-semibold tracking-tight">{next.title}</span>
        </span>
        <ArrowRight size={24} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
      ) : null}
    </article>
  );
}
