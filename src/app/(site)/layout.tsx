import type { Metadata } from 'next'
import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
import { unstable_cache } from 'next/cache'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { getPayload } from '@/lib/payload'
import { CACHE_TAGS } from '@/lib/cache'
import '../globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const getSiteSettings = unstable_cache(
  async () => {
    const payload = await getPayload()
    return payload.findGlobal({ slug: 'site-settings', depth: 1 })
  },
  ['site-settings'],
  { tags: [CACHE_TAGS.settings], revalidate: 300 },
)

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    title: {
      default: settings.seo?.metaTitle ?? 'bitsandbytes. — Web Development Studio',
      template: `%s — ${settings.branding?.companyName ?? 'bitsandbytes.'}`,
    },
    description: settings.seo?.metaDescription ?? 'High-performance websites and digital tools.',
    metadataBase: new URL(process.env['NEXT_PUBLIC_SERVER_URL'] ?? 'http://localhost:3000'),
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()

  const navLinks = (settings.navigation ?? []).map((item) => ({
    label: item.label ?? '',
    href: item.href ?? '/',
  }))

  const socialLinks = {
    linkedin: settings.contact?.socialLinks?.linkedin ?? undefined,
    github: settings.contact?.socialLinks?.github ?? undefined,
    twitter: settings.contact?.socialLinks?.twitter ?? undefined,
  }

  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Header
          navLinks={navLinks}
          companyName={settings.branding?.companyName ?? 'bitsandbytes.'}
        />
        <main className="pt-16">{children}</main>
        <Footer
          companyName={settings.branding?.companyName ?? 'bitsandbytes.'}
          tagline={settings.branding?.tagline ?? undefined}
          navLinks={navLinks}
          email={settings.contact?.email ?? undefined}
          phone={settings.contact?.phone ?? undefined}
          socialLinks={socialLinks}
        />
      </body>
    </html>
  )
}
