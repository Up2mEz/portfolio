import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Car, ChartLineUp, Cpu, Gauge, MagnifyingGlass, Storefront, Waves } from '@phosphor-icons/react/dist/ssr';
import { TechLogo } from '@/components/brand/tech-logo';
import { MetricValue } from '@/components/home/metric-value';
import { ProjectMedia } from '@/components/home/project-media';
import { Card } from '@/components/ui/card';
import { ui } from '@/content/site';
import type { Project, ProjectIcon } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const icons: Record<ProjectIcon, typeof Gauge> = { search: MagnifyingGlass, store: Storefront, gauge: Gauge, car: Car, chip: Cpu, chart: ChartLineUp, waves: Waves };

type Props = { project: Project; locale: Locale; wide?: boolean; index: number };

export function ProjectCard({ project: p, locale, wide = false, index }: Props) {
  const Icon = icons[p.icon];
  return (
    <Card
      interactive
      data-reveal
      style={{ '--d': `${index * 90}ms` } as CSSProperties}
      className={cn('group overflow-hidden', wide ? 'md:col-span-2 md:grid md:grid-cols-12' : 'flex flex-col')}
    >
      <div className={cn('flex flex-col gap-5 p-6 md:p-8', wide ? 'md:col-span-5' : 'order-2 flex-1')}>
        <p className="flex items-center gap-2 text-sm text-muted">
          <Icon size={20} className="text-accent" aria-hidden="true" />
          <span>{p.kind[locale]}</span>
          <span className="font-mono">{p.year}</span>
        </p>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">
            <Link href={`/${locale}/work/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">{p.title}</Link>
          </h3>
          <p className="mt-2 text-muted">{p.role[locale]}</p>
        </div>
        <div>
          <p className="font-mono text-[2rem] font-medium leading-tight text-accent"><MetricValue metric={p.metric} /></p>
          <p className="mt-1 text-sm text-muted">{p.metricLabel[locale]}</p>
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={ui.sections.tools[locale]}>
          {p.tools.map((t) => <li key={t}><TechLogo name={t} /></li>)}
        </ul>
        <p className="mt-auto flex items-center gap-2 pt-2 text-sm font-medium">
          {ui.readMore[locale]}
          <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
        </p>
      </div>
      <div
        aria-hidden="true"
        className={cn('flex items-center bg-gradient-to-br from-white/20 via-white/10 to-accent-soft/70 p-6 md:p-8', wide ? 'border-t border-ink/8 md:col-span-7 md:border-l md:border-t-0' : 'order-1 border-b border-ink/8')}
      >
        <div className="w-full"><ProjectMedia project={p} locale={locale} wide={wide} /></div>
      </div>
    </Card>
  );
}
