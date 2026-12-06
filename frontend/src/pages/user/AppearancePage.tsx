import { useEffect, useState } from 'react'
import {
  getAppearance,
  updateAppearance,
  removeTheme,
  SUPPORTED_FONTS,
  type AppearanceData,
  type Theme,
} from '../../api/userAppearance'
import ThemeCard from '../../components/user/ThemeCard'
import { colors, fonts, radius, motion, spacing } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

const COLOR_PRESETS = [
  { name: 'Ink Black', value: '#171816' },
  { name: 'Muted Olive', value: '#7C8066' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Rose', value: '#C84444' },
  { name: 'Emerald', value: '#27804B' },
  { name: 'Amber', value: '#D99A32' },
  { name: 'Violet', value: '#8B5CF6' },
  { name: 'Sky', value: '#0EA5E9' },
  { name: 'Pink', value: '#EC4899' },
]

export default function AppearancePage() {
  const [data, setData] = useState<AppearanceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null)
  const [primaryColor, setPrimaryColor] = useState('#000000')
  const [font, setFont] = useState('Inter')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const result = await getAppearance()
      setData(result)
      setSelectedThemeId(result.current.themeId)
      setPrimaryColor(result.current.primaryColor || '#000000')
      setFont(result.current.font || 'Inter')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load appearance')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function handleSave() {
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      await updateAppearance({
        themeId: selectedThemeId,
        primaryColor,
        font,
      })
      setSuccess('Appearance saved successfully')
      await load()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  async function handleReset() {
    if (!confirm('Reset to default theme settings?')) return
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      await removeTheme()
      setSuccess('Theme removed')
      await load()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to reset')
    } finally {
      setSaving(false)
    }
  }

  function selectTheme(theme: Theme) {
    setSelectedThemeId(theme.id)
    setSuccess('')
  }

  if (loading) {
    return (
      <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>
        <div className="animate-pulse space-y-4">
          <div className={`h-8 bg-[#F5F4EF] rounded w-1/3`} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`aspect-video bg-[#F5F4EF] ${radius.lg}`} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  const selectedTheme = data?.themes.find((t) => t.id === selectedThemeId)

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>
      {/* Header */}
      <div className={`mb-10 pb-8 border-b border-[#D8D7CF]`}>
        <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
          Content / Appearance
        </p>
        <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
          Appearance
        </h1>
        <p className={`text-[15px] ${colors.textMuted} mt-2`}>
          Choose how your portfolio looks to visitors
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <div className={`mb-6 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}
      {success && (
        <div className={`mb-6 ${colors.successBg} border border-[#27804B]/30 ${colors.success} p-4 ${radius.md} text-[14px]`}>
          {success}
        </div>
      )}

      {/* Current Theme Summary */}
      {selectedTheme && (
        <div className={`mb-8 bg-white ${radius.lg} border border-[#D8D7CF] p-6 flex items-center gap-6 flex-wrap`}>
          <div className={`w-20 h-20 ${radius.md} bg-[#F5F4EF] overflow-hidden flex-shrink-0`}>
            {selectedTheme.previewUrl ? (
              <img src={selectedTheme.previewUrl} alt={selectedTheme.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className={`${fonts.mono} text-[10px] ${colors.textMuted}`}>
                  {selectedTheme.templateKey}
                </span>
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.accent} mb-1`}>
              Current Theme
            </p>
            <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text}`}>
              {selectedTheme.name}
            </h3>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded border border-[#D8D7CF]"
                  style={{ backgroundColor: primaryColor }}
                />
                <span className={`${fonts.mono} text-[11px] ${colors.textMuted}`}>
                  {primaryColor}
                </span>
              </div>
              <span className={`${fonts.mono} text-[11px] ${colors.textMuted}`}>
                {font}
              </span>
            </div>
          </div>
          <button
            onClick={handleReset}
            disabled={saving}
            className={`text-[13px] ${colors.danger} hover:bg-[#F7EBEB] px-3 py-2 ${radius.sm} ${motion.fast}`}
          >
            Reset
          </button>
        </div>
      )}

      {/* Theme Grid */}
      <div className="mb-10">
        <h2 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
          Available Themes
        </h2>
        <p className={`text-[13px] ${colors.textMuted} mb-5`}>
          Click a theme to preview and select it
        </p>

        {data?.themes.length === 0 ? (
          <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-12 text-center`}>
            <p className={`${colors.textMuted}`}>
              No themes available. Contact support.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {data?.themes.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                isSelected={selectedThemeId === theme.id}
                onSelect={() => selectTheme(theme)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Customization */}
      <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8`}>
        <h2 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
          Customization
        </h2>
        <p className={`text-[13px] ${colors.textMuted} mb-6`}>
          Personalize your theme's accent color and typography
        </p>

        <div className="space-y-6">
          {/* Primary Color */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-3`}>
              Primary Color
            </label>

            <div className="flex items-center gap-3 mb-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-12 h-12 rounded border border-[#D8D7CF] cursor-pointer"
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                placeholder="#7C8066"
                className={`${inputStyles.base} max-w-[200px] font-mono`}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setPrimaryColor(preset.value)}
                  className={`flex items-center gap-2 px-3 py-1.5 ${radius.sm} border ${motion.fast} text-[12px] ${
                    primaryColor === preset.value
                      ? 'bg-[#171816] text-white border-[#171816]'
                      : 'bg-white text-[#777870] border-[#D8D7CF] hover:border-[#171816]'
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full border border-black/10"
                    style={{ backgroundColor: preset.value }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Font */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-3`}>
              Font
            </label>

            <select
              value={font}
              onChange={(e) => setFont(e.target.value)}
              className={`${inputStyles.base} max-w-md`}
            >
              {SUPPORTED_FONTS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-2`}>
              Font applies to headings and body text on your portfolio
            </p>
          </div>

          {/* Preview Strip */}
          <div className="pt-4 border-t border-[#D8D7CF]">
            <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}>
              Preview
            </p>
            <div
              className={`bg-[#F5F4EF] ${radius.md} p-6`}
              style={{ fontFamily: font }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: primaryColor }}
                />
                <span className="text-[11px] uppercase tracking-wider font-medium" style={{ color: primaryColor }}>
                  Available for work
                </span>
              </div>
              <h3 className={`${fonts.heading} text-[24px] font-semibold text-[#171816]`}>
                Your Name
              </h3>
              <p className="text-[14px] text-[#777870] mt-2">
                Full-stack developer passionate about building beautiful products.
              </p>
              <button
                className={`mt-4 px-4 py-2 ${radius.sm} text-white text-[13px] font-medium`}
                style={{ backgroundColor: primaryColor }}
              >
                View Work →
              </button>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4 border-t border-[#D8D7CF] flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className={`${buttonStyles.primary} flex-1 sm:flex-none`}
            >
              {saving ? 'Saving...' : 'Save Appearance'}
            </button>
            <button
              onClick={load}
              disabled={saving}
              className={buttonStyles.secondary}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}