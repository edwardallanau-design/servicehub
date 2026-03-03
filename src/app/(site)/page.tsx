import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { HeroSection } from '@/components/home/HeroSection'
import { ServicesPreview } from '@/components/home/ServicesPreview'
import { FeaturedWork } from '@/components/home/FeaturedWork'
import { CtaBanner } from '@/components/home/CtaBanner'

const getHomeData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [hero, services, projects] = await Promise.all([
      payload.findGlobal({ slug: 'hero-section' }),
      payload.find({
        collection: 'services',
        where: { and: [{ status: { equals: 'published' } }, { featured: { equals: true } }] },
        limit: 3,
        sort: 'order',
      }),
      payload.find({
        collection: 'projects',
        where: { and: [{ status: { equals: 'published' } }, { featured: { equals: true } }] },
        limit: 3,
        sort: 'order',
      }),
    ])
    return { hero, services: services.docs, projects: projects.docs }
  },
  ['home-page'],
  {
    tags: [CACHE_TAGS.hero, CACHE_TAGS.services, CACHE_TAGS.projects],
    revalidate: 300,
  },
)

export default async function HomePage() {
  const { hero, services, projects } = await getHomeData()

  return (
    <>
      <HeroSection
        badgeText={hero.badgeText ?? undefined}
        heading={hero.heading}
        headingHighlight={hero.headingHighlight}
        subheading={hero.subheading ?? undefined}
        primaryCta={
          hero.primaryCta
            ? { text: hero.primaryCta.text ?? undefined, href: hero.primaryCta.href ?? undefined }
            : undefined
        }
        secondaryCta={
          hero.secondaryCta
            ? { text: hero.secondaryCta.text ?? undefined, href: hero.secondaryCta.href ?? undefined }
            : undefined
        }
      />
      <ServicesPreview services={services} />
      <FeaturedWork projects={projects} />
      <CtaBanner />
    </>
  )
}
