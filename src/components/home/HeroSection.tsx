import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroSectionProps {
  badgeText?: string
  heading: string
  headingHighlight: string
  subheading?: string
  primaryCta?: { text?: string; href?: string }
  secondaryCta?: { text?: string; href?: string }
}

export function HeroSection({
  badgeText,
  heading,
  headingHighlight,
  subheading,
  primaryCta,
  secondaryCta,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--color-background)]">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-50" aria-hidden="true" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, oklch(62% 0.22 265 / 10%), transparent 65%)',
        }}
      />

      <div className="container-site relative z-10 section-padding">
        <div className="max-w-4xl">
          {/* Badge */}
          {badgeText && (
            <div
              className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[var(--color-border-accent)] bg-[var(--color-primary-glow)] px-4 py-1.5 mb-8"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles size={13} className="text-[var(--color-primary)]" />
              <span className="text-xs font-medium text-[var(--color-primary)]">{badgeText}</span>
            </div>
          )}

          {/* Headline */}
          <h1
            className="animate-fade-up font-bold mb-6"
            style={{
              fontSize: 'var(--text-hero)',
              fontFamily: 'var(--font-display)',
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              animationDelay: '80ms',
            }}
          >
            <span className="block text-[var(--color-foreground)]">{heading}</span>
            <span className="block text-gradient">{headingHighlight}</span>
          </h1>

          {/* Subheading */}
          {subheading && (
            <p
              className="animate-fade-up text-lg text-[var(--color-muted)] mb-10 max-w-2xl leading-relaxed"
              style={{ animationDelay: '180ms' }}
            >
              {subheading}
            </p>
          )}

          {/* CTAs */}
          <div
            className="animate-fade-up flex flex-wrap gap-4"
            style={{ animationDelay: '280ms' }}
          >
            {primaryCta?.href && primaryCta?.text && (
              <Button asChild size="lg" className="glow-primary">
                <Link href={primaryCta.href}>
                  {primaryCta.text}
                  <ArrowRight size={16} />
                </Link>
              </Button>
            )}
            {secondaryCta?.href && secondaryCta?.text && (
              <Button asChild size="lg" variant="outline">
                <Link href={secondaryCta.href}>{secondaryCta.text}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
