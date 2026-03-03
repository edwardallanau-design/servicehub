import Link from 'next/link'
import { Github, Linkedin, Twitter } from 'lucide-react'

interface NavLink {
  label: string
  href: string
}

interface FooterProps {
  companyName?: string
  tagline?: string
  navLinks: NavLink[]
  email?: string
  phone?: string
  socialLinks?: {
    linkedin?: string
    github?: string
    twitter?: string
  }
}

export function Footer({
  companyName = 'bitsandbytes.',
  tagline = 'We build websites that work for your business.',
  navLinks,
  email,
  phone,
  socialLinks,
}: FooterProps) {
  const year = new Date().getFullYear()
  const cleanName = companyName.replace('.', '')

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4 font-bold text-lg text-[var(--color-foreground)]" style={{ fontFamily: 'var(--font-display)' }}>
              {cleanName}<span className="text-gradient">.</span>
            </Link>
            <p className="text-sm text-[var(--color-muted)] leading-relaxed max-w-xs">{tagline}</p>

            {/* Social links */}
            {socialLinks && (
              <div className="flex gap-3 mt-5">
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2 rounded-[var(--radius)] border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-border-accent)] transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2 rounded-[var(--radius)] border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-border-accent)] transition-colors"
                  >
                    <Github size={16} />
                  </a>
                )}
                {socialLinks.twitter && (
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter / X"
                    className="p-2 rounded-[var(--radius)] border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-border-accent)] transition-colors"
                  >
                    <Twitter size={16} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-subtle)] mb-4">Navigation</p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-subtle)] mb-4">Get in Touch</p>
            <ul className="space-y-2.5">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone}`} className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors">
                    {phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--color-subtle)]">
            © {year} {cleanName}. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-subtle)]">
            Designed &amp; built by{' '}
            <span className="text-[var(--color-primary)]">{cleanName}.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
