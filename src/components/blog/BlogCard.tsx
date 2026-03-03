import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'
import type { Media } from '@/payload-types'

interface BlogCardProps {
  title: string
  excerpt: string
  slug?: string
  publishedAt?: string | null
  tags?: { tag?: string }[]
  coverImage?: number | Media | null
}

export function BlogCard({ title, excerpt, slug, publishedAt, tags, coverImage }: BlogCardProps) {
  const imageUrl =
    coverImage && typeof coverImage === 'object' && 'url' in coverImage && coverImage.url
      ? coverImage.url
      : null
  const imageAlt =
    coverImage && typeof coverImage === 'object' && 'alt' in coverImage && coverImage.alt
      ? coverImage.alt
      : title

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString('en-AU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:border-[var(--color-border-accent)] hover:-translate-y-0.5">
      {/* Cover image */}
      {imageUrl && (
        <div className="relative h-44 overflow-hidden bg-[var(--color-surface-raised)]">
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Tags + date */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {tags?.slice(0, 2).map((t, i) =>
            t.tag ? (
              <Badge key={i} variant="default" className="text-[10px]">
                {t.tag}
              </Badge>
            ) : null,
          )}
          {formattedDate && (
            <span className="text-xs text-[var(--color-subtle)] ml-auto">{formattedDate}</span>
          )}
        </div>

        <h3 className="text-base font-bold text-[var(--color-foreground)] mb-2 leading-snug group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
          {slug ? <Link href={`/blog/${slug}`}>{title}</Link> : title}
        </h3>
        <p className="text-sm text-[var(--color-muted)] mb-4 flex-1 leading-relaxed line-clamp-3">
          {excerpt}
        </p>

        {slug && (
          <Link
            href={`/blog/${slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:gap-2.5 transition-all duration-200"
          >
            Read more <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </article>
  )
}
