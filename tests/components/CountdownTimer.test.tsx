import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CountdownTimer } from '@/components/CountdownTimer'
import { LanguageProvider } from '@/contexts/LanguageContext'
import React from 'react'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn().mockReturnValue(null),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
  length: 0,
  key: vi.fn(),
}
Object.defineProperty(window, 'localStorage', { value: localStorageMock })

function renderWithProvider(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-02-15'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders translated labels in English', () => {
    localStorageMock.getItem.mockReturnValue(null)

    renderWithProvider(<CountdownTimer />)

    expect(screen.getByText('Days')).toBeInTheDocument()
    expect(screen.getByText('Hours')).toBeInTheDocument()
    expect(screen.getByText('Minutes')).toBeInTheDocument()
    expect(screen.getByText('Seconds')).toBeInTheDocument()
  })

  it('renders countdown values', () => {
    localStorageMock.getItem.mockReturnValue(null)

    renderWithProvider(<CountdownTimer />)

    // Should render 4 value boxes - the days should be > 0 since target is May 5 2026
    const valueElements = screen.getAllByText(/^\d{2}$/)
    expect(valueElements.length).toBe(4)
  })
})
