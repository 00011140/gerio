'use client'

import { PageLayout } from '@/components/PageLayout'
import { SectionContainer } from '@/components/SectionContainer'
import { useTranslation } from '@/hooks/useTranslation'
import { contactOrganizations } from '@/lib/data'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  const { t, localize } = useTranslation()

  return (
    <PageLayout title={t.contact.title} subtitle={t.contact.subtitle}>
      <SectionContainer>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-playfair font-bold text-primary mb-6 text-center">
            {t.contact.organizations}
          </h2>

          <div className="space-y-5">
            {contactOrganizations.map((org, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="font-playfair font-bold text-primary text-lg mb-4">
                  {localize(org, 'name')}
                </h3>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t.contact.address}
                      </p>
                      <p className="text-sm text-primary">{org.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t.contact.phone}
                      </p>
                      <a href={`tel:${org.phone}`} className="text-sm text-accent hover:text-accent/80">
                        {org.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {t.contact.email}
                      </p>
                      <a href={`mailto:${org.email}`} className="text-sm text-accent hover:text-accent/80">
                        {org.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </PageLayout>
  )
}
