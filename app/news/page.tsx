'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { newsArticles } from '@/lib/data'
import { Calendar } from 'lucide-react'

export default function NewsPage() {
  const { t, localize, formatDate } = useTranslation()

  return (
    <PageLayout title={t.news.title} subtitle={t.news.subtitle}>
      <SectionContainer>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-playfair font-bold text-primary mb-4">
              {t.news.recentTitle}
            </h2>
            <p className="text-muted-foreground">
              {t.news.recentSubtitle}
            </p>
          </div>

          <div className="space-y-6">
            {newsArticles.map((article) => (
              <article
                key={article.id}
                className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-2 text-sm text-accent font-semibold">
                    <Calendar className="w-4 h-4" />
                    {formatDate(article.date)}
                  </div>

                  <h3 className="text-2xl font-playfair font-bold text-primary hover:text-accent transition-colors cursor-pointer">
                    {localize(article, 'title')}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {localize(article, 'excerpt')}
                  </p>

                  <button className="inline-block text-accent font-semibold hover:text-accent/80 transition-colors">
                    {t.common.readMore} &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>

        </div>
      </SectionContainer>
    </PageLayout>
  )
}
