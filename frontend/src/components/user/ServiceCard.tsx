import type { Service } from '../../api/userServices'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  service: Service
  index: number
  onEdit: () => void
  onDelete: () => void
  onToggleActive: () => void
}

export default function ServiceCard({
  service,
  index,
  onEdit,
  onDelete,
  onToggleActive,
}: Props) {
  return (
    <div
      className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 ${motion.base} hover:border-[#171816] ${
        !service.isActive ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-14 h-14 ${radius.md} bg-[#F5F4EF] flex items-center justify-center flex-shrink-0 overflow-hidden`}>
          {service.iconUrl ? (
            <img
              src={service.iconUrl}
              alt={service.title}
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <span className={`${fonts.mono} text-[16px] ${colors.accent}`}>
              {String(index + 1).padStart(2, '0')}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className={`${fonts.heading} text-[18px] font-semibold ${colors.text}`}>
              {service.title}
            </h3>
            {!service.isActive && (
              <span className={`text-[10px] px-2 py-0.5 ${radius.sm} bg-[#F5F4EF] ${colors.textMuted} ${fonts.mono} uppercase tracking-wider`}>
                Inactive
              </span>
            )}
          </div>
          {service.description && (
            <p className={`text-[14px] ${colors.textMuted} leading-relaxed line-clamp-2`}>
              {service.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={onToggleActive}
            className={`px-2.5 py-1.5 text-[11px] font-medium ${radius.sm} ${motion.fast} ${
              service.isActive
                ? `${colors.warning} hover:bg-[#FCF3E5]`
                : `${colors.success} hover:bg-[#E8F3EC]`
            }`}
            title={service.isActive ? 'Deactivate' : 'Activate'}
          >
            {service.isActive ? 'Hide' : 'Show'}
          </button>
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
    </div>
  )
}