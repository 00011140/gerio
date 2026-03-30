'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useTranslation } from '@/hooks/useTranslation'
import type { NavLink } from '@/types'

const quickLinks: NavLink[] = [
  { href: '/about', labelKey: 'about' },
  // { href: '/competition-stages', labelKey: 'competition' },
  { href: '/organizing-committee', labelKey: 'organizingCommittee' },
  { href: '/scientific-committee', labelKey: 'scientificCommittee' },
  // { href: '/news', labelKey: 'news' },
]

const contactLinks: NavLink[] = [
  { href: '/contact', labelKey: 'contact' },
  // { href: '/regulations', labelKey: 'regulations' },

]

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Logo & About */}
          <div>
            <Image
              src="/logo-main.png"
              alt="Great Eastern Renaissance International Olympiad"
              width={180}
              height={180}
              className="h-32 w-auto brightness-0 invert mb-4"
            />
            <p className="text-sm text-primary-foreground/80">
              {t.footer.description}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-playfair font-semibold mb-4 text-accent">{t.footer.quickLinks}</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {t.nav[link.labelKey as keyof typeof t.nav]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Links */}
          <div>
            <h4 className="font-playfair font-semibold mb-4 text-accent">{t.footer.contact}</h4>
            <ul className="space-y-2 text-sm">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent hover:translate-x-1 transition-all duration-200 inline-block"
                  >
                    {t.nav[link.labelKey as keyof typeof t.nav]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/80">{t.footer.copyright}</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-accent transition-colors">
                {t.footer.followUs}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
