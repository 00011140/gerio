'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { translations } from '@/lib/translations'
import { getLocalizedField, formatLocalizedDate } from '@/lib/i18n'
import type { Language } from '@/types'

export function useTranslation() {
  const { language, setLanguage } = useLanguage()
  const t = translations[language]

  function localize(item: object, field: string): string {
    return getLocalizedField(item, field, language)
  }

  function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
    return formatLocalizedDate(date, language, options)
  }

  return { t, language, setLanguage, localize, formatDate }
}
