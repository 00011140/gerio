import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CommitteeTable } from '@/components/CommitteeTable'
import { LanguageProvider } from '@/contexts/LanguageContext'
import type { CommitteeMember } from '@/types'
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

const mockMembers: CommitteeMember[] = [
  {
    name: 'John Doe',
    position: 'Chairman',
    positionUz: 'Rais',
    positionRu: 'Председатель',
    organization: 'Test Org',
    organizationUz: 'Test Tashkilot',
    organizationRu: 'Тест Орг',
  },
  {
    name: 'Jane Smith',
    position: 'Member',
    positionUz: "A'zo",
    positionRu: 'Член',
    organization: 'Another Org',
    organizationUz: 'Boshqa Tashkilot',
    organizationRu: 'Другая Орг',
  },
]

function renderWithProvider(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

describe('CommitteeTable', () => {
  it('renders all member names', () => {
    renderWithProvider(
      <CommitteeTable members={mockMembers} description="Test description" />
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
  })

  it('renders localized positions (EN by default)', () => {
    localStorageMock.getItem.mockReturnValue(null)

    renderWithProvider(
      <CommitteeTable members={mockMembers} description="Test description" />
    )

    expect(screen.getByText('Chairman')).toBeInTheDocument()
    expect(screen.getByText('Member')).toBeInTheDocument()
  })

  it('renders table headers', () => {
    renderWithProvider(
      <CommitteeTable members={mockMembers} description="Test description" />
    )

    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Position')).toBeInTheDocument()
    expect(screen.getByText('Organization')).toBeInTheDocument()
  })

  it('renders description', () => {
    renderWithProvider(
      <CommitteeTable members={mockMembers} description="A test description" />
    )

    // Description appears twice (in header and in footer box)
    const descriptions = screen.getAllByText('A test description')
    expect(descriptions.length).toBeGreaterThanOrEqual(1)
  })
})
