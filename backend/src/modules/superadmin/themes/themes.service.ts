import { prisma } from '../../../config/prisma'

const SUPPORTED_TEMPLATE_KEYS = new Set([
  'minimal-light',
  'minimal-dark',
  'modern-gradient',
  'corporate-clean',
  'creative-bold',
  'elegant-serif',
  'neon-cyber',
  'pastel-soft',
])

export async function createTheme(data: {
  name: string
  description?: string
  previewUrl?: string
  templateKey: string
  isDefault?: boolean
}) {
  if (!SUPPORTED_TEMPLATE_KEYS.has(data.templateKey)) {
    throw new Error('UNSUPPORTED_TEMPLATE_KEY')
  }

  const exists = await prisma.theme.findUnique({
    where: { templateKey: data.templateKey },
  })
  if (exists) throw new Error('TEMPLATE_KEY_TAKEN')

  if (data.isDefault) {
    await prisma.theme.updateMany({ data: { isDefault: false } })
  }

  return prisma.theme.create({ data })
}

export async function listThemes() {
  const themes = await prisma.theme.findMany({
    orderBy: { createdAt: 'asc' },
    include: { _count: { select: { userSettings: true } } },
  })
  return themes.map((t) => ({
    ...t,
    userCount: t._count.userSettings,
  }))
}

export async function updateTheme(id: string, data: any) {
  const theme = await prisma.theme.findUnique({ where: { id } })
  if (!theme) throw new Error('THEME_NOT_FOUND')
  if (data.templateKey && !SUPPORTED_TEMPLATE_KEYS.has(data.templateKey)) {
    throw new Error('UNSUPPORTED_TEMPLATE_KEY')
  }

  if (data.isDefault === true) {
    await prisma.theme.updateMany({
      where: { NOT: { id } },
      data: { isDefault: false },
    })
  }

  return prisma.theme.update({ where: { id }, data })
}

export async function deleteTheme(id: string, force = false) {
  const theme = await prisma.theme.findUnique({
    where: { id },
    include: { _count: { select: { userSettings: true } } },
  })
  if (!theme) throw new Error('THEME_NOT_FOUND')
  if (theme.isDefault) throw new Error('CANNOT_DELETE_DEFAULT')

  if (theme._count.userSettings > 0 && !force) {
    throw new Error('THEME_IN_USE')
  }

  if (force) {
    const defaultTheme = await prisma.theme.findFirst({
      where: { isDefault: true },
    })
    if (!defaultTheme) throw new Error('NO_DEFAULT_THEME')

    await prisma.userSettings.updateMany({
      where: { themeId: id },
      data: { themeId: defaultTheme.id },
    })
  }

  await prisma.theme.delete({ where: { id } })
  return { message: 'Theme deleted', id }
}