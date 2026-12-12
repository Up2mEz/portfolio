import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { RecallChart } from '@/components/recall-chart';
import { getProject, visibleProjects } from '@/content/projects';
import { ui } from '@/content/site';
import { isLocale, locales, type L } from '@/lib/i18n';

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((locale) => visibleProjects.map((p) => ({ locale, slug: p.slug })));

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(locale) || !p) return {};
  return { title: `${p.title} | Thanakrit Samoenar`, description: p.oneLine[locale] };
}

const label = 'text-sm font-semibold uppercase tracking-wide text-muted';

function List({ items, locale }: { items: L[]; locale: 'en' | 'th' }) {
  return (
    <ul className="mt-3 grid gap-3">
      {items.map((i) => <li key={i.en} className="border-l-2 border-rule pl-4">{i[locale]}</li>)}
    </ul>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { locale, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(locale) || !p) notFound();

  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 py-12 md:px-8 md:py-16">
      <Link href={`/${locale}#work`} className="inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink">
        <ArrowLeft size={16} aria-hidden="true" /> {ui.back[locale]}
      </Link>

      <header className="mt-6 grid gap-6 border-b border-ink pb-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="font-mono text-sm text-muted">{p.year}</p>
          <h1 className="mt-1 text-[clamp(2rem,4.2vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{p.title}</h1>
          <p className="mt-3 text-muted">{p.kind[locale]}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <p className="font-mono text-3xl font-medium leading-tight text-accent tabular-nums">{p.metric.value}</p>
          <p className="mt-1 text-sm text-muted">{p.metric.label[locale]}</p>
        </div>
      </header>

      <div className="mt-10 grid gap-12 md:grid-cols-12">
        <section className="md:col-span-8 md:col-start-1">
          <h2 className={label}>{ui.sections.context[locale]}</h2>
          <p className="mt-3 max-w-[65ch]">{p.context[locale]}</p>
        </section>

        <section className="grid gap-10 md:col-span-12 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className={label}>{ui.sections.mine[locale]}</h2>
            <List items={p.mine} locale={locale} />
          </div>
          <div>
            <h2 className={label}>{ui.sections.team[locale]}</h2>
            <List items={p.team} locale={locale} />
          </div>
        </section>

        <section className="md:col-span-12">
          <h2 className={label}>{ui.sections.decisions[locale]}</h2>
          <ol className="mt-4 grid gap-8 md:max-w-[46rem]">
            {p.decisions.map((d) => (
              <li key={d.title.en}>
                <h3 className="text-xl font-semibold tracking-tight">{d.title[locale]}</h3>
                <p className="mt-1 text-muted">{d.body[locale]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="md:col-span-12">
          <h2 className={label}>{ui.sections.result[locale]}</h2>
          <p className="mt-3 max-w-[65ch]">{p.result[locale]}</p>
          {p.chart === 'recall' ? <div className="mt-8 max-w-[40rem]"><RecallChart locale={locale} /></div> : null}
        </section>

        <section className="md:col-span-8">
          <h2 className={label}>{ui.sections.limits[locale]}</h2>
          <p className="mt-3 max-w-[65ch]">{p.limits[locale]}</p>
        </section>

        <section className="md:col-span-12 border-t border-rule pt-8">
          <h2 className={label}>{ui.sections.stack[locale]}</h2>
          <p className="mt-3">{p.stack.join(', ')}</p>
          {p.link ? (
            <a href={p.link.href} rel="noopener" className="mt-4 inline-flex items-center gap-1 text-accent underline underline-offset-4">{p.link.label[locale]} <ArrowUpRight size={14} aria-hidden="true" /></a>
          ) : null}
          {p.privateNote ? <p className="mt-4 text-muted">{p.privateNote[locale]}</p> : null}
        </section>
      </div>
    </article>
  );
}
