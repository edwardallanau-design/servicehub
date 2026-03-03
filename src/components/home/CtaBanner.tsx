import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CtaBanner() {
  return (
    <section className="section-padding bg-[var(--color-background)]">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border-gradient p-12 md:p-16 text-center">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(ellipse 60% 70% at 50% 50%, oklch(62% 0.22 265 / 8%), transparent 70%)',
            }}
          />
          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">
              Ready to build?
            </p>
            <h2
              className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-5 max-w-2xl mx-auto"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let&apos;s turn your idea into a <span className="text-gradient">digital reality.</span>
            </h2>
            <p className="text-[var(--color-muted)] mb-8 max-w-xl mx-auto leading-relaxed">
              Whether you need a new website, a digital upgrade, or a custom app — we&apos;re here to help you build something great.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="glow-primary">
                <Link href="/contact">
                  Start a Project <ArrowRight size={16} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/work">See Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
