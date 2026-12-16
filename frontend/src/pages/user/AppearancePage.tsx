import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  getAppearance,
  updateAppearance,
  SUPPORTED_FONTS,
  type AppearanceData,
  type AppearanceInput,
  type Theme,
} from '../../api/userAppearance'
import { getPreviewData, type PreviewData } from '../../api/userPreview'
import ThemeCard from '../../components/user/ThemeCard'
import { getThemeComponent, isValidThemeKey } from '../../components/portfolio/theme-map'
import { fonts, spacing } from '../../styles/theme'

const COLOR_PRESETS = [
  { name: 'Ink', value: '#171816' },
  { name: 'Olive', value: '#7C8066' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Rose', value: '#C84444' },
  { name: 'Emerald', value: '#27804B' },
  { name: 'Amber', value: '#D99A32' },
  { name: 'Violet', value: '#8B5CF6' },
  { name: 'Sky', value: '#0EA5E9' },
  { name: 'Pink', value: '#EC4899' },
]

const DEFAULT_COLOR = '#171816'
const DEFAULT_FONT = 'Inter'

interface AppearanceDraft {
  themeKey: string
  primaryColor: string
  font: string
}

export default function AppearancePage() {
  const location = useLocation()
  const appearanceDraft = (location.state as { appearanceDraft?: AppearanceDraft } | null)?.appearanceDraft
  const [data, setData] = useState<AppearanceData | null>(null)
  const [previewData, setPreviewData] = useState<PreviewData | null>(null)
  const [saved, setSaved] = useState<AppearanceInput | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [selectedThemeId, setSelectedThemeId] = useState<string | null>(null)
  const [primaryColor, setPrimaryColor] = useState(DEFAULT_COLOR)
  const [font, setFont] = useState(DEFAULT_FONT)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const [appearance, portfolio] = await Promise.all([getAppearance(), getPreviewData()])
      const defaultTheme = appearance.themes.find((theme) => theme.isDefault) ?? appearance.themes[0]
      const selection: AppearanceInput = {
        themeId: appearance.current.themeId ?? defaultTheme?.id ?? null,
        primaryColor: appearance.current.primaryColor || DEFAULT_COLOR,
        font: appearance.current.font || DEFAULT_FONT,
      }
      const draftTheme = appearanceDraft
        ? appearance.themes.find((theme) => theme.templateKey === appearanceDraft.themeKey)
        : undefined
      setData(appearance)
      setPreviewData(portfolio)
      setSaved(selection)
      setSelectedThemeId(draftTheme?.id ?? selection.themeId ?? null)
      setPrimaryColor(appearanceDraft?.primaryColor ?? selection.primaryColor ?? DEFAULT_COLOR)
      setFont(appearanceDraft?.font ?? selection.font ?? DEFAULT_FONT)
    } catch (err: any) {
      setError(err.response?.data?.error || 'We could not load your appearance settings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
  }, [])

  const selectedTheme = data?.themes.find((theme) => theme.id === selectedThemeId)
  const hasValidColor = /^#[\da-fA-F]{6}$/.test(primaryColor)
  const hasChanges = Boolean(
    saved &&
      (saved.themeId !== selectedThemeId ||
        saved.primaryColor !== primaryColor ||
        saved.font !== font),
  )
  const preview = useMemo(() => {
    if (!previewData) return null
    return {
      ...previewData,
      settings: {
        ...previewData.settings,
        themeKey: selectedTheme?.templateKey ?? 'corporate-clean',
        themeName: selectedTheme?.name ?? 'Corporate Clean',
        primaryColor: hasValidColor ? primaryColor : (saved?.primaryColor ?? DEFAULT_COLOR),
        font,
      },
    }
  }, [font, hasValidColor, previewData, primaryColor, saved?.primaryColor, selectedTheme])

  async function handleSave() {
    if (!hasValidColor) {
      setError('Enter a valid hex color, such as #7C8066.')
      return
    }
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const updated = await updateAppearance({ themeId: selectedThemeId, primaryColor, font })
      const selection: AppearanceInput = {
        themeId: updated.themeId,
        primaryColor: updated.primaryColor,
        font: updated.font,
      }
      setSaved(selection)
      setSelectedThemeId(selection.themeId ?? null)
      setPrimaryColor(selection.primaryColor ?? DEFAULT_COLOR)
      setFont(selection.font ?? DEFAULT_FONT)
      setSuccess('Your appearance is saved and ready to publish.')
    } catch (err: any) {
      setError(err.response?.data?.error || 'We could not save your appearance settings.')
    } finally {
      setSaving(false)
    }
  }

  function discardChanges() {
    if (!saved) return
    setSelectedThemeId(saved.themeId ?? null)
    setPrimaryColor(saved.primaryColor ?? DEFAULT_COLOR)
    setFont(saved.font ?? DEFAULT_FONT)
    setError('')
    setSuccess('')
  }

  function selectTheme(theme: Theme) {
    if (!isValidThemeKey(theme.templateKey)) return
    setSelectedThemeId(theme.id)
    setSuccess('')
  }

  if (loading) {
    return (
      <div className={`${spacing.pagePadding} py-10 max-w-375 mx-auto`}>
        <div className="animate-pulse space-y-6">
          <div className="h-9 w-64 rounded-lg bg-[#E8E7E1]" />
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(420px,0.9fr)]">
            <div className="h-155 rounded-2xl bg-[#E8E7E1]" />
            <div className="h-155 rounded-2xl bg-[#E8E7E1]" />
          </div>
        </div>
      </div>
    )
  }

  const ThemeComponent = getThemeComponent(selectedTheme?.templateKey ?? 'corporate-clean')
  const unsupportedSelection = Boolean(selectedTheme && !isValidThemeKey(selectedTheme.templateKey))

  return (
    <div className={`${spacing.pagePadding} py-8 lg:py-10 max-w-375 mx-auto`}>
      <header className="mb-8 flex flex-col gap-5 border-b border-[#D8D7CF] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`${fonts.mono} mb-2 text-[10px] uppercase tracking-[0.18em] text-[#7C8066]`}>
            Portfolio / Design studio
          </p>
          <h1 className={`${fonts.heading} text-[34px] font-semibold leading-tight tracking-[-0.03em] text-[#171816] sm:text-[40px]`}>
            Make it yours.
          </h1>
          <p className="mt-2 max-w-xl text-[14px] leading-6 text-[#777870]">
            Choose a direction, tune the details, and see your real portfolio update before you save.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/user/preview"
            state={{ appearanceDraft: { themeKey: selectedTheme?.templateKey ?? 'corporate-clean', primaryColor, font } }}
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#D8D7CF] bg-white px-4 text-[13px] font-medium text-[#333530] transition hover:border-[#999994] hover:bg-[#FAFAF8]"
          >
            Open full preview <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !hasChanges || !hasValidColor || unsupportedSelection}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#171816] px-4 text-[13px] font-semibold text-white transition hover:bg-[#333530] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {saving && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </header>

      {(error || success) && (
        <div
          role={error ? 'alert' : 'status'}
          className={`mb-6 rounded-xl border px-4 py-3 text-[13px] ${
            error
              ? 'border-[#C84444]/25 bg-[#F7EBEB] text-[#A83636]'
              : 'border-[#27804B]/25 bg-[#EDF5EF] text-[#21683E]'
          }`}
        >
          {error || success}
        </div>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)]">
        <section className="min-w-0 space-y-6">
          <div className="rounded-2xl border border-[#E1E0DA] bg-white p-5 shadow-[0_8px_28px_rgba(23,24,22,0.035)] sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0F0EA] text-[11px] font-semibold text-[#55584A]">1</span>
                  <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[#171816]">Choose a layout</h2>
                </div>
                <p className="ml-8 mt-1 text-[12px] leading-5 text-[#777870]">Pick the structure and visual mood that fit your work.</p>
              </div>
              <span className="shrink-0 rounded-full bg-[#F5F4EF] px-2.5 py-1 text-[11px] font-medium text-[#777870]">
                {data?.themes.filter((theme) => isValidThemeKey(theme.templateKey)).length ?? 0} ready to use
              </span>
            </div>

            {unsupportedSelection && (
              <p className="mb-4 rounded-lg border border-[#D99A32]/30 bg-[#FFF8E9] px-3 py-2 text-[12px] text-[#795A1D]">
                This saved theme is no longer available. Choose an active layout below to replace it.
              </p>
            )}

            {data?.themes.length ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                {data.themes.map((theme) => (
                  <ThemeCard
                    key={theme.id}
                    theme={theme}
                    isSelected={selectedThemeId === theme.id}
                    isAvailable={isValidThemeKey(theme.templateKey)}
                    onSelect={() => selectTheme(theme)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[#D8D7CF] bg-[#FAFAF8] p-8 text-center">
                <p className="text-[14px] font-medium text-[#333530]">No themes are available yet</p>
                <p className="mt-1 text-[12px] text-[#777870]">Please check back later or contact your administrator.</p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E1E0DA] bg-white p-5 shadow-[0_8px_28px_rgba(23,24,22,0.035)] sm:p-6">
            <div className="mb-5 flex items-start gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0F0EA] text-[11px] font-semibold text-[#55584A]">2</span>
              <div>
                <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-[#171816]">Refine the details</h2>
                <p className="mt-1 text-[12px] leading-5 text-[#777870]">Your accent color and typeface update across supported layouts.</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="appearance-color" className="mb-2 block text-[12px] font-semibold text-[#333530]">Accent color</label>
                <div className="flex items-center gap-2">
                  <input
                    aria-label="Choose accent color"
                    type="color"
                    value={hasValidColor ? primaryColor : DEFAULT_COLOR}
                    onChange={(event) => { setPrimaryColor(event.target.value); setSuccess('') }}
                    className="h-10 w-11 cursor-pointer rounded-lg border border-[#D8D7CF] bg-white p-1"
                  />
                  <input
                    id="appearance-color"
                    type="text"
                    value={primaryColor}
                    onChange={(event) => { setPrimaryColor(event.target.value); setSuccess('') }}
                    aria-invalid={!hasValidColor}
                    aria-describedby="color-help"
                    maxLength={7}
                    placeholder="#7C8066"
                    className={`h-10 w-full rounded-lg border bg-white px-3 font-mono text-[12px] uppercase text-[#333530] outline-none transition focus:border-[#7C8066] focus:ring-2 focus:ring-[#7C8066]/15 ${hasValidColor ? 'border-[#D8D7CF]' : 'border-[#C84444]'}`}
                  />
                </div>
                <p id="color-help" className={`mt-1.5 text-[11px] ${hasValidColor ? 'text-[#999994]' : 'text-[#A83636]'}`}>
                  {hasValidColor ? 'Use a hex value, or choose a curated color below.' : 'Enter a valid 6-digit hex value.'}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => { setPrimaryColor(preset.value); setSuccess('') }}
                      title={preset.name}
                      aria-label={`${preset.name} accent`}
                      aria-pressed={primaryColor.toLowerCase() === preset.value.toLowerCase()}
                      className={`h-7 w-7 rounded-full border-2 p-0.5 transition hover:scale-105 ${primaryColor.toLowerCase() === preset.value.toLowerCase() ? 'border-[#171816]' : 'border-transparent'}`}
                    >
                      <span className="block h-full w-full rounded-full border border-black/10" style={{ backgroundColor: preset.value }} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="appearance-font" className="mb-2 block text-[12px] font-semibold text-[#333530]">Typeface</label>
                <select
                  id="appearance-font"
                  value={font}
                  onChange={(event) => { setFont(event.target.value); setSuccess('') }}
                  className="h-10 w-full rounded-lg border border-[#D8D7CF] bg-white px-3 text-[13px] text-[#333530] outline-none transition focus:border-[#7C8066] focus:ring-2 focus:ring-[#7C8066]/15"
                >
                  {SUPPORTED_FONTS.map((supportedFont) => (
                    <option key={supportedFont} value={supportedFont}>{supportedFont}</option>
                  ))}
                </select>
                <p className="mt-2 text-[11px] leading-5 text-[#999994]">Preview the change on the right before applying it to your portfolio.</p>
                <div className="mt-3 rounded-lg bg-[#F7F7F4] px-3 py-2.5" style={{ fontFamily: font }}>
                  <p className="text-[14px] font-semibold text-[#333530]">A little type goes a long way.</p>
                  <p className="mt-0.5 text-[11px] text-[#777870]">Aa Bb Cc · 0123456789</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEDE8] pt-4">
              <p className="text-[11px] text-[#999994]">Changes are private until you save and publish.</p>
              <button
                type="button"
                onClick={discardChanges}
                disabled={!hasChanges || saving}
                className="rounded-lg px-3 py-2 text-[12px] font-medium text-[#66675F] transition hover:bg-[#F5F4EF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Discard changes
              </button>
            </div>
          </div>
        </section>

        <aside className="min-w-0 xl:sticky xl:top-6">
          <div className="overflow-hidden rounded-2xl border border-[#D8D7CF] bg-[#ECEBE5] shadow-[0_16px_48px_rgba(23,24,22,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D7CF] bg-white px-4 py-3.5 sm:px-5">
              <div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7C8066] opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#7C8066]" />
                  </span>
                  <h2 className="text-[13px] font-semibold text-[#171816]">Live preview</h2>
                  {hasChanges && <span className="rounded-full bg-[#FFF3D9] px-2 py-0.5 text-[10px] font-semibold text-[#795A1D]">Unsaved</span>}
                </div>
                <p className="mt-1 pl-4 text-[11px] text-[#777870]">
                  {selectedTheme?.name ?? 'Corporate Clean'}{selectedTheme ? ` · ${font}` : ''}
                </p>
              </div>
              <span className="rounded-md border border-[#E1E0DA] bg-[#FAFAF8] px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-[#777870]">Your content</span>
            </div>
            <div className="h-[min(74vh,820px)] min-h-130 overflow-y-auto overscroll-contain bg-white">
              {preview ? (
                <ThemeComponent data={preview} />
              ) : (
                <div className="flex h-full items-center justify-center p-8 text-center text-[13px] text-[#777870]">Preview is unavailable right now.</div>
              )}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-[#D8D7CF] bg-white px-4 py-2.5 text-[10px] text-[#999994] sm:px-5">
              <span>Scroll to explore the full page</span>
              <span>Changes are not live yet</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}