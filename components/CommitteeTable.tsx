'use client'

import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'
import type { CommitteeMember } from '@/types'
import { User } from 'lucide-react'

interface CommitteeTableProps {
  members: CommitteeMember[]
  description: string
}

export function CommitteeTable({ members, description }: CommitteeTableProps) {
  const { t, localize } = useTranslation()

  const chairman = members.filter(m =>
    m.position === 'Chairman' || m.position === 'Co-Chair'
  )
  const rest = members.filter(m =>
    m.position !== 'Chairman' && m.position !== 'Co-Chair'
  )

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-playfair font-bold text-primary mb-4">
          {t.committee.membersTitle}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      {/* Leadership */}
      {chairman.length > 0 && (
        <div className="flex flex-wrap justify-center gap-8">
          {chairman.map((member, i) => (
            <MemberCard key={i} member={member} featured />
          ))}
        </div>
      )}

      {/* Members grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {rest.map((member, i) => (
          <MemberCard key={i} member={member} />
        ))}
      </div>
    </div>
  )
}

function MemberCard({ member, featured }: { member: CommitteeMember; featured?: boolean }) {
  const { localize } = useTranslation()

  return (
    <div
      className={`group flex flex-col items-center text-center ${
        featured
          ? 'w-full max-w-[260px]'
          : ''
      }`}
    >
      {/* Photo container — fixed aspect ratio for uniformity */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-muted border-2 transition-all duration-300 group-hover:shadow-xl group-hover:border-accent ${
          featured
            ? 'w-48 h-48 sm:w-56 sm:h-56 border-accent/40'
            : 'w-36 h-36 sm:w-40 sm:h-40 border-border'
        }`}
      >
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes={featured ? '224px' : '160px'}
            className="object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary/5">
            <User className={`text-muted-foreground/40 ${featured ? 'w-16 h-16' : 'w-10 h-10'}`} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className={`mt-4 space-y-1 ${featured ? 'max-w-[260px]' : ''}`}>
        <h3 className={`font-playfair font-bold text-primary ${featured ? 'text-lg' : 'text-base'}`}>
          {member.name}
        </h3>
        <p className={`font-semibold ${featured ? 'text-accent text-sm' : 'text-accent text-xs'}`}>
          {localize(member, 'position')}
        </p>
        <p className={`text-muted-foreground leading-snug ${featured ? 'text-sm' : 'text-xs'}`}>
          {localize(member, 'organization')}
        </p>
      </div>
    </div>
  )
}
