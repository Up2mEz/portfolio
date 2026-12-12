import type { L, Locale } from '@/lib/i18n';

export function CaseList({ items, locale }: { items: L[]; locale: Locale }) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((i) => (
        <li key={i.en} className="border-l-2 border-accent pl-4">{i[locale]}</li>
      ))}
    </ul>
  );
}
