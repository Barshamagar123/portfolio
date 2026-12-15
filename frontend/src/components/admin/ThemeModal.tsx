import { useEffect, useState } from 'react'
import {
  createTheme,
  updateTheme,
  type Theme,
  type CreateThemeInput,
} from '../../api/themes'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

interface Props {
  open: boolean
  editing: Theme | null
  onClose: () => void
  onSuccess: () => void
}

const EMPTY: CreateThemeInput = {
  name: '',
  templateKey: '',
  description: '',
  previewUrl: '',
  isDefault: false,
}

const TEMPLATE_OPTIONS = [
  ['minimal-light', 'Minimal Light'],
  ['minimal-dark', 'Minimal Dark'],
  ['modern-gradient', 'Modern Gradient'],
  ['corporate-clean', 'Corporate Clean'],
  ['creative-bold', 'Creative Bold'],
  ['elegant-serif', 'Elegant Serif'],
  ['neon-cyber', 'Neon Cyber'],
  ['pastel-soft', 'Pastel Soft'],
] as const

export default function ThemeModal({ open, editing, onClose, onSuccess }: Props) {
  const [form, setForm] = useState<CreateThemeInput>(EMPTY)
  const [isActive, setIsActive] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name,
        templateKey: editing.templateKey,
        description: editing.description || '',
        previewUrl: editing.previewUrl || '',
        isDefault: editing.isDefault,
      })
      setIsActive(editing.isActive)
    } else {
      setForm(EMPTY)
      setIsActive(true)
    }
    setError('')
  }, [editing, open])

  function update<K extends keyof CreateThemeInput>(key: K, value: CreateThemeInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function resetAndClose() {
    setForm(EMPTY)
    setError('')
    onClose()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.templateKey.trim()) {
      setError('Name and template key are required')
      return
    }
    setLoading(true)
    try {
      if (editing) {
        await updateTheme(editing.id, { ...form, isActive })
      } else {
        await createTheme(form)
      }
      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save theme')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171816]/70 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className={`w-full max-w-lg bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ink Black header */}
        <div className={`bg-[#171816] px-6 py-5 ${colors.textOnDark} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${radius.md} bg-[#7C8066]/20 flex items-center justify-center`}>
              <svg className="w-5 h-5 text-[#7C8066]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <div>
              <h2 className={`${fonts.heading} text-[18px] font-semibold`}>
                {editing ? 'Edit Theme' : 'Create New Theme'}
              </h2>
              <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066]`}>
                {editing ? 'Update theme details' : 'Register a new portfolio design'}
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] flex items-center justify-center ${motion.fast}`}
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {error && (
            <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              {error}
            </div>
          )}

          <div>
            <label className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Theme Name <span className="text-[#C84444]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Minimal Dark"
              className={inputStyles.base}
            />
          </div>

          <div>
            <label className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Template Key <span className="text-[#C84444]">*</span>
            </label>
            <select
              required
              value={form.templateKey}
              onChange={(e) => update('templateKey', e.target.value)}
              disabled={!!editing}
              className={`${inputStyles.base} font-mono disabled:bg-[#F5F4EF] disabled:text-[#999994] disabled:cursor-not-allowed`}
            >
              <option value="" disabled>Select a built-in portfolio layout</option>
              {editing && !TEMPLATE_OPTIONS.some(([key]) => key === editing.templateKey) && (
                <option value={editing.templateKey}>{editing.templateKey} · unsupported legacy layout</option>
              )}
              {TEMPLATE_OPTIONS.map(([key, label]) => (
                <option key={key} value={key}>{label} · {key}</option>
              ))}
            </select>
            <p className={`${fonts.mono} text-[11px] text-[#999994] mt-1.5`}>
              Only layouts with a built-in portfolio renderer can be offered to users. This key cannot be changed after creation.
            </p>
          </div>

          <div>
            <label className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Clean dark mode portfolio"
              className={inputStyles.base}
            />
          </div>

          <div>
            <label className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Preview Image URL
            </label>
            <input
              type="url"
              value={form.previewUrl}
              onChange={(e) => update('previewUrl', e.target.value)}
              placeholder="https://example.com/preview.png"
              className={inputStyles.base}
            />
          </div>

          <div className={`space-y-2 pt-2 border-t border-[#D8D7CF]`}>
            <label className="flex items-center gap-2.5 cursor-pointer pt-3">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) => update('isDefault', e.target.checked)}
                className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
              />
              <span className={`${fonts.body} text-[13px] text-[#171816]`}>
                Set as default theme for new users
              </span>
            </label>

            {editing && (
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
                />
                <span className={`${fonts.body} text-[13px] text-[#171816]`}>
                  Active (users can select this theme)
                </span>
              </label>
            )}
          </div>

          <div className={`flex gap-3 pt-4 border-t border-[#D8D7CF]`}>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 ${buttonStyles.primary}`}
            >
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Create Theme'}
            </button>
            <button
              type="button"
              onClick={resetAndClose}
              disabled={loading}
              className={buttonStyles.secondary}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}