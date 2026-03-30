'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'
import { Breadcrumb } from '@/components/Breadcrumb'

interface PageLayoutProps {
  title: string
  subtitle: string
  breadcrumbLabel?: string
  children: React.ReactNode
}

export function PageLayout({ title, subtitle, breadcrumbLabel, children }: PageLayoutProps) {
  return (
    <main>
      <Header />
      <PageHero title={title} subtitle={subtitle} />
      <SectionContainer>
        <Breadcrumb items={[{ label: breadcrumbLabel ?? title }]} />
      </SectionContainer>
      {children}
      <Footer />
    </main>
  )
}
