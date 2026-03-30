import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCountdown } from '@/hooks/useCountdown'

describe('useCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('calculates time left correctly', () => {
    // Set "now" to 1 day, 2 hours, 3 minutes, 4 seconds before the target
    const target = new Date('2026-05-05T00:00:00.000Z')
    const now = new Date(target.getTime() - (1 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000 + 3 * 60 * 1000 + 4 * 1000))
    vi.setSystemTime(now)

    const { result } = renderHook(() => useCountdown('2026-05-05'))

    expect(result.current.days).toBe(1)
    expect(result.current.hours).toBe(2)
    expect(result.current.minutes).toBe(3)
    expect(result.current.seconds).toBe(4)
  })

  it('returns zeros when target date has passed', () => {
    vi.setSystemTime(new Date('2027-01-01'))

    const { result } = renderHook(() => useCountdown('2026-05-05'))

    expect(result.current.days).toBe(0)
    expect(result.current.hours).toBe(0)
    expect(result.current.minutes).toBe(0)
    expect(result.current.seconds).toBe(0)
  })

  it('updates every second', () => {
    const target = new Date('2026-05-05T00:00:00.000Z')
    const now = new Date(target.getTime() - 10000) // 10 seconds before
    vi.setSystemTime(now)

    const { result } = renderHook(() => useCountdown('2026-05-05'))

    const initialSeconds = result.current.seconds

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.seconds).toBe(initialSeconds - 1)
  })
})
