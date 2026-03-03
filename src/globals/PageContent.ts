import type { GlobalConfig } from 'payload'
import { safeRevalidateTag } from '../lib/revalidate.ts'
import { CACHE_TAGS } from '../lib/cache.ts'

const pageHeader = (label: string) => ({
  name: label.toLowerCase().replace(/\s+/g, '_'),
  type: 'group' as const,
  label,
  fields: [
    { name: 'eyebrow', type: 'text' as const },
    { name: 'heading', type: 'text' as const, required: true as const },
    { name: 'subheading', type: 'textarea' as const },
  ],
})

export const PageContent: GlobalConfig = {
  slug: 'page-content',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
  },
  fields: [
    pageHeader('Services'),
    pageHeader('Work'),
    pageHeader('Blog'),
    pageHeader('Contact'),
    {
      name: 'about',
      type: 'group',
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'heading', type: 'text', required: true, defaultValue: 'We are bitsandbytes.' },
        { name: 'subheading', type: 'textarea' },
        {
          name: 'mission',
          type: 'text',
          defaultValue: 'To help businesses succeed online with websites that are fast, beautiful, and built to convert.',
        },
        { name: 'story', type: 'richText' },
        {
          name: 'teamHeading',
          type: 'text',
          defaultValue: 'The people behind the pixels.',
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async () => {
        await safeRevalidateTag(CACHE_TAGS.content)
      },
    ],
  },
}
