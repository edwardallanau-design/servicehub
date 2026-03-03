import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'
import { Mail, Phone, MapPin } from 'lucide-react'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import { ContactForm } from '@/components/contact/ContactForm'

export const metadata: Metadata = { title: 'Contact' }

const getContactData = unstable_cache(
  async () => {
    const payload = await getPayload()
    const [settings, content] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings' }),
      payload.findGlobal({ slug: 'page-content' }),
    ])
    return { settings, content }
  },
  ['contact-page'],
  { tags: [CACHE_TAGS.settings, CACHE_TAGS.content], revalidate: 300 },
)

export default async function ContactPage() {
  const { settings, content } = await getContactData()
  const page = content.contact
  const contact = settings.contact

  return (
    <>
      <section className="section-padding bg-(--color-surface)">
        <div className="container-site max-w-3xl">
          {page?.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest text-(--color-accent) mb-4">{page.eyebrow}</p>
          )}
          <h1 className="text-[length:var(--text-display)] font-bold text-(--color-foreground) mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {page?.heading ?? "Let's work together."}
          </h1>
          {page?.subheading && (
            <p className="text-lg text-(--color-muted) leading-relaxed">{page.subheading}</p>
          )}
        </div>
      </section>

      <section className="section-padding bg-(--color-background)">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Contact info */}
            <aside className="lg:col-span-2 flex flex-col gap-6">
              <div className="rounded-(--radius-xl) border border-(--color-border) bg-(--color-surface) p-6">
                <h3 className="font-bold text-(--color-foreground) mb-5" style={{ fontFamily: 'var(--font-display)' }}>
                  Contact info
                </h3>
                <ul className="space-y-4">
                  {contact?.email && (
                    <li className="flex items-start gap-3">
                      <Mail size={16} className="text-(--color-primary) mt-0.5 shrink-0" />
                      <a href={`mailto:${contact.email}`} className="text-sm text-(--color-muted) hover:text-(--color-primary) transition-colors break-all">
                        {contact.email}
                      </a>
                    </li>
                  )}
                  {contact?.phone && (
                    <li className="flex items-start gap-3">
                      <Phone size={16} className="text-(--color-primary) mt-0.5 shrink-0" />
                      <a href={`tel:${contact.phone}`} className="text-sm text-(--color-muted) hover:text-(--color-foreground) transition-colors">
                        {contact.phone}
                      </a>
                    </li>
                  )}
                  {contact?.address && (
                    <li className="flex items-start gap-3">
                      <MapPin size={16} className="text-(--color-primary) mt-0.5 shrink-0" />
                      <span className="text-sm text-(--color-muted) whitespace-pre-wrap">{contact.address}</span>
                    </li>
                  )}
                </ul>
              </div>

              <div className="rounded-(--radius-xl) border border-(--color-border-accent) bg-(--color-primary-glow) p-6">
                <p className="text-sm font-semibold text-(--color-primary) mb-2">Response time</p>
                <p className="text-sm text-(--color-muted)">
                  We typically respond to all enquiries within 1–2 business days.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
