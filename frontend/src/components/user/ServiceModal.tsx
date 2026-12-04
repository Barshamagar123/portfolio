import { useEffect, useRef, useState } from 'react'
import {
  createService,
  updateService,
  uploadServiceIcon,
  type Service,
  type ServiceInput,
} from '../../api/userServices'
import ServiceIconUpload from './ServiceIconUpload'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

interface Props {
  open: boolean
  editing: Service | null
  onClose: () => void
  onSuccess: () => void
}

const EMPTY: ServiceInput = {
  title: '',
  description: '',
  isActive: true,
}

export default function ServiceModal({ open, editing, onClose, onSuccess }: Props) {
  const [form, setForm] = useState<ServiceInput>(EMPTY)
  const [iconUrl, setIconUrl] = useState<string | null>(null)
  const [pendingIconFile, setPendingIconFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title,
        description: editing.description || '',
        isActive: editing.isActive,
      })
      setIconUrl(editing.iconUrl || null)
    } else {
      setForm(EMPTY)
      setIconUrl(null)
    }
    setPendingIconFile(null)
    setError('')
  }, [editing, open])

  function update<K extends keyof ServiceInput>(key: K, value: ServiceInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Service title is required')
      return
    }
    setLoading(true)
    setError('')

    try {
      let serviceId = editing?.id

      if (editing) {
        await updateService(editing.id, form)
      } else {
        const created = await createService(form)
        serviceId = created.id
      }

      // Upload pending icon (if user dropped file before creating)
      if (pendingIconFile && serviceId) {
        try {
          await uploadServiceIcon(serviceId, pendingIconFile)
        } catch {
          // ignore — service created successfully, icon upload failed silently
        }
      }

      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save service')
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
        className={`w-full max-w-lg bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#171816] px-6 py-5 text-[#F5F4EF] flex items-center justify-between">
          <div>
            <h2 className={`${fonts.heading} text-[18px] font-semibold`}>
              {editing ? 'Edit Service' : 'Add Service'}
            </h2>
            <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066] mt-1`}>
              {editing ? 'Update offering details' : 'What do you offer?'}
            </p>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] ${motion.fast}`}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {error && (
            <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              {error}
            </div>
          )}

          {/* Title */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Service Title <span className="text-[#C84444]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="Website Development"
              className={inputStyles.base}
            />
          </div>

          {/* Description */}
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => update('description', e.target.value)}
              placeholder="Custom responsive websites built with React and Next.js."
              className={inputStyles.base}
            />
            <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-1.5`}>
              {form.description?.length || 0}/1000
            </p>
          </div>

          {/* Icon upload */}
          <ServiceIconUpload
            serviceId={editing?.id || null}
            currentIconUrl={iconUrl}
            onUploadSuccess={(url) => setIconUrl(url || null)}
            onPendingFile={(file) => setPendingIconFile(file)}
          />

          {/* Active toggle */}
          <label className="flex items-center gap-2.5 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => update('isActive', e.target.checked)}
              className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
            />
            <span className={`text-[13px] ${colors.text}`}>
              Active (visible on portfolio)
            </span>
          </label>

          {/* Actions */}
          <div className={`flex gap-3 pt-3 border-t border-[#D8D7CF]`}>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 ${buttonStyles.primary}`}
            >
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Add Service'}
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