import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Brands } from './collections/Brands'
import { Orders } from './collections/Orders'
import { Partners } from './collections/Partners'
import { Products } from './collections/Products'
import { Promotions } from './collections/Promotions'
import { Reviews } from './collections/Reviews'
import { VirtualTryOn } from './collections/VirtualTryOn'
import { Home } from './components/Global/Home' // Your Home Global

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Categories,
    Brands,
    Orders,
    Partners,
    Products,
    Promotions,
    Reviews,
    VirtualTryOn,
  ],
  // ── ADD THIS SECTION ──
  globals: [Home],
  // ──────────────────────
  cors: ['http://localhost:3000', 'http://192.168.1.45:3000', 'http://0.0.0.0:3000'],
  csrf: ['http://localhost:3000', 'http://192.168.1.45:3000', 'http://0.0.0.0:3000'],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  sharp,
  plugins: [],
})
