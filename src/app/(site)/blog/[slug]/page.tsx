import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { Badge } from '@/components/ui/badge'

interface PageProps {
  params: Promise<{ slug: string }>
}

const getPost = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      const result = await payload.find({
        collection: 'blog-posts',
        where: { and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }] },
        limit: 1,
        depth: 1,
      })
      return result.docs[0] ?? null
    },
    [`blog-post-${slug}`],
    { tags: [CACHE_TAGS.blog], revalidate: 300 },
  )()

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Post Not Found' }
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const coverUrl =
    post.coverImage && typeof post.coverImage === 'object' && 'url' in post.coverImage && post.coverImage.url
      ? post.coverImage.url
      : null
  const coverAlt =
    post.coverImage && typeof post.coverImage === 'object' && 'alt' in post.coverImage && post.coverImage.alt
      ? post.coverImage.alt
      : post.title

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-AU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <article>
      {/* Header */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors mb-8">
            <ArrowLeft size={14} /> Back to Blog
          </Link>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((t, i) => t.tag ? <Badge key={i} variant="default">{t.tag}</Badge> : null)}
            </div>
          )}

          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {post.title}
          </h1>

          {formattedDate && (
            <p className="text-sm text-[var(--color-subtle)]">{formattedDate}</p>
          )}
        </div>
      </section>

      {/* Cover image */}
      {coverUrl && (
        <div className="relative h-96 overflow-hidden bg-[var(--color-surface-raised)]">
          <Image src={coverUrl} alt={coverAlt} fill className="object-cover" priority />
        </div>
      )}

      {/* Content */}
      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-site max-w-3xl">
          <p className="text-lg text-[var(--color-muted)] leading-relaxed mb-8 italic border-l-2 border-[var(--color-border)] pl-4">
            {post.excerpt}
          </p>
          {/* TODO: replace with Lexical rich text renderer */}
          <p className="text-[var(--color-muted)]">Full article content loaded from CMS.</p>
        </div>
      </section>
    </article>
  )
}
