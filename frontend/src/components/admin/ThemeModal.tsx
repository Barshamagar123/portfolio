import { useEffect, useState } from 'react'
import {
  createTheme,
  updateTheme,
  type Theme,
  type CreateThemeInput,
} from '../../api/themes'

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">
                {editing ? 'Edit Theme' : 'Create New Theme'}
              </h2>
              <p className="text-xs text-indigo-100">
                {editing ? 'Update theme details' : 'Register a new portfolio design'}
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center"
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
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Theme Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Minimal Dark"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Template Key <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={form.templateKey}
              onChange={(e) => update('templateKey', e.target.value)}
              placeholder="minimal-dark"
              disabled={!!editing}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-500"
            />
            <p className="text-xs text-slate-500 mt-1.5">
              Unique identifier (a-z, 0-9, dashes). Cannot be changed after creation.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Clean dark mode portfolio"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Preview Image URL
            </label>
            <input
              type="url"
              value={form.previewUrl}
              onChange={(e) => update('previewUrl', e.target.value)}
              placeholder="https://example.com/preview.png"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={(e) => update('isDefault', e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-700">
                Set as default theme for new users
              </span>
            </label>

            {editing && (
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm text-slate-700">
                  Active (users can select this theme)
                </span>
              </label>
            )}
          </div>

          <div className="flex gap-3 pt-3 border-t border-slate-100">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 disabled:opacity-60 transition-all"
            >
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Create Theme'}
            </button>
            <button
              type="button"
              onClick={resetAndClose}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}