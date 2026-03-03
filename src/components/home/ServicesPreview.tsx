import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ServiceCard } from '@/components/services/ServiceCard'
import type { Service } from '@/payload-types'

interface ServicesPreviewProps {
  services: Service[]
}

export function ServicesPreview({ services }: ServicesPreviewProps) {
  if (!services.length) return null

  return (
    <section className="section-padding bg-[var(--color-background)]">
      <div className="container-site">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-3">What we do</p>
          <h2 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Services built for <span className="text-gradient">real results.</span>
          </h2>
          <p className="text-[var(--color-muted)] leading-relaxed">
            From strategy to launch, we cover every stage of your digital presence.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-10">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              shortDescription={service.shortDescription ?? ''}
              iconName={service.iconName ?? undefined}
              features={service.features ?? undefined}
              slug={service.slug ?? undefined}
            />
          ))}
        </div>

        {/* View all link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary)] hover:gap-3 transition-all duration-200"
        >
          View all services <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
