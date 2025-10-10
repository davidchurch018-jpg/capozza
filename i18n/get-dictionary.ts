import 'server-only'
import type { Locale } from './config'

// Directly import JSON files
import it from './locales/it.json'
import en from './locales/en.json'

const dictionaries = {
  it,
  en,
}

export const getDictionary = async (locale: Locale) => {
  const dict = dictionaries[locale as keyof typeof dictionaries]
  if (!dict) {
    console.error(`Dictionary not found for locale: ${locale}, falling back to 'it'`)
    return dictionaries.it
  }
  return dict
}

export type Dictionary = typeof it
