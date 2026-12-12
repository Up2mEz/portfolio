import Link from 'next/link';
import { TechLogo } from '@/components/brand/tech-logo';
import { Section } from '@/components/layout/section';
import { projectUsingTool } from '@/content/projects';
import { toolGroups, ui } from '@/content/site';
import type { Locale } from '@/lib/i18n';

export function Tools({ locale }: { locale: Locale }) {
  return (
    <Section id="tools" title={ui.toolsTitle[locale]} intro={ui.toolsIntro[locale]}>
      <div data-reveal className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {toolGroups.map((g) => (
          <div key={g.group.en}>
            <h3 className="text-sm font-semibold text-muted">{g.group[locale]}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {g.items.map((item) => {
                const used = projectUsingTool(item);
                const chip = <TechLogo name={item} className="text-[0.95rem]" />;
                return (
                  <li key={item}>
                    {used ? (
                      <Link href={`/${locale}/work/${used.slug}`} className="flex min-h-9 items-center underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                        {chip}
                      </Link>
                    ) : (
                      <span className="flex min-h-9 items-center">{chip}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
