import { describe, it, expect, vi } from 'vitest'
import { renderHook } from '@testing-library/react'
import { useTranslation } from '@/hooks/useTranslation'
import { LanguageProvider } from '@/contexts/LanguageContext'
import React from 'react'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn(),
}
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

function wrapper({ children }: { children: React.ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>
}

describe('useTranslation', () => {
  it('returns translation object for default language (en)', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useTranslation(), { wrapper })

    expect(result.current.language).toBe('en')
    expect(result.current.t.nav.home).toBe('Home')
    expect(result.current.t.home.title).toContain('Great Eastern Renaissance')
  })

  it('returns localize function that resolves fields', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useTranslation(), { wrapper })

    const item = { name: 'English', nameUz: 'Uzbek', nameRu: 'Russian' }
    expect(result.current.localize(item, 'name')).toBe('English')
  })

  it('returns formatDate function', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useTranslation(), { wrapper })

    const formatted = result.current.formatDate('2026-05-05')
    expect(formatted).toContain('2026')
  })

  it('returns setLanguage function', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const { result } = renderHook(() => useTranslation(), { wrapper })

    expect(typeof result.current.setLanguage).toBe('function')
  })
})
