import Image from 'next/image';
import type { ProjectImage } from '@/content/types';
import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type Props = { images: ProjectImage[]; locale: Locale };

/** Images marked `half` or `third` share a row from the sm breakpoint; the rest take a full row. */
export function ProjectGallery({ images, locale }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-6">
      {images.map((img) => (
        <figure key={img.src} className={cn(img.span === 'third' ? 'sm:col-span-2' : img.span === 'half' ? 'sm:col-span-3' : 'sm:col-span-6')}>
          <Image
            src={img.src}
            alt={img.alt[locale]}
            width={img.width}
            height={img.height}
            sizes={img.span === 'third' ? '(min-width: 640px) 33vw, 92vw' : img.span === 'half' ? '(min-width: 640px) 50vw, 92vw' : '(min-width: 1152px) 1056px, 92vw'}
            className="w-full rounded-ui border border-rule"
          />
          <figcaption className="mt-2 text-sm text-muted">{img.caption[locale]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
