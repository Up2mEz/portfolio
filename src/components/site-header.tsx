'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { List, X } from '@phosphor-icons/react/dist/ssr';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { otherLocale, type Locale } from '@/lib/i18n';
import { person, ui } from '@/content/site';

const links = [
  { id: 'work', label: ui.nav.work },
  { id: 'about', label: ui.nav.about },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
] as const;

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const other = otherLocale(locale);
  const switchHref = pathname.replace(/^\/(en|th)/, `/${other}`);
  const home = `/${locale}`;

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 md:px-8">
        <Link href={home} className="flex min-h-11 items-center font-semibold tracking-tight">{person.name}</Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.id} href={`${home}#${l.id}`} className="py-2 text-[0.95rem] text-muted transition-colors hover:text-ink">
              {l.label[locale]}
            </Link>
          ))}
          <Link href={switchHref} hrefLang={other} lang={other} className="rounded-ui border border-rule px-3 py-2 text-sm font-medium hover:border-accent hover:text-accent">
            {other === 'th' ? 'ไทย' : 'EN'}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href={switchHref} hrefLang={other} lang={other} className="flex min-h-11 items-center rounded-ui border border-rule px-3 text-sm font-medium">
            {other === 'th' ? 'ไทย' : 'EN'}
          </Link>
          <Sheet>
            <SheetTrigger className="flex size-11 items-center justify-center rounded-ui border border-rule" aria-label={ui.menu[locale]}>
              <List size={22} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent>
              <div className="flex items-center justify-between">
                <SheetTitle className="font-semibold">{ui.menu[locale]}</SheetTitle>
                <SheetClose className="flex size-11 items-center justify-center rounded-ui" aria-label="Close">
                  <X size={22} aria-hidden="true" />
                </SheetClose>
              </div>
              <SheetDescription className="sr-only">{ui.menu[locale]}</SheetDescription>
              <ul className="flex flex-col">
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
    </header>
  );
}
