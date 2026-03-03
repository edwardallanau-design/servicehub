import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { BlogCard } from '@/components/blog/BlogCard'

export const metadata: Metadata = { title: 'Blog' }

const getBlogData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [posts, content] = await Promise.all([
      payload.find({
        collection: 'blog-posts',
        where: { status: { equals: 'published' } },
        sort: '-publishedAt',
        limit: 50,
        depth: 1,
      }),
      payload.findGlobal({ slug: 'page-content' }),
    ])
    return { posts: posts.docs, content }
  },
  ['blog-page'],
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.content], revalidate: 300 },
)

export default async function BlogPage() {
  const { posts, content } = await getBlogData()
  const page = content.blog

  return (
    <>
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-3xl">
          {page?.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">{page.eyebrow}</p>
          )}
          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {page?.heading ?? 'Insights'}
          </h1>
          {page?.subheading && (
            <p className="text-lg text-[var(--color-muted)] leading-relaxed">{page.subheading}</p>
          )}
        </div>
      </section>

      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-site">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  excerpt={post.excerpt}
                  slug={post.slug ?? undefined}
                  publishedAt={post.publishedAt ?? undefined}
                  tags={post.tags ?? undefined}
                  coverImage={post.coverImage}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-[var(--color-muted)] py-16">Articles coming soon.</p>
          )}
        </div>
      </section>
    </>
  )
}
