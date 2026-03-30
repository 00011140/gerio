'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'

export default function MonumentsPage() {
  const { t } = useTranslation()

  return (
    <PageLayout title={t.monuments.title} subtitle={t.monuments.subtitle}>
      <SectionContainer>
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-12">
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
                <svg
                  className="w-8 h-8 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4 0h1m-1-4h1"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-playfair font-bold text-primary mb-4">
                {t.monuments.comingSoonTitle}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t.monuments.comingSoon}
              </p>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              {t.monuments.collectionDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t.monuments.featureSites, description: t.monuments.featureSitesDesc },
              { title: t.monuments.featureContext, description: t.monuments.featureContextDesc },
              { title: t.monuments.featureEducation, description: t.monuments.featureEducationDesc },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-playfair font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
