import { Section } from '@/components/layout/section';
import { ProjectCard } from '@/components/home/project-card';
import { visibleProjects } from '@/content/projects';
import { ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

export function WorkGrid({ locale }: { locale: Locale }) {
  return (
    <Section id="work" title={ui.workTitle[locale]} intro={ui.workIntro[locale]}>
      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} locale={locale} wide={i === 0 || (i === visibleProjects.length - 1 && visibleProjects.length % 2 === 0)} index={i} />
        ))}
      </div>
    </Section>
  );
}
