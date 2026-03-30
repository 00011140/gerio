import type { Language } from '@/types'
import { LOCALE_MAP } from '@/types/constants'

/**
 * Returns the localized value of a field from a data item.
 * Convention: 'field' for EN, 'fieldUz' for UZ, 'fieldRu' for RU.
 * Falls back to the English (base) field if localized value is missing.
 */
export function getLocalizedField(
  item: object,
  field: string,
  language: Language
): string {
  const record = item as Record<string, unknown>
  if (language === 'en') {
    return (record[field] as string) ?? ''
  }

  const suffix = language === 'uz' ? 'Uz' : 'Ru'
  const localizedKey = field + suffix
  const localizedValue = record[localizedKey] as string | undefined

  return localizedValue ?? (record[field] as string) ?? ''
}

/**
 * Returns the locale string for a given language.
 */
export function getLocale(language: Language): string {
  return LOCALE_MAP[language]
}

/**
 * Formats a date string using Intl.DateTimeFormat for the given language.
 */
export function formatLocalizedDate(
  date: string | Date,
  language: Language,
  options?: Intl.DateTimeFormatOptions
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const locale = getLocale(language)
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }
  return new Intl.DateTimeFormat(locale, options ?? defaultOptions).format(dateObj)
}
