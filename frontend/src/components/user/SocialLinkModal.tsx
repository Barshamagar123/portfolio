import { useEffect, useState } from 'react'
import {
  createSocialLink,
  updateSocialLink,
  getPlatformSuggestions,
  type SocialLink,
  type SocialLinkInput,
} from '../../api/userSocial'

import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'
import PlatformIcon from './PlatfromIcon'

interface Props {
  open: boolean
  editing: SocialLink | null
  onClose: () => void
  onSuccess: () => void
}

const EMPTY: SocialLinkInput = {
  platform: '',
  url: '',
  label: '',
}

export default function SocialLinkModal({ open, editing, onClose, onSuccess }: Props) {
  const [form, setForm] = useState<SocialLinkInput>(EMPTY)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return

    getPlatformSuggestions().then((d) => setSuggestions(d.platforms)).catch(() => {})

    if (editing) {
      setForm({
        platform: editing.platform,
        url: editing.url,
        label: editing.label || '',
      })
    } else {
      setForm(EMPTY)
    }
    setError('')
  }, [editing, open])

  function update<K extends keyof SocialLinkInput>(key: K, value: SocialLinkInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.platform.trim()) {
      setError('Platform is required')
      return
    }
    if (!form.url.trim()) {
      setError('URL is required')
      return
    }
    setLoading(true)
    setError('')

    try {
      if (editing) {
        await updateSocialLink(editing.id, form)
      } else {
        await createSocialLink(form)
      }
      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save link')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171816]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#171816] px-6 py-5 text-[#F5F4EF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {form.platform && (
              <div className={`w-10 h-10 ${radius.md} bg-[#333530] flex items-center justify-center`}>
                <PlatformIcon platform={form.platform} size={20} className="text-[#7C8066]" />
              </div>
            )}
            <div>
              <h2 className={`${fonts.heading} text-[18px] font-semibold`}>
                {editing ? 'Edit Link' : 'Add Social Link'}
              </h2>
              <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066] mt-1`}>
                Connect your profiles
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] ${motion.fast}`}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              {error}
            </div>
          )}

          {/* Platform */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Platform <span className="text-[#C84444]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.platform}
              onChange={(e) => update('platform', e.target.value)}
              placeholder="GitHub"
              className={inputStyles.base}
            />

            {/* Suggestions */}
            {suggestions.length > 0 && !editing && (
              <div className="mt-2">
                <p className={`text-[11px] ${colors.textSubtle} mb-1.5`}>
                  Popular platforms
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.slice(0, 10).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => update('platform', p)}
                      className={`flex items-center gap-1.5 text-[11px] px-2 py-1 ${radius.sm} border ${motion.fast} ${
                        form.platform === p
                          ? 'bg-[#171816] text-white border-[#171816]'
                          : 'bg-white text-[#777870] border-[#D8D7CF] hover:border-[#171816]'
                      }`}
                    >
                      <PlatformIcon platform={p} size={12} />
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* URL */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Profile URL <span className="text-[#C84444]">*</span>
            </label>
            <input
              type="url"
              required
              value={form.url}
              onChange={(e) => update('url', e.target.value)}
              placeholder="https://github.com/username"
              className={inputStyles.base}
            />
            <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-1.5`}>
              Must start with http:// or https://
            </p>
          </div>

          {/* Custom Label (optional) */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Custom Label (optional)
            </label>
            <input
              type="text"
              value={form.label}
              onChange={(e) => update('label', e.target.value)}
              placeholder="e.g. My Dev Blog"
              className={inputStyles.base}
            />
            <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-1.5`}>
              Shown instead of platform name on portfolio
            </p>
          </div>

          {/* Actions */}
          <div className={`flex gap-3 pt-3 border-t border-[#D8D7CF]`}>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 ${buttonStyles.primary}`}
            >
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Add Link'}
            </button>
            <button
              type="button"
              onClick={onClose}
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