'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { CommitteeTable } from '@/components/CommitteeTable'
import { useTranslation } from '@/hooks/useTranslation'
import { supervisoryCommittee } from '@/lib/data'

export default function SupervisoryCommitteePage() {
  const { t } = useTranslation()

  return (
    <PageLayout title={t.committee.supervisory} subtitle={t.committee.supervisorySubtitle}>
      <SectionContainer>
        <CommitteeTable members={supervisoryCommittee} description={t.committee.supervisoryDesc} />
      </SectionContainer>

      <SectionContainer className="bg-secondary/5 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="text-2xl font-playfair font-bold text-primary">
            {t.committee.alsoBrowse}
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/organizing-committee"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              {t.committee.viewOrganizing}
            </a>
            <a
              href="/scientific-committee"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors font-semibold"
            >
              {t.committee.viewScientific}
            </a>
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
