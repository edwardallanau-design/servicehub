import type { GlobalConfig } from 'payload'
import { safeRevalidateTag } from '../lib/revalidate.ts'
import { CACHE_TAGS } from '../lib/cache.ts'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'branding',
      type: 'group',
      fields: [
        {
          name: 'companyName',
          type: 'text',
          defaultValue: 'bitsandbytes.',
          required: true,
        },
        {
          name: 'tagline',
          type: 'text',
          defaultValue: 'We build websites that work for your business.',
        },
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'navigation',
      type: 'array',
      admin: { description: 'Links shown in the header and footer navigation.' },
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
      defaultValue: [
        { label: 'Services', href: '/services' },
        { label: 'Work', href: '/work' },
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phone', type: 'text' },
        { name: 'address', type: 'textarea' },
        {
          name: 'socialLinks',
          type: 'group',
          fields: [
            { name: 'linkedin', type: 'text' },
            { name: 'github', type: 'text' },
            { name: 'twitter', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', defaultValue: 'bitsandbytes. — Web Development Studio' },
        { name: 'metaDescription', type: 'textarea', defaultValue: 'We build high-performance websites and value-added apps for businesses that want to grow online.' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async () => {
        await safeRevalidateTag(CACHE_TAGS.settings)
      },
    ],
  },
}
