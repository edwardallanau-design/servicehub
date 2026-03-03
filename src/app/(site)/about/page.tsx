import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { TeamMemberCard } from '@/components/team/TeamMemberCard'
import { CtaBanner } from '@/components/home/CtaBanner'

export const metadata: Metadata = { title: 'About' }

const getAboutData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [team, content] = await Promise.all([
      payload.find({
        collection: 'team-members',
        sort: 'order',
        limit: 50,
        depth: 1,
      }),
      payload.findGlobal({ slug: 'page-content' }),
    ])
    return { team: team.docs, content }
  },
  ['about-page'],
  { tags: [CACHE_TAGS.team, CACHE_TAGS.content], revalidate: 300 },
)

export default async function AboutPage() {
  const { team, content } = await getAboutData()
  const page = content.about

  return (
    <>
      {/* Page header */}
      <section className="section-padding bg-[var(--color-surface)]">
        <div className="container-site max-w-3xl">
          {page?.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">{page.eyebrow}</p>
          )}
          <h1 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {page?.heading ?? 'We are bitsandbytes.'}
          </h1>
          {page?.subheading && (
            <p className="text-lg text-[var(--color-muted)] leading-relaxed">{page.subheading}</p>
          )}
        </div>
      </section>

      {/* Mission */}
      {page?.mission && (
        <section className="section-padding bg-[var(--color-background)]">
          <div className="container-site max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-4">Our mission</p>
            <blockquote className="border-l-2 border-[var(--color-primary)] pl-6 text-xl text-[var(--color-foreground)] leading-relaxed font-medium" style={{ fontFamily: 'var(--font-display)' }}>
              &ldquo;{page.mission}&rdquo;
            </blockquote>
          </div>
        </section>
      )}

      {/* Team */}
      {team.length > 0 && (
        <section className="section-padding bg-[var(--color-surface)]">
          <div className="container-site">
            <div className="mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-3">The team</p>
              <h2 className="text-[var(--text-display)] font-bold text-[var(--color-foreground)]" style={{ fontFamily: 'var(--font-display)' }}>
                {page?.teamHeading ?? 'The people behind the pixels.'}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {team.map((member) => (
                <TeamMemberCard
                  key={member.id}
                  name={member.name}
                  role={member.role}
                  bio={member.bio ?? undefined}
                  photo={member.photo}
                  socialLinks={{
                    linkedin: member.socialLinks?.linkedin ?? undefined,
                    github: member.socialLinks?.github ?? undefined,
                    twitter: member.socialLinks?.twitter ?? undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  )
}
