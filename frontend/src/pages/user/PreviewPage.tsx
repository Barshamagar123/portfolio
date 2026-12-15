import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPreviewData, type PreviewData } from '../../api/userPreview'
import { listThemes, type Theme } from '../../api/userAppearance'
import { getThemeComponent } from '../../components/portfolio/theme-map'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

export default function PreviewPage() {
  const [data, setData] = useState<PreviewData | null>(null)
  const [themes, setThemes] = useState<Theme[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedThemeKey, setSelectedThemeKey] = useState<string>('')
  const [showThemeSwitcher, setShowThemeSwitcher] = useState(false)

  async function load(themeOverride?: string) {
    setLoading(true)
    setError('')
    try {
      const result = await getPreviewData(themeOverride)
      setData(result)
      setSelectedThemeKey(result.settings.themeKey)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load preview')
    } finally {
      setLoading(false)
    }
  }

  async function loadThemes() {
    try {
      const result = await listThemes()
      setThemes(result.themes)
    } catch {}
  }

  useEffect(() => {
    load()
    loadThemes()
  }, [])

  async function handleThemeChange(themeKey: string) {
    setSelectedThemeKey(themeKey)
    await load(themeKey)
    setShowThemeSwitcher(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF]">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-4 border-[#7C8066] border-t-transparent rounded-full animate-spin mb-4" />
          <p className={`${fonts.mono} text-[12px] uppercase tracking-wider ${colors.textMuted}`}>
            Loading preview...
          </p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF] p-4">
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-8 max-w-md text-center`}>
          <p className={`${colors.danger} mb-4`}>{error || 'Failed to load preview'}</p>
          <button onClick={() => load()} className={buttonStyles.primary}>Retry</button>
        </div>
      </div>
    )
  }

  const ThemeComponent = getThemeComponent(selectedThemeKey)

  return (
    <div className="flex flex-col h-screen bg-[#F5F4EF] overflow-hidden">
      {/* ═══ PREVIEW TOOLBAR — separate bar, NOT overlapping portfolio ═══ */}
      <div className="flex-shrink-0 bg-[#171816] text-[#F5F4EF] border-b border-[#333530] z-50 relative">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link
              to="/user/dashboard"
              className="flex items-center gap-2 text-[13px] hover:text-white transition-colors"
            >
              ← Back to dashboard
            </Link>
            <span className={`${fonts.mono} text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-[#7C8066]/20 text-[#7C8066]`}>
              Preview Mode
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme switcher */}
            <div className="relative">
              <button
                onClick={() => setShowThemeSwitcher(!showThemeSwitcher)}
                className="flex items-center gap-2 px-3 py-2 text-[12px] rounded border border-[#333530] hover:border-[#7C8066] transition-colors"
              >
                <span>🎨</span>
                <span>{data.settings.themeName}</span>
                <span className="text-[10px]">▾</span>
              </button>

              {showThemeSwitcher && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowThemeSwitcher(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#D8D7CF] rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                    <div className="p-2">
                      <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textMuted} px-2 py-1`}>
                        Try a different theme
                      </p>
                      {themes.map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => handleThemeChange(theme.templateKey)}
                          className={`w-full text-left px-3 py-2 text-[13px] rounded ${motion.fast} ${
                            selectedThemeKey === theme.templateKey
                              ? 'bg-[#F5F4EF] text-[#171816] font-medium'
                              : 'text-[#777870] hover:bg-[#F5F4EF]'
                          }`}
                        >
                          {theme.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Status badge */}
            {data.isPublished ? (
              <span className="text-[11px] px-2 py-1 rounded bg-[#27804B]/20 text-[#27804B] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#27804B]" />
                Live
              </span>
            ) : (
              <span className="text-[11px] px-2 py-1 rounded bg-[#D99A32]/20 text-[#D99A32] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32]" />
                Draft
              </span>
            )}

            <Link
              to="/user/dashboard"
              className={`text-[12px] px-3 py-2 rounded font-medium ${
                data.isPublished
                  ? 'bg-[#C84444] hover:bg-[#A83636]'
                  : 'bg-[#7C8066] hover:bg-[#6A6E55]'
              } text-white transition-colors`}
            >
              {data.isPublished ? 'Manage Publishing' : 'Go to Publish →'}
            </Link>
          </div>
        </div>
      </div>

      {/* ═══ PORTFOLIO — independently scrollable, fills rest of screen ═══ */}
      <div className="flex-1 overflow-y-auto">
        <ThemeComponent data={data} />
      </div>
    </div>
  )
}