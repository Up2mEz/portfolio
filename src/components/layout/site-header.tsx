'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { List, X } from '@phosphor-icons/react/dist/ssr';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { containerClass } from '@/components/layout/section';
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
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className={cn(containerClass, 'flex h-16 items-center justify-between')}>
        <Link href={home} className="flex min-h-11 items-center font-semibold tracking-tight">{person.name}</Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.id}
              href={`${home}#${l.id}`}
              aria-current={active === l.id ? 'true' : undefined}
              className={cn('relative flex min-h-11 items-center px-3 text-[0.95rem] text-muted transition-colors hover:text-ink', active === l.id && 'text-ink after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent')}
            >
              {l.label[locale]}
            </Link>
          ))}
          <Link href={switchHref} hrefLang={other} lang={other} className="ml-2 flex min-h-11 items-center rounded-ui border border-rule px-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent">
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
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
