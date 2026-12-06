import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// GET APPEARANCE — current settings + available themes
// ─────────────────────────────────────────────
export async function getAppearance(userId: string) {
  const [user, themes] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      include: {
        settings: { include: { theme: true } },
      },
    }),
    prisma.theme.findMany({
      where: { isActive: true },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }],
    }),
  ])

  if (!user) throw new Error('USER_NOT_FOUND')

  const settings = user.settings

  // If no settings yet, create default one
  let currentSettings = settings
  if (!currentSettings) {
    const defaultTheme = themes.find((t) => t.isDefault) || themes[0]
    currentSettings = await prisma.userSettings.create({
      data: {
        userId,
        themeId: defaultTheme?.id || null,
        primaryColor: '#000000',
        font: 'Inter',
      },
      include: { theme: true },
    })
  }

  return {
    current: {
      themeId: currentSettings.themeId,
      themeName: currentSettings.theme?.name ?? null,
      themeKey: currentSettings.theme?.templateKey ?? null,
      primaryColor: currentSettings.primaryColor,
      font: currentSettings.font,
    },
    themes: themes.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      previewUrl: t.previewUrl,
      templateKey: t.templateKey,
      isDefault: t.isDefault,
      isActive: t.isActive,
    })),
  }
}

// ─────────────────────────────────────────────
// UPDATE APPEARANCE — save theme + color + font
// ─────────────────────────────────────────────
export async function updateAppearance(
  userId: string,
  data: {
    themeId?: string | null
    primaryColor?: string
    font?: string
  }
) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('USER_NOT_FOUND')

  // Validate theme if provided
  if (data.themeId) {
    const theme = await prisma.theme.findUnique({
      where: { id: data.themeId },
    })
    if (!theme) throw new Error('THEME_NOT_FOUND')
    if (!theme.isActive) throw new Error('THEME_INACTIVE')
  }

  // Validate color format
  if (data.primaryColor && !/^#[0-9A-Fa-f]{6}$/.test(data.primaryColor)) {
    throw new Error('INVALID_COLOR')
  }

  // Validate font
  const allowedFonts = ['Inter', 'Manrope', 'JetBrains Mono', 'Roboto', 'Poppins']
  if (data.font && !allowedFonts.includes(data.font)) {
    throw new Error('INVALID_FONT')
  }

  const updated = await prisma.userSettings.upsert({
    where: { userId },
    update: {
      ...(data.themeId !== undefined && { themeId: data.themeId }),
      ...(data.primaryColor !== undefined && { primaryColor: data.primaryColor }),
      ...(data.font !== undefined && { font: data.font }),
    },
    create: {
      userId,
      themeId: data.themeId ?? null,
      primaryColor: data.primaryColor ?? '#000000',
      font: data.font ?? 'Inter',
    },
    include: { theme: true },
  })

  return {
    themeId: updated.themeId,
    themeName: updated.theme?.name ?? null,
    themeKey: updated.theme?.templateKey ?? null,
    primaryColor: updated.primaryColor,
    font: updated.font,
  }
}

// ─────────────────────────────────────────────
// LIST ACTIVE THEMES
// ─────────────────────────────────────────────
export async function listActiveThemes() {
  const themes = await prisma.theme.findMany({
    where: { isActive: true },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }],
  })

  return {
    count: themes.length,
    themes: themes.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      previewUrl: t.previewUrl,
      templateKey: t.templateKey,
      isDefault: t.isDefault,
    })),
  }
}

// ─────────────────────────────────────────────
// REMOVE THEME SELECTION
// ─────────────────────────────────────────────
export async function removeTheme(userId: string) {
  const settings = await prisma.userSettings.findUnique({ where: { userId } })
  if (!settings) throw new Error('SETTINGS_NOT_FOUND')

  const updated = await prisma.userSettings.update({
    where: { userId },
    data: { themeId: null },
  })

  return {
    themeId: updated.themeId,
    message: 'Theme removed',
  }
}