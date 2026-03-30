'use client'

import { useCountdown } from '@/hooks/useCountdown'
import { useTranslation } from '@/hooks/useTranslation'
import { EVENT_DATE } from '@/types/constants'

export function CountdownTimer() {
  const timeLeft = useCountdown(EVENT_DATE)
  const { t } = useTranslation()

  const items = [
    { label: t.countdown.days, value: timeLeft.days },
    { label: t.countdown.hours, value: timeLeft.hours },
    { label: t.countdown.minutes, value: timeLeft.minutes },
    { label: t.countdown.seconds, value: timeLeft.seconds },
  ]

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-accent/20 rounded-lg p-4 text-center border border-accent/30 hover:bg-accent/25 transition-colors duration-300"
        >
          <div className="text-3xl sm:text-4xl font-bold text-accent font-playfair countdown-num">
            {String(item.value).padStart(2, '0')}
          </div>
          <div className="text-sm text-muted-foreground mt-2">{item.label}</div>
        </div>
      ))}
    </div>
  )
}
