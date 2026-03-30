'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SectionContainer } from '@/components/SectionContainer'
import { CountdownTimer } from '@/components/CountdownTimer'
import { Button } from '@/components/ui/button'
import { useTranslation } from '@/hooks/useTranslation'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  Globe,
  Users,
  Calendar,
  BookOpen,
  Award,
  Compass,
  Palette,
  Sparkles,
} from 'lucide-react'

export default function Home() {
  const { t } = useTranslation()
  const [heroVisible, setHeroVisible] = useState(false)

  const countdown = useScrollReveal()
  const subjectsHeading = useScrollReveal()
  const subjectsGrid = useScrollReveal({ threshold: 0.1 })
  const aboutSection = useScrollReveal()
  const aboutButton = useScrollReveal()

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const subjects = [
    { icon: BookOpen, label: t.home.subjects.history },
    { icon: Compass, label: t.home.subjects.geography },
    { icon: Sparkles, label: t.home.subjects.literature },
    { icon: Palette, label: t.home.subjects.art },
    { icon: Award, label: t.home.subjects.civilization },
  ]

  return (
    <main>
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary via-primary to-primary/95 text-primary-foreground py-8 sm:py-10 lg:py-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center gap-6">
            <div
              className={`hero-enter ${heroVisible ? 'visible' : ''}`}
            >
              <Image
                src="/logo-main.png"
                alt="Great Eastern Renaissance International Olympiad"
                width={280}
                height={280}
                className="h-24 sm:h-32 lg:h-36 w-auto brightness-0 invert mx-auto"
                priority
              />
            </div>
            <div
              className={`space-y-3 hero-enter ${heroVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '150ms' }}
            >
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold text-balance">
                {t.home.title}
              </h1>
              <p className="text-base sm:text-lg text-primary-foreground/90 max-w-3xl mx-auto">
                {t.home.subtitle}
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 hero-enter ${heroVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '300ms' }}
            >
              <Link href="/register">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]">
                  {t.home.cta.register}
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/20 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]">
                  {t.home.cta.learnMore}
                </Button>
              </Link>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 w-full stagger-children ${heroVisible ? 'visible' : ''}`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="bg-primary-foreground/10 rounded-lg p-3 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-colors duration-300">
                <Globe className="w-6 h-6 text-accent mb-1.5 mx-auto" />
                <p className="font-semibold text-sm">{t.home.statCountries}</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-3 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-colors duration-300">
                <Users className="w-6 h-6 text-accent mb-1.5 mx-auto" />
                <p className="font-semibold text-sm">{t.home.statAges}</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-3 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-colors duration-300">
                <Calendar className="w-6 h-6 text-accent mb-1.5 mx-auto" />
                <p className="font-semibold text-sm">{t.home.statDates}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <SectionContainer className="bg-secondary/5">
        <div
          ref={countdown.ref}
          className={`space-y-8 reveal ${countdown.isVisible ? 'visible' : ''}`}
        >
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4 text-primary">
              {t.home.countdownTitle}
            </h2>
          </div>
          <CountdownTimer />
        </div>
      </SectionContainer>

      {/* Subjects */}
      <SectionContainer>
        <div className="space-y-12">
          <div
            ref={subjectsHeading.ref}
            className={`text-center reveal ${subjectsHeading.isVisible ? 'visible' : ''}`}
          >
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4 text-primary">
              {t.home.subjectsTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.home.subjectsSubtitle}
            </p>
          </div>
          <div
            ref={subjectsGrid.ref}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 stagger-children ${subjectsGrid.isVisible ? 'visible' : ''}`}
          >
            {subjects.map((subject) => {
              const Icon = subject.icon
              return (
                <div
                  key={subject.label}
                  className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg hover:border-accent hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="font-playfair font-semibold text-lg text-primary">
                    {subject.label}
                  </h3>
                </div>
              )
            })}
          </div>
        </div>
      </SectionContainer>

      {/* About Preview */}
      <SectionContainer className="bg-secondary/5">
        <div
          ref={aboutSection.ref}
          className={`max-w-4xl mx-auto space-y-8 reveal ${aboutSection.isVisible ? 'visible' : ''}`}
        >
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold mb-4 text-primary">
              {t.home.aboutPreviewTitle}
            </h2>
          </div>
          <p className="text-lg text-muted-foreground text-center leading-relaxed">
            {t.home.aboutPreview}
          </p>
          <div className="flex justify-center">
            <Link href="/about">
              <Button variant="default" className="bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]">
                {t.home.cta.readMore}
              </Button>
            </Link>
          </div>
        </div>
      </SectionContainer>

      <Footer />
    </main>
  )
}
