import { notFound } from 'next/navigation';
import { About } from '@/components/home/about';
import { Contact } from '@/components/home/contact';
import { Hero } from '@/components/home/hero';
import { Recognition } from '@/components/home/recognition';
import { Tools } from '@/components/home/tools';
import { ToolsMarquee } from '@/components/home/tools-marquee';
import { WorkGrid } from '@/components/home/work-grid';
import { isLocale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <Hero locale={locale} />
      <ToolsMarquee locale={locale} />
      <Recognition locale={locale} />
      <div className="mt-12 bg-[linear-gradient(180deg,transparent,color-mix(in_oklab,var(--color-accent-soft)_55%,transparent)_18%,color-mix(in_oklab,var(--color-accent-soft)_55%,transparent)_82%,transparent)] pb-24">
        <WorkGrid locale={locale} />
      </div>
      <About locale={locale} />
      <Tools locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
