import type { GlobalConfig } from 'payload'
import { safeRevalidateTag } from '../lib/revalidate.ts'
import { CACHE_TAGS } from '../lib/cache.ts'

export const HeroSection: GlobalConfig = {
  slug: 'hero-section',
  admin: {
    group: 'Settings',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'badgeText',
      type: 'text',
      defaultValue: 'Now accepting new clients',
      admin: { description: 'Small badge above the headline (e.g. "Now open for projects").' },
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'We build websites that',
      admin: { description: 'Main headline — first part (white text).' },
    },
    {
      name: 'headingHighlight',
      type: 'text',
      required: true,
      defaultValue: 'drive results.',
      admin: { description: 'Highlighted part of the headline shown in gradient text.' },
    },
    {
      name: 'subheading',
      type: 'textarea',
      defaultValue: 'bitsandbytes. is a full-service web development studio helping businesses grow with modern, high-performance websites and integrated digital tools.',
    },
    {
      name: 'primaryCta',
      type: 'group',
      fields: [
        { name: 'text', type: 'text', defaultValue: 'View Our Work' },
        { name: 'href', type: 'text', defaultValue: '/work' },
      ],
    },
    {
      name: 'secondaryCta',
      type: 'group',
      fields: [
        { name: 'text', type: 'text', defaultValue: 'Get in Touch' },
        { name: 'href', type: 'text', defaultValue: '/contact' },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async () => {
        await safeRevalidateTag(CACHE_TAGS.hero)
      },
    ],
  },
}
