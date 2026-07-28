import type { Language, NavLink } from '@/types'

export const EVENT_DATE = '2026-05-05'

export const SUPPORTED_LANGUAGES: Language[] = ['en', 'uz', 'ru']

export const DEFAULT_LANGUAGE: Language = 'en'

export const LOCALE_MAP: Record<Language, string> = {
  en: 'en-US',
  uz: 'uz-UZ',
  ru: 'ru-RU',
}

export const NAV_LINKS: NavLink[] = [
  { href: '/', labelKey: 'home' },
  { href: '/about', labelKey: 'about' },
  // { href: '/competition-stages', labelKey: 'competition' },
  { href: '/program', labelKey: 'program' },
  { href: '/regulations', labelKey: 'regulations' },
  // { href: '/news', labelKey: 'news' },
  { href: '/contact', labelKey: 'contact' },
  // { href: '/register', labelKey: 'register' },
]

export const ORGANIZATION_LINKS: NavLink[] = [
  { href: '/organizing-committee', labelKey: 'organizingCommittee' },
  { href: '/scientific-committee', labelKey: 'scientificCommittee' },
  { href: '/supervisory-committee', labelKey: 'supervisoryCommittee' },
]
