export const i18n = {
  defaultLocale: 'it',
  locales: ['it', 'en'],
} as const

export type Locale = (typeof i18n)['locales'][number]

export const localeNames: Record<Locale, string> = {
  it: 'Italiano',
  en: 'English',
}

export const localeFlags: Record<Locale, string> = {
  it: '🇮🇹',
  en: '🇬🇧',
}
