import type { Theme } from '../../api/userAppearance'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  theme: Theme
  isSelected: boolean
  onSelect: () => void
}

export default function ThemeCard({ theme, isSelected, onSelect }: Props) {
  return (
    <div
      className={`group bg-white ${radius.lg} border overflow-hidden ${motion.base} cursor-pointer ${
        isSelected
          ? 'border-[#171816] ring-2 ring-[#171816]/10'
          : 'border-[#D8D7CF] hover:border-[#171816]'
      }`}
      onClick={onSelect}
    >
      {/* Preview */}
      <div className="relative aspect-video bg-[#F5F4EF] overflow-hidden">
        {theme.previewUrl ? (
          <img
            src={theme.previewUrl}
            alt={theme.name}
            className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-[1.02]"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div
                className={`w-16 h-16 mx-auto mb-2 ${radius.md} bg-white border border-[#D8D7CF] flex items-center justify-center`}
              >
                <svg className={`w-8 h-8 ${colors.textSubtle}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className={`${fonts.mono} text-[11px] ${colors.textMuted}`}>
                {theme.templateKey}
              </p>
            </div>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1.5">
          {isSelected && (
            <span className={`px-2 py-1 ${radius.sm} bg-[#171816] text-white text-[10px] font-bold uppercase tracking-wide flex items-center gap-1`}>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Selected
            </span>
          )}
          {theme.isDefault && !isSelected && (
            <span className={`px-2 py-1 ${radius.sm} bg-[#7C8066] text-white text-[10px] font-bold uppercase tracking-wide`}>
              Default
            </span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className={`${fonts.heading} text-[16px] font-semibold ${colors.text}`}>
          {theme.name}
        </h3>
        {theme.description && (
          <p className={`text-[12px] ${colors.textMuted} mt-1 line-clamp-2`}>
            {theme.description}
          </p>
        )}
      </div>
    </div>
  )
}