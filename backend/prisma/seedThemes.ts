import { PrismaClient } from '../generated/prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const THEMES = [
  {
    name: 'Minimal Light',
    templateKey: 'minimal-light',
    description: 'White background, lots of whitespace, thin fonts',
    isDefault: true,
  },
  {
    name: 'Minimal Dark',
    templateKey: 'minimal-dark',
    description: 'Black/dark grey, subtle accents',
    isDefault: false,
  },
  {
    name: 'Modern Gradient',
    templateKey: 'modern-gradient',
    description: 'Colorful gradients, bold typography',
    isDefault: false,
  },
  {
    name: 'Corporate Clean',
    templateKey: 'corporate-clean',
    description: 'Blue/grey, structured, professional',
    isDefault: false,
  },
  {
    name: 'Creative Bold',
    templateKey: 'creative-bold',
    description: 'Bright colors, asymmetric layouts',
    isDefault: false,
  },
  {
    name: 'Elegant Serif',
    templateKey: 'elegant-serif',
    description: 'Serif fonts, cream tones, editorial',
    isDefault: false,
  },
  {
    name: 'Neon Cyber',
    templateKey: 'neon-cyber',
    description: 'Dark + neon accents, monospace fonts',
    isDefault: false,
  },
  {
    name: 'Pastel Soft',
    templateKey: 'pastel-soft',
    description: 'Light pastels, rounded shapes',
    isDefault: false,
  },
]

async function main() {
  for (const t of THEMES) {
    const exists = await prisma.theme.findUnique({
      where: { templateKey: t.templateKey },
    })
    if (exists) {
      console.log('ℹ️  already exists:', t.templateKey)
      continue
    }
    await prisma.theme.create({ data: t })
    console.log('✅ created:', t.name)
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())