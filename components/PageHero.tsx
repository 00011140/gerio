'use client'

import { useEffect, useState } from 'react'

interface PageHeroProps {
  title: string
  subtitle: string
}

export function PageHero({ title, subtitle }: PageHeroProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="bg-gradient-to-b from-primary via-primary to-primary/95 text-primary-foreground py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`space-y-4 mb-8 hero-enter ${visible ? 'visible' : ''}`}
        >
          <h1 className="text-4xl sm:text-5xl font-playfair font-bold">
            {title}
          </h1>
          <p
            className={`text-lg text-primary-foreground/90 hero-enter ${visible ? 'visible' : ''}`}
            style={{ transitionDelay: '120ms' }}
          >
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}
