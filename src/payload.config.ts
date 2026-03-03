import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { BlogPosts, Media, Projects, Services, TeamMembers, Users } from './collections/index.ts'
import { HeroSection, PageContent, SiteSettings } from './globals/index.ts'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverUrl =
  process.env['NEXT_PUBLIC_SERVER_URL'] ??
  (process.env['VERCEL_PROJECT_PRODUCTION_URL']
    ? `https://${process.env['VERCEL_PROJECT_PRODUCTION_URL']}`
    : process.env['VERCEL_URL']
      ? `https://${process.env['VERCEL_URL']}`
      : 'http://localhost:3000')

const allowedOrigins = [
  serverUrl,
  process.env['VERCEL_PROJECT_PRODUCTION_URL']
    ? `https://${process.env['VERCEL_PROJECT_PRODUCTION_URL']}`
    : null,
  process.env['VERCEL_URL'] ? `https://${process.env['VERCEL_URL']}` : null,
  'http://localhost:3000',
].filter((v): v is string => Boolean(v))

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— bitsandbytes.',
    },
    importMap: {
      baseDir: path.resolve(dirname, 'app/(payload)/admin'),
    },
  },

  collections: [Users, Media, Services, Projects, BlogPosts, TeamMembers],
  globals: [SiteSettings, HeroSection, PageContent],

  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [...defaultFeatures],
  }),

  db: postgresAdapter({
    pool: {
      connectionString: (process.env['DATABASE_URL'] ?? '').replace(
        'sslmode=require',
        'sslmode=verify-full',
      ),
      max: 10,
    },
  }),

  plugins: [
    ...(process.env['BLOB_READ_WRITE_TOKEN']
      ? [
          vercelBlobStorage({
            enabled: true,
            collections: {
              media: true,
            },
            token: process.env['BLOB_READ_WRITE_TOKEN'] ?? '',
          }),
        ]
      : []),
  ],

  secret: process.env['PAYLOAD_SECRET']!,
  cors: allowedOrigins,
  csrf: allowedOrigins,

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  graphQL: {
    schemaOutputFile: path.resolve(dirname, 'generated-schema.graphql'),
  },

  serverURL: serverUrl,
  routes: {
    admin: '/admin',
    api: '/api',
    graphQL: '/api/graphql',
    graphQLPlayground: '/api/graphql-playground',
  },
})
