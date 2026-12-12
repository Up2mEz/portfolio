import { notFound } from 'next/navigation';
import { About, Contact, Hero, Recognition, Skills, WorkIndex } from '@/components/sections';
import { isLocale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <Hero locale={locale} />
      <Recognition locale={locale} />
      <WorkIndex locale={locale} />
      <About locale={locale} />
      <Skills locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
