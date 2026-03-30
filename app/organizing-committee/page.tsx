'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { CommitteeTable } from '@/components/CommitteeTable'
import { useTranslation } from '@/hooks/useTranslation'
import { organizingCommittee } from '@/lib/data'

export default function OrganizingCommitteePage() {
  const { t } = useTranslation()

  return (
    <PageLayout title={t.committee.organizing} subtitle={t.committee.organizingSubtitle}>
      <SectionContainer>
        <CommitteeTable members={organizingCommittee} description={t.committee.organizingDesc} />
      </SectionContainer>

      <SectionContainer className="bg-secondary/5 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="text-2xl font-playfair font-bold text-primary">
            {t.committee.alsoBrowse}
          </h3>
          <p className="text-muted-foreground mb-6">
            {t.committee.scientificInfo}
          </p>
          <a
            href="/scientific-committee"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
          >
            {t.committee.viewScientific}
          </a>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
