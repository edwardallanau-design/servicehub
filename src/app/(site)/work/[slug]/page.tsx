import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Media } from '@/payload-types'

interface PageProps {
  params: Promise<{ slug: string }>
}

const getProject = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      const result = await payload.find({
        collection: 'projects',
        where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
        limit: 1,
        depth: 2,
      })
      return result.docs[0] ?? null
    },
    [`project-${slug}`],
    { tags: [CACHE_TAGS.projects], revalidate: 300 },
  )()

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return { title: 'Project Not Found' }
  return { title: project.title, description: project.tagline ?? undefined }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const coverUrl =
    project.coverImage && typeof project.coverImage === 'object' && 'url' in project.coverImage && project.coverImage.url
      ? project.coverImage.url
      : null
  const coverAlt =
    project.coverImage && typeof project.coverImage === 'object' && 'alt' in project.coverImage && project.coverImage.alt
      ? project.coverImage.alt
      : project.title

  return (
    <article>
      {/* Hero */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-4xl">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors mb-8">
            <ArrowLeft size={14} /> Back to Work
          </Link>

          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-3">{project.client}</p>
          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {project.title}
          </h1>
          {project.tagline && (
            <p className="text-lg text-[var(--color-muted)] mb-6">{project.tagline}</p>
          )}

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((t, i) => t.tag ? <Badge key={i} variant="surface">{t.tag}</Badge> : null)}
            </div>
          )}

          {/* Live URL */}
          {project.liveUrl && (
            <Button asChild variant="outline" size="sm">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                View Live <ExternalLink size={13} />
              </a>
            </Button>
          )}
        </div>
      </section>

      {/* Cover image */}
      {coverUrl && (
        <div className="relative h-[480px] overflow-hidden bg-[var(--color-surface-raised)]">
          <Image src={coverUrl} alt={coverAlt} fill className="object-cover" priority />
        </div>
      )}

      {/* Content */}
      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-site max-w-3xl prose prose-invert prose-lg">
          {/* Rich text rendered as HTML — Lexical serialiser would go here */}
          {project.description && (
            <p className="text-[var(--color-muted)] text-base leading-relaxed">
              {/* TODO: replace with Lexical rich text renderer */}
              Content loaded from CMS.
            </p>
          )}
        </div>
      </section>

      {/* Image gallery */}
      {project.images && project.images.length > 0 && (
        <section className="section-padding bg-[var(--color-surface)]">
          <div className="container-site">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.images.map((item, i) => {
                const img = item.image as Media | string | null
                const url = img && typeof img !== 'string' && img.url ? img.url : null
                const alt = img && typeof img !== 'string' && img.alt ? img.alt : `${project.title} image ${i + 1}`
                return url ? (
                  <div key={i} className="relative h-64 overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)]">
                    <Image src={url} alt={alt} fill className="object-cover" />
                  </div>
                ) : null
              })}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
