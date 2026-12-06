import type { Inquiry } from '../../api/userInquiries'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  inquiry: Inquiry
  onClick: () => void
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMin = Math.floor(diffMs / 60000)
  const diffHr = Math.floor(diffMs / 3600000)
  const diffDay = Math.floor(diffMs / 86400000)

  if (diffMin < 1) return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  if (diffHr < 24) return `${diffHr}h ago`
  if (diffDay < 7) return `${diffDay}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function InquiryCard({ inquiry, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={`group bg-white ${radius.lg} border ${
        !inquiry.isRead ? 'border-[#7C8066]/40 bg-[#F5F4EF]/30' : 'border-[#D8D7CF]'
      } p-5 ${motion.base} hover:border-[#171816] cursor-pointer`}
    >
      <div className="flex items-start gap-4">
        {/* Unread dot / avatar */}
        <div className="relative flex-shrink-0">
          <div
            className={`w-11 h-11 ${radius.md} ${
              !inquiry.isRead ? 'bg-[#171816] text-[#F5F4EF]' : 'bg-[#F5F4EF] text-[#171816]'
            } flex items-center justify-center font-semibold text-[15px]`}
          >
            {inquiry.name.charAt(0).toUpperCase()}
          </div>
          {!inquiry.isRead && (
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#7C8066] border-2 border-white" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-1">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3
                  className={`${fonts.heading} text-[16px] ${
                    !inquiry.isRead ? 'font-semibold' : 'font-medium'
                  } ${colors.text} truncate`}
                >
                  {inquiry.name}
                </h3>
                {inquiry.isReplied && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 ${radius.sm} bg-[#E8F3EC] text-[#27804B] ${fonts.mono} uppercase tracking-wider`}
                  >
                    Replied
                  </span>
                )}
                {inquiry.projectType && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 ${radius.sm} bg-[#F5F4EF] ${colors.textMuted} ${fonts.mono} uppercase tracking-wider`}
                  >
                    {inquiry.projectType}
                  </span>
                )}
              </div>
              <p className={`text-[12px] ${colors.textMuted} mt-0.5`}>
                {inquiry.email}
                {inquiry.phone && <span className="ml-2">· {inquiry.phone}</span>}
              </p>
            </div>
            <span className={`${fonts.mono} text-[11px] ${colors.textSubtle} flex-shrink-0`}>
              {formatTimeAgo(inquiry.createdAt)}
            </span>
          </div>

          <p
            className={`text-[13px] ${
              !inquiry.isRead ? 'text-[#333530]' : colors.textMuted
            } line-clamp-2 mt-2 leading-relaxed`}
          >
            {inquiry.message}
          </p>
        </div>

        {/* Arrow */}
        <div className={`flex-shrink-0 self-center ${colors.textSubtle} group-hover:text-[#171816] ${motion.fast}`}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  )
}