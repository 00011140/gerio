'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { useTranslation } from '@/hooks/useTranslation'
import { NAV_LINKS, ORGANIZATION_LINKS } from '@/types/constants'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Menu, X, ChevronDown } from 'lucide-react'

export function Header() {
  const { t, language, setLanguage } = useTranslation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [orgDropdownOpen, setOrgDropdownOpen] = useState(false)
  const [mobileOrgOpen, setMobileOrgOpen] = useState(false)
  const orgDropdownRef = useRef<HTMLDivElement>(null)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (orgDropdownRef.current && !orgDropdownRef.current.contains(event.target as Node)) {
        setOrgDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setOrgDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOrgDropdownOpen(false)
    }, 200)
  }

  const beforeOrgLinks = NAV_LINKS.slice(0, 2) // home, about
  const afterOrgLinks = NAV_LINKS.slice(2)     // competition, regulations, news, contact

  return (
    <header className={`sticky top-0 z-50 text-primary-foreground transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg' : 'bg-primary shadow-lg'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo-horizontal.png"
              alt="Great Eastern Renaissance International Olympiad"
              width={220}
              height={56}
              className="h-14 w-auto brightness-0 invert"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            {beforeOrgLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {t.nav[link.labelKey as keyof typeof t.nav]}
              </Link>
            ))}

            {/* Organization Dropdown */}
            <div
              ref={orgDropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className="flex items-center gap-1 text-sm font-medium hover:text-accent transition-colors"
                onClick={() => setOrgDropdownOpen(!orgDropdownOpen)}
              >
                {t.nav.organization}
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${orgDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <div
                className={`absolute top-full left-0 mt-1 w-56 bg-white text-primary rounded-md shadow-lg border border-border py-1 z-50 transition-all duration-200 origin-top ${
                  orgDropdownOpen
                    ? 'opacity-100 scale-y-100 pointer-events-auto'
                    : 'opacity-0 scale-y-95 pointer-events-none'
                }`}
              >
                {ORGANIZATION_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-accent transition-colors"
                    onClick={() => setOrgDropdownOpen(false)}
                  >
                    {t.nav[link.labelKey as keyof typeof t.nav]}
                  </Link>
                ))}
              </div>
            </div>

            {afterOrgLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {t.nav[link.labelKey as keyof typeof t.nav]}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary-foreground hover:bg-primary-foreground/20 flex items-center gap-2"
                >
                  <Image
                    src={`/flag-${language === 'en' ? 'gb' : language}.svg`}
                    alt=""
                    width={24}
                    height={16}
                    className="rounded-sm border border-white/20"
                  />
                  {language.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white text-primary">
                <DropdownMenuItem onClick={() => setLanguage('en')} className="flex items-center gap-2">
                  <Image src="/flag-gb.svg" alt="" width={24} height={16} className="rounded-sm" />
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('uz')} className="flex items-center gap-2">
                  <Image src="/flag-uz.svg" alt="" width={24} height={16} className="rounded-sm" />
                  {"O\u02BBzbekcha"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('ru')} className="flex items-center gap-2">
                  <Image src="/flag-ru.svg" alt="" width={24} height={16} className="rounded-sm" />
                  {'\u0420\u0443\u0441\u0441\u043A\u0438\u0439'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-primary-foreground/20 rounded transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {beforeOrgLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded hover:bg-primary-foreground/20 transition-colors text-sm"
              >
                {t.nav[link.labelKey as keyof typeof t.nav]}
              </Link>
            ))}

            {/* Mobile Organization Dropdown */}
            <button
              onClick={() => setMobileOrgOpen(!mobileOrgOpen)}
              className="flex items-center justify-between w-full px-4 py-2 rounded hover:bg-primary-foreground/20 transition-colors text-sm"
            >
              {t.nav.organization}
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${mobileOrgOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileOrgOpen && (
              <div className="pl-6 space-y-1">
                {ORGANIZATION_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => { setMobileMenuOpen(false); setMobileOrgOpen(false) }}
                    className="block px-4 py-2 rounded hover:bg-primary-foreground/20 transition-colors text-sm"
                  >
                    {t.nav[link.labelKey as keyof typeof t.nav]}
                  </Link>
                ))}
              </div>
            )}

            {afterOrgLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 rounded hover:bg-primary-foreground/20 transition-colors text-sm"
              >
                {t.nav[link.labelKey as keyof typeof t.nav]}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
