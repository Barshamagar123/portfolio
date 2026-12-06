import type { SocialLink } from '../../api/userSocial'

import { colors, fonts, radius, motion } from '../../styles/theme'
import PlatformIcon from './PlatfromIcon'

interface Props {
  link: SocialLink
  onEdit: () => void
  onDelete: () => void
}

export default function SocialLinkCard({ link, onEdit, onDelete }: Props) {
  const displayName = link.label || link.platform

  // Extract domain from URL for context
  let domain = ''
  try {
    domain = new URL(link.url).hostname.replace('www.', '')
  } catch {
    domain = link.url
  }

  return (
    <div
      className={`group bg-white ${radius.lg} border border-[#D8D7CF] p-5 ${motion.base} hover:border-[#171816] flex items-center gap-4`}
    >
      {/* Icon */}
      <div
        className={`w-12 h-12 ${radius.md} bg-[#F5F4EF] flex items-center justify-center flex-shrink-0`}
      >
        <PlatformIcon platform={link.platform} size={24} className="text-[#171816]" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h3 className={`${fonts.heading} text-[15px] font-semibold ${colors.text} truncate`}>
            {displayName}
          </h3>
          {link.label && (
            <span
              className={`text-[10px] px-1.5 py-0.5 ${radius.sm} bg-[#F5F4EF] ${colors.textMuted} ${fonts.mono} uppercase tracking-wider flex-shrink-0`}
            >
              {link.platform}
            </span>
          )}
        </div>
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-[13px] ${colors.accent} hover:text-[#171816] truncate block ${motion.fast}`}
        >
          {domain}
        </a>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-2.5 py-1.5 text-[11px] font-medium ${colors.textMuted} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
          title="Open link"
        >
          ↗
        </a>
        <button
          onClick={onEdit}
          className={`px-2.5 py-1.5 text-[11px] font-medium ${colors.accent} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className={`px-2.5 py-1.5 text-[11px] font-medium ${colors.danger} hover:bg-[#F7EBEB] ${radius.sm} ${motion.fast}`}
        >
          Delete
        </button>
      </div>
    </div>
  )
}