import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Media } from '@/payload-types'

interface ProjectCardProps {
  title: string
  client: string
  tagline?: string
  tags?: { tag?: string }[]
  coverImage?: number | Media | null
  slug?: string
}

export function ProjectCard({ title, client, tagline, tags, coverImage, slug }: ProjectCardProps) {
  const imageUrl =
    coverImage && typeof coverImage === 'object' && 'url' in coverImage && coverImage.url
      ? coverImage.url
      : null
  const imageAlt =
    coverImage && typeof coverImage === 'object' && 'alt' in coverImage && coverImage.alt
      ? coverImage.alt
      : title

  return (
    <Link
      href={slug ? `/work/${slug}` : '/work'}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-border-accent)] hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
    >
      {/* Cover image */}
      <div className="relative h-52 overflow-hidden bg-[var(--color-surface-raised)]">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[var(--color-primary-glow)] to-[var(--color-accent-glow)]" />
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-[var(--color-primary)]/0 group-hover:bg-[var(--color-primary)]/8 transition-colors duration-300" />
        {/* Arrow icon */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="rounded-full bg-[var(--color-background)]/80 p-1.5">
            <ArrowUpRight size={14} className="text-[var(--color-primary)]" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-1.5">{client}</p>
        <h3 className="text-base font-bold text-[var(--color-foreground)] mb-2 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
          {title}
        </h3>
        {tagline && <p className="text-sm text-[var(--color-muted)] mb-4 flex-1">{tagline}</p>}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((t, i) =>
              t.tag ? (
                <Badge key={i} variant="surface" className="text-[11px]">
                  {t.tag}
                </Badge>
              ) : null,
            )}
          </div>
        )}
      </div>
    </Link>
  )
}
