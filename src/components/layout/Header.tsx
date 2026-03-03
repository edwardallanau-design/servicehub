'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavLink {
  label: string
  href: string
}

interface HeaderProps {
  navLinks: NavLink[]
  companyName?: string
}

export function Header({ navLinks, companyName = 'bitsandbytes.' }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-(--color-border) bg-(--color-background)/80 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-(--color-foreground) hover:text-(--color-primary) transition-colors"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span>{companyName.replace('.', '')}</span>
          <span className="text-gradient">.</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-(--color-foreground)',
                pathname === link.href
                  ? 'text-(--color-foreground)'
                  : 'text-(--color-muted)',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Button asChild size="sm">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-(--color-muted) hover:text-(--color-foreground) transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-(--color-border) bg-(--color-surface)">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'rounded-(--radius) px-3 py-2.5 text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'bg-(--color-surface-raised) text-(--color-foreground)'
                    : 'text-(--color-muted) hover:bg-(--color-surface-raised) hover:text-(--color-foreground)',
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Button asChild className="w-full" size="sm">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  Get in Touch
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
