'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { Clock, Target } from 'lucide-react'

export default function CompetitionPage() {
  const { t } = useTranslation()

  return (
    <PageLayout title={t.competition.title} subtitle={t.competition.subtitle}>
      <SectionContainer>
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Stage 1 */}
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-lg overflow-hidden">
            <div className="bg-primary/20 px-8 py-6 border-b border-primary/20">
              <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-primary">
                {t.competition.stage1Title}
              </h2>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex gap-4">
                <Clock className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-1">{t.competition.timing}</p>
                  <p className="text-muted-foreground">{t.competition.stage1Duration}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Target className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-1">{t.competition.objective}</p>
                  <p className="text-muted-foreground">{t.competition.stage1Description}</p>
                </div>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                <p className="font-semibold text-primary mb-3">{t.competition.whatToPrepare}</p>
                <ul className="space-y-2 text-muted-foreground">
                  {t.competition.prepareItems.map((item: string, i: number) => (
                    <li key={i}>&#8226; {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20 rounded-lg overflow-hidden">
            <div className="bg-accent/20 px-8 py-6 border-b border-accent/20">
              <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-primary">
                {t.competition.stage2Title}
              </h2>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex gap-4">
                <Clock className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-1">{t.competition.timing}</p>
                  <p className="text-muted-foreground">{t.competition.stage2Duration}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Target className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-primary mb-1">{t.competition.objective}</p>
                  <p className="text-muted-foreground">{t.competition.stage2Description}</p>
                </div>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                <p className="font-semibold text-primary mb-3">{t.competition.monumentAnalysis}</p>
                <ul className="space-y-2 text-muted-foreground">
                  {t.competition.monumentAnalysisItems.map((item: string, i: number) => (
                    <li key={i}>&#8226; {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mt-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">{t.competition.criteria}: </span>
                  {t.competition.stage2Criteria}
                </p>
              </div>
            </div>
          </div>

          {/* Evaluation Criteria */}
          <div className="space-y-6">
            <h3 className="text-2xl font-playfair font-bold text-primary">
              {t.competition.criteria}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: t.competition.stage1Criteria.content, weight: t.competition.stage1Criteria.contentWeight },
                { title: t.competition.stage1Criteria.scientific, weight: t.competition.stage1Criteria.scientificWeight },
                { title: t.competition.stage1Criteria.creativity, weight: t.competition.stage1Criteria.creativityWeight },
              ].map((criteria) => (
                <div
                  key={criteria.title}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-playfair font-bold text-primary">
                      {criteria.title}
                    </h4>
                    <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                      {criteria.weight}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div className="space-y-6">
            <h3 className="text-2xl font-playfair font-bold text-primary">
              {t.competition.awardsTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { medal: t.competition.medalGold, color: 'from-yellow-400 to-yellow-600', description: t.competition.medalGoldDesc },
                { medal: t.competition.medalSilver, color: 'from-gray-300 to-gray-500', description: t.competition.medalSilverDesc },
                { medal: t.competition.medalBronze, color: 'from-orange-400 to-orange-600', description: t.competition.medalBronzeDesc },
              ].map((award) => (
                <div
                  key={award.medal}
                  className="bg-gradient-to-br from-card to-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow"
                >
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${award.color}`} />
                  <h4 className="font-playfair font-bold text-primary text-lg mb-2">
                    {award.medal}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {award.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-8">
              <p className="font-semibold text-primary mb-2">
                {t.competition.special}
              </p>
              <p className="text-muted-foreground">
                {t.competition.specialDesc}
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
