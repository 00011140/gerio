import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageHero } from '@/components/PageHero'

describe('PageHero', () => {
  it('renders title and subtitle', () => {
    render(<PageHero title="Test Title" subtitle="Test Subtitle" />)

    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument()
  })

  it('renders title in an h1 element', () => {
    render(<PageHero title="Hero Title" subtitle="Hero Subtitle" />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Hero Title')
  })
})
