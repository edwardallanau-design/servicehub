import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import * as Icons from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface ServiceCardProps {
  title: string
  shortDescription: string
  iconName?: string
  features?: { feature?: string }[]
  slug?: string
}

export function ServiceCard({ title, shortDescription, iconName, features, slug }: ServiceCardProps) {
  const iconKey = iconName as keyof typeof Icons
  const IconComponent = iconKey && iconKey in Icons ? (Icons[iconKey] as React.FC<{ size?: number; className?: string }>) : Icons.Globe

  return (
    <div className="group relative flex flex-col rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-300 hover:border-[var(--color-border-accent)] hover:bg-[var(--color-surface-raised)]">
      {/* Left accent line on hover */}
      <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-accent)] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Icon */}
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-primary-glow)] border border-[var(--color-border-accent)]">
        <IconComponent size={22} className="text-[var(--color-primary)]" />
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
        {title}
      </h3>
      <p className="text-sm text-[var(--color-muted)] mb-5 leading-relaxed flex-1">{shortDescription}</p>

      {/* Features */}
      {features && features.length > 0 && (
        <ul className="flex flex-wrap gap-2 mb-5">
          {features.slice(0, 4).map((f, i) =>
            f.feature ? (
              <li key={i}>
                <Badge variant="surface">{f.feature}</Badge>
              </li>
            ) : null,
          )}
        </ul>
      )}

      {/* Link */}
      {slug && (
        <Link
          href={`/services#${slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:gap-2.5 transition-all duration-200"
        >
          Learn more <ArrowRight size={14} />
        </Link>
      )}
    </div>
  )
}
