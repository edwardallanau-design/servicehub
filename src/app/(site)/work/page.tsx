import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { ProjectCard } from '@/components/portfolio/ProjectCard'
import { CtaBanner } from '@/components/home/CtaBanner'

export const metadata: Metadata = { title: 'Work' }

const getWorkData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [projects, content] = await Promise.all([
      payload.find({
        collection: 'projects',
        where: { status: { equals: 'published' } },
        sort: '-featured,order',
        limit: 100,
      }),
      payload.findGlobal({ slug: 'page-content' }),
    ])
    return { projects: projects.docs, content }
  },
  ['work-page'],
  { tags: [CACHE_TAGS.projects, CACHE_TAGS.content], revalidate: 300 },
)

export default async function WorkPage() {
  const { projects, content } = await getWorkData()
  const page = content.work

  return (
    <>
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-3xl">
          {page?.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">{page.eyebrow}</p>
          )}
          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {page?.heading ?? 'Our Work'}
          </h1>
          {page?.subheading && (
            <p className="text-lg text-[var(--color-muted)] leading-relaxed">{page.subheading}</p>
          )}
        </div>
      </section>

      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-site">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  title={project.title}
                  client={project.client}
                  tagline={project.tagline ?? undefined}
                  tags={project.tags ?? undefined}
                  coverImage={project.coverImage}
                  slug={project.slug ?? undefined}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-[var(--color-muted)] py-16">Projects coming soon.</p>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
