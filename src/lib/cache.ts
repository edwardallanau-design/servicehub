export const CACHE_TAGS = {
  projects: 'projects',
  blog: 'blog',
  services: 'services',
  team: 'team',
  settings: 'site-settings',
  hero: 'hero',
  media: 'media',
  content: 'page-content',
} as const

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS]
