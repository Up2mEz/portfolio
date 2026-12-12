export const locales = ['en', 'th'] as const;
export type Locale = (typeof locales)[number];
export type L = Record<Locale, string>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const otherLocale = (l: Locale): Locale => (l === 'en' ? 'th' : 'en');
