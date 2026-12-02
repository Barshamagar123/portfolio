import { useState } from 'react'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

interface Props {
  open: boolean
  isCurrentlyPublished: boolean
  publicUrl: string | null
  canPublish: boolean
  missingForPublish: string[]
  onClose: () => void
  onConfirm: () => Promise<void>
}

export default function PublishModal({
  open,
  isCurrentlyPublished,
  publicUrl,
  canPublish,
  missingForPublish,
  onClose,
  onConfirm,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  const isBlocked = !isCurrentlyPublished && !canPublish

  async function handleConfirm() {
    setLoading(true)
    setError('')
    try {
      await onConfirm()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Action failed')
    } finally {
      setLoading(false)
    }
  }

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
        <div
          className={`px-6 py-5 ${
            isCurrentlyPublished ? 'bg-[#C84444]' : 'bg-[#171816]'
          } text-white`}
        >
          <h2 className={`${fonts.heading} text-[18px] font-semibold`}>
            {isCurrentlyPublished ? 'Unpublish Portfolio?' : 'Publish Portfolio?'}
          </h2>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider mt-1 opacity-80`}>
            {isCurrentlyPublished ? 'Your portfolio will go offline' : 'Your portfolio will go live'}
          </p>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              {error}
            </div>
          )}

          {/* Blocked state */}
          {isBlocked && (
            <div className={`bg-[#FCF3E5] border border-[#D99A32]/30 ${radius.md} p-4`}>
              <p className="text-[14px] font-semibold text-[#D99A32] mb-2">⚠ Cannot publish yet</p>
              <p className={`text-[12px] ${colors.textMuted} mb-2`}>Complete these first:</p>
              <ul className="space-y-1">
                {missingForPublish.map((item) => (
                  <li key={item} className={`text-[13px] ${colors.text} flex items-center gap-2`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D99A32]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Publish state */}
          {!isCurrentlyPublished && !isBlocked && publicUrl && (
            <>
              <p className={`text-[14px] ${colors.textMuted}`}>
                Your portfolio will be accessible at:
              </p>
              <div className={`bg-[#F5F4EF] ${radius.md} p-3 ${fonts.mono} text-[13px] ${colors.text} break-all`}>
                {window.location.origin}{publicUrl}
              </div>
              <p className={`text-[12px] ${colors.textSubtle}`}>
                Make sure your profile, skills, and projects are ready — this goes live immediately.
              </p>
            </>
          )}

          {/* Unpublish state */}
          {isCurrentlyPublished && (
            <p className={`text-[14px] ${colors.textMuted}`}>
              Visitors will no longer see your portfolio. You can republish anytime.
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleConfirm}
              disabled={loading || isBlocked}
              className={`flex-1 ${
                isCurrentlyPublished ? buttonStyles.danger : buttonStyles.primary
              } ${isBlocked ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading
                ? 'Processing...'
                : isCurrentlyPublished
                ? 'Unpublish'
                : 'Publish Now'}
            </button>
            <button onClick={onClose} disabled={loading} className={buttonStyles.secondary}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}