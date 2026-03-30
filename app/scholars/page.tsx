'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'

export default function ScholarsPage() {
  const { t } = useTranslation()

  return (
    <PageLayout title={t.scholars.title} subtitle={t.scholars.subtitle}>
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
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-playfair font-bold text-primary mb-4">
                {t.scholars.comingSoonTitle}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t.scholars.comingSoon}
              </p>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              {t.scholars.panelDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t.scholars.featureExcellence, description: t.scholars.featureExcellenceDesc },
              { title: t.scholars.featureAuthority, description: t.scholars.featureAuthorityDesc },
              { title: t.scholars.featureJudgment, description: t.scholars.featureJudgmentDesc },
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
