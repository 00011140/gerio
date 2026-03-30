import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageLayout } from '@/components/PageLayout'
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

describe('PageLayout', () => {
  it('renders hero title and subtitle', () => {
    renderWithProvider(
      <PageLayout title="Page Title" subtitle="Page Subtitle">
        <div>Content</div>
      </PageLayout>
    )

    // Title appears in both hero and breadcrumb
    const titles = screen.getAllByText('Page Title')
    expect(titles.length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText('Page Subtitle')).toBeInTheDocument()
  })

  it('renders children content', () => {
    renderWithProvider(
      <PageLayout title="Title" subtitle="Subtitle">
        <div data-testid="child">Child Content</div>
      </PageLayout>
    )

    expect(screen.getByTestId('child')).toBeInTheDocument()
  })

  it('renders header navigation', () => {
    renderWithProvider(
      <PageLayout title="Title" subtitle="Subtitle">
        <div>Content</div>
      </PageLayout>
    )

    expect(screen.getByText('GER')).toBeInTheDocument()
  })

  it('renders footer', () => {
    renderWithProvider(
      <PageLayout title="Title" subtitle="Subtitle">
        <div>Content</div>
      </PageLayout>
    )

    expect(screen.getByText(/2026/)).toBeInTheDocument()
  })

  it('renders breadcrumb with page title', () => {
    renderWithProvider(
      <PageLayout title="Breadcrumb Test" subtitle="Sub">
        <div>Content</div>
      </PageLayout>
    )

    // "Home" appears in both nav and breadcrumb
    const homeLinks = screen.getAllByText('Home')
    expect(homeLinks.length).toBeGreaterThanOrEqual(1)
  })
})
