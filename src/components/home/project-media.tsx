import Image from 'next/image';
import { ProjectDiagram } from '@/components/diagrams/project-diagram';
import type { Project } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type Props = { project: Project; locale: Locale; wide?: boolean };

/** Card visual: real screenshots when the project has them, its diagram otherwise. Decorative, the card text names the project. */
export function ProjectMedia({ project: p, locale, wide = false }: Props) {
  const covers = p.images?.filter((img) => img.cover) ?? [];
  if (covers.length === 0) return p.diagram ? <ProjectDiagram id={p.diagram} locale={locale} /> : null;

  return (
    <div className={cn('grid gap-4', covers.length > 1 && 'grid-cols-2')}>
      {covers.map((img) => (
        <Image
          key={img.src}
          src={typeof img.cover === 'string' ? img.cover : img.src}
          alt=""
          width={img.width}
          height={img.height}
          sizes={wide ? '(min-width: 768px) 600px, 88vw' : covers.length > 1 ? '(min-width: 768px) 240px, 42vw' : '(min-width: 768px) 480px, 88vw'}
          className={cn('w-full rounded-ui border border-rule object-cover object-top shadow-card', covers.length > 1 ? 'aspect-[10/13]' : !wide && 'aspect-[16/10]')}
        />
      ))}
    </div>
  );
}
