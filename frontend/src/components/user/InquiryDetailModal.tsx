import { useState } from 'react'
import {
  markAsRead,
  markAsReplied,
  deleteInquiry,
  type Inquiry,
} from '../../api/userInquiries'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

interface Props {
  inquiry: Inquiry | null
  open: boolean
  onClose: () => void
  onUpdate: () => void
}

export default function InquiryDetailModal({ inquiry, open, onClose, onUpdate }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!open || !inquiry) return null

  async function handleMarkRead() {
    if (!inquiry) return
    setLoading(true)
    try {
      await markAsRead(inquiry.id)
      onUpdate()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleMarkReplied() {
    if (!inquiry) return
    setLoading(true)
    try {
      await markAsReplied(inquiry.id)
      onUpdate()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!inquiry) return
    if (!confirm('Delete this inquiry permanently?')) return

    setLoading(true)
    try {
      await deleteInquiry(inquiry.id)
      onUpdate()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed')
    } finally {
      setLoading(false)
    }
  }

  function handleReplyViaEmail() {
    if (!inquiry) return
    const subject = inquiry.projectType
      ? `Re: ${inquiry.projectType} inquiry`
      : 'Re: Your inquiry'
    window.location.href = `mailto:${inquiry.email}?subject=${encodeURIComponent(subject)}`
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171816]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-2xl bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#171816] px-6 py-5 text-[#F5F4EF] flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-lg bg-[#7C8066]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#7C8066] font-semibold text-[16px]">
                {inquiry.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0">
              <h2 className={`${fonts.heading} text-[18px] font-semibold truncate`}>
                {inquiry.name}
              </h2>
              <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066]`}>
                {new Date(inquiry.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] ${motion.fast} flex-shrink-0`}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              {error}
            </div>
          )}

          {/* Contact info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={`bg-[#F5F4EF] ${radius.md} p-3`}>
              <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textSubtle} mb-1`}>
                Email
              </p>
              <a
                href={`mailto:${inquiry.email}`}
                className={`text-[13px] ${colors.accent} hover:text-[#171816] truncate block`}
              >
                {inquiry.email}
              </a>
            </div>
            {inquiry.phone && (
              <div className={`bg-[#F5F4EF] ${radius.md} p-3`}>
                <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textSubtle} mb-1`}>
                  Phone
                </p>
                <a
                  href={`tel:${inquiry.phone}`}
                  className={`text-[13px] ${colors.accent} hover:text-[#171816] truncate block`}
                >
                  {inquiry.phone}
                </a>
              </div>
            )}
          </div>

          {inquiry.projectType && (
            <div>
              <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textSubtle} mb-1`}>
                Project Type
              </p>
              <span
                className={`inline-block text-[12px] px-2.5 py-1 ${radius.sm} bg-[#F5F4EF] ${colors.text} border border-[#D8D7CF]`}
              >
                {inquiry.projectType}
              </span>
            </div>
          )}

          {/* Message */}
          <div>
            <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textSubtle} mb-2`}>
              Message
            </p>
            <div className={`bg-[#F5F4EF] ${radius.md} p-4`}>
              <p className={`text-[14px] ${colors.text} leading-relaxed whitespace-pre-wrap`}>
                {inquiry.message}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center gap-3 flex-wrap">
            <span
              className={`text-[11px] px-2.5 py-1 ${radius.sm} ${
                inquiry.isRead
                  ? 'bg-[#F5F4EF] text-[#777870]'
                  : 'bg-[#7C8066]/20 text-[#7C8066]'
              } ${fonts.mono} uppercase tracking-wider`}
            >
              {inquiry.isRead ? 'Read' : 'Unread'}
            </span>
            {inquiry.isReplied && (
              <span className={`text-[11px] px-2.5 py-1 ${radius.sm} bg-[#E8F3EC] text-[#27804B] ${fonts.mono} uppercase tracking-wider`}>
                Replied
              </span>
            )}
          </div>
        </div>

        {/* Actions footer */}
        <div className="border-t border-[#D8D7CF] px-6 py-4 bg-[#F5F4EF]/50 flex flex-wrap gap-2">
          <button
            onClick={handleReplyViaEmail}
            className={`${buttonStyles.primary} flex-1 sm:flex-none`}
          >
            Reply via Email
          </button>
          {!inquiry.isReplied && (
            <button
              onClick={handleMarkReplied}
              disabled={loading}
              className={buttonStyles.secondary}
            >
              Mark as Replied
            </button>
          )}
          {!inquiry.isRead && (
            <button
              onClick={handleMarkRead}
              disabled={loading}
              className={buttonStyles.secondary}
            >
              Mark as Read
            </button>
          )}
          <button
            onClick={handleDelete}
            disabled={loading}
            className={`${buttonStyles.secondary} ml-auto text-[#C84444] border-[#C84444]/30 hover:bg-[#F7EBEB]`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}