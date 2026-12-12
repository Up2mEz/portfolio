'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { List, X } from '@phosphor-icons/react/dist/ssr';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Monogram } from '@/components/brand/monogram';
import { otherLocale, type Locale } from '@/lib/i18n';
import { person, ui } from '@/content/site';
import { cn } from '@/lib/utils';

const links = [
  { id: 'work', label: ui.nav.work },
  { id: 'about', label: ui.nav.about },
  { id: 'tools', label: ui.nav.tools },
  { id: 'contact', label: ui.nav.contact },
] as const;

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>('');
  useEffect(() => {
    if (!enabled) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : '';
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const home = `/${locale}`;
  const onHome = pathname === home;
  const active = useActiveSection(onHome);
  const other = otherLocale(locale);
  const switchHref = pathname.replace(/^\/(en|th)/, `/${other}`);
  const switchLabel = other === 'th' ? 'ไทย' : 'EN';

  return (
    <header className="sticky top-3 z-30 mx-3 mb-3 mt-3 md:mx-6">
      <div className="relative mx-auto flex h-14 max-w-[1056px] items-center justify-between rounded-ui border border-rule/70 bg-surface/75 pl-2.5 pr-2 shadow-card backdrop-blur-md md:pl-3 md:pr-2.5">
        <Link href={home} className="group flex min-h-11 items-center gap-2.5 font-semibold tracking-tight">
          <Monogram />
          <span className="hidden sm:inline">{person.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const current = active === l.id;
            return (
              <Link
                key={l.id}
                href={`${home}#${l.id}`}
                aria-current={current ? 'true' : undefined}
                className={cn(
                  'flex min-h-9 items-center rounded-ui px-3.5 text-[0.95rem] transition-colors duration-200',
                  current ? 'bg-accent-soft font-medium text-accent' : 'text-muted hover:bg-ink/5 hover:text-ink',
                )}
              >
                {l.label[locale]}
              </Link>
            );
          })}
          <span aria-hidden="true" className="mx-2 h-5 w-px bg-rule" />
          <Link href={switchHref} hrefLang={other} lang={other} className="flex min-h-9 items-center rounded-ui border border-rule px-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
            {switchLabel}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href={switchHref} hrefLang={other} lang={other} className="flex min-h-11 items-center rounded-ui border border-rule px-3 text-sm font-medium">{switchLabel}</Link>
          <Sheet>
            <SheetTrigger className="flex size-11 items-center justify-center rounded-ui border border-rule" aria-label={ui.menu[locale]}>
              <List size={22} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent>
              <div className="flex items-center justify-between">
                <SheetTitle className="font-semibold">{ui.menu[locale]}</SheetTitle>
                <SheetClose className="flex size-11 items-center justify-center rounded-ui" aria-label={ui.close[locale]}>
                  <X size={22} aria-hidden="true" />
                </SheetClose>
              </div>
              <SheetDescription className="sr-only">{ui.menu[locale]}</SheetDescription>
              <ul>
                {links.map((l) => (
                  <li key={l.id} className="border-t border-rule first:border-t-0">
                    <SheetClose asChild>
                      <Link href={`${home}#${l.id}`} className="block py-4 text-lg">{l.label[locale]}</Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </SheetContent>
          </Sheet>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-ui">
          <div className="scroll-progress" />
        </div>
      </div>
    </header>
  );
}
