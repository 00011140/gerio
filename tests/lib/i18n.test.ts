import { describe, it, expect } from 'vitest'
import { getLocalizedField, getLocale, formatLocalizedDate } from '@/lib/i18n'

describe('getLocalizedField', () => {
  const item = {
    title: 'English Title',
    titleUz: 'Uzbek Title',
    titleRu: 'Russian Title',
    name: 'Test Name',
  }

  it('returns English field when language is en', () => {
    expect(getLocalizedField(item, 'title', 'en')).toBe('English Title')
  })

  it('returns Uzbek field when language is uz', () => {
    expect(getLocalizedField(item, 'title', 'uz')).toBe('Uzbek Title')
  })

  it('returns Russian field when language is ru', () => {
    expect(getLocalizedField(item, 'title', 'ru')).toBe('Russian Title')
  })

  it('falls back to English when localized field is missing', () => {
    expect(getLocalizedField(item, 'name', 'uz')).toBe('Test Name')
    expect(getLocalizedField(item, 'name', 'ru')).toBe('Test Name')
  })

  it('returns empty string when field does not exist', () => {
    expect(getLocalizedField(item, 'nonexistent', 'en')).toBe('')
  })
})

describe('getLocale', () => {
  it('returns en-US for en', () => {
    expect(getLocale('en')).toBe('en-US')
  })

  it('returns uz-UZ for uz', () => {
    expect(getLocale('uz')).toBe('uz-UZ')
  })

  it('returns ru-RU for ru', () => {
    expect(getLocale('ru')).toBe('ru-RU')
  })
})

describe('formatLocalizedDate', () => {
  it('formats date with default options', () => {
    const result = formatLocalizedDate('2026-05-05', 'en')
    expect(result).toContain('2026')
    expect(result).toContain('May')
  })

  it('formats date for Russian locale', () => {
    const result = formatLocalizedDate('2026-05-05', 'ru')
    expect(result).toContain('2026')
  })

  it('accepts Date object', () => {
    const result = formatLocalizedDate(new Date('2026-05-05'), 'en')
    expect(result).toContain('2026')
  })

  it('accepts custom options', () => {
    const result = formatLocalizedDate('2026-05-05', 'en', {
      year: 'numeric',
      month: 'short',
    })
    expect(result).toContain('2026')
  })
})
