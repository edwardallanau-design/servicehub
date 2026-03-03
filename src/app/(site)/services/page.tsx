import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { ServiceCard } from '@/components/services/ServiceCard'
import { CtaBanner } from '@/components/home/CtaBanner'

export const metadata: Metadata = { title: 'Services' }

const getServicesData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [services, content] = await Promise.all([
      payload.find({
        collection: 'services',
        where: { status: { equals: 'published' } },
        sort: 'order',
        limit: 100,
      }),
      payload.findGlobal({ slug: 'page-content' }),
    ])
    return { services: services.docs, content }
  },
  ['services-page'],
  { tags: [CACHE_TAGS.services, CACHE_TAGS.content], revalidate: 300 },
)

export default async function ServicesPage() {
  const { services, content } = await getServicesData()
  const page = content.services

  return (
    <>
      {/* Page header */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-3xl">
          {page?.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">{page.eyebrow}</p>
          )}
          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {page?.heading ?? 'Our Services'}
          </h1>
          {page?.subheading && (
            <p className="text-lg text-[var(--color-muted)] leading-relaxed">{page.subheading}</p>
          )}
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding bg-[var(--color-background)]">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.id} id={service.slug ?? undefined}>
                <ServiceCard
                  title={service.title}
                  shortDescription={service.shortDescription ?? ''}
                  iconName={service.iconName ?? undefined}
                  features={service.features ?? undefined}
                  slug={service.slug ?? undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
