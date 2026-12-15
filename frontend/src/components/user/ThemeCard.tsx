import { useState } from 'react'
import type { Theme } from '../../api/userAppearance'

interface Props {
  theme: Theme
  isSelected: boolean
  isAvailable?: boolean
  onSelect: () => void
}

const PREVIEW_STYLE: Record<string, { canvas: string; ink: string; accent: string; shape: string }> = {
  'minimal-light': { canvas: '#F5F4EF', ink: '#171816', accent: '#7C8066', shape: 'rounded-full' },
  'minimal-dark': { canvas: '#171816', ink: '#F5F4EF', accent: '#A8B18A', shape: 'rounded' },
  'modern-gradient': { canvas: '#F1EEFF', ink: '#29204B', accent: '#8B5CF6', shape: 'rounded-2xl' },
  'corporate-clean': { canvas: '#EFF5FA', ink: '#1C3551', accent: '#3275A8', shape: 'rounded' },
  'creative-bold': { canvas: '#FFF0E8', ink: '#231C19', accent: '#F26430', shape: 'rounded-none' },
  'elegant-serif': { canvas: '#FAF7F0', ink: '#2A2419', accent: '#A56244', shape: 'rounded-full' },
  'neon-cyber': { canvas: '#0A0A0F', ink: '#E0E0E0', accent: '#00D991', shape: 'rounded' },
  'pastel-soft': { canvas: '#F9F1F4', ink: '#493643', accent: '#D68DA8', shape: 'rounded-2xl' },
}

function MiniPreview({ theme }: { theme: Theme }) {
  const style = PREVIEW_STYLE[theme.templateKey] ?? PREVIEW_STYLE['minimal-light']
  return (
    <div className="absolute inset-0 overflow-hidden p-3 sm:p-4" style={{ backgroundColor: style.canvas }} aria-hidden="true">
      <div className="mx-auto h-full max-w-65 overflow-hidden rounded-md border border-black/10 bg-white/70 p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="h-1 w-10 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.8 }} />
          <span className="h-1 w-8 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.22 }} />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <div className={`h-7 w-7 ${style.shape}`} style={{ backgroundColor: `${style.accent}30`, border: `1px solid ${style.accent}55` }} />
          <div className="flex-1 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.72 }} />
            <div className="h-1 w-1/2 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.24 }} />
          </div>
        </div>
        <div className="mt-3 h-1.5 w-4/5 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.78 }} />
        <div className="mt-1.5 h-1 w-full rounded-full" style={{ backgroundColor: style.ink, opacity: 0.2 }} />
        <div className="mt-1 h-1 w-2/3 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.2 }} />
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className={`h-9 ${style.shape}`} style={{ backgroundColor: `${style.accent}25` }} />
          <div className={`h-9 ${style.shape}`} style={{ backgroundColor: `${style.accent}45` }} />
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="h-1 w-7 rounded-full" style={{ backgroundColor: style.accent }} />
          <span className="h-1 w-5 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.2 }} />
          <span className="h-1 w-8 rounded-full" style={{ backgroundColor: style.ink, opacity: 0.2 }} />
        </div>
      </div>
    </div>
  )
}

export default function ThemeCard({ theme, isSelected, isAvailable = true, onSelect }: Props) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!isAvailable}
      aria-pressed={isSelected}
      className={`group relative w-full overflow-hidden rounded-xl border bg-white text-left transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C8066] focus-visible:ring-offset-2 ${
        isSelected
          ? 'border-[#171816] ring-2 ring-[#171816]/10'
          : 'border-[#E1E0DA] hover:-translate-y-0.5 hover:border-[#999994] hover:shadow-[0_8px_24px_rgba(23,24,22,0.08)]'
      } ${!isAvailable ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
    >
      <div className="relative aspect-[1.65/1] overflow-hidden bg-[#F5F4EF]">
        {theme.previewUrl && !imageFailed ? (
          <img
            src={theme.previewUrl}
            alt={`${theme.name} theme preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <MiniPreview theme={theme} />
        )}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-black/10 to-transparent" />

        {isSelected && (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#171816] px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
            </svg>
            Selected
          </span>
        )}
        {!isSelected && theme.isDefault && (
          <span className="absolute left-2.5 top-2.5 rounded-full border border-black/5 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#55584A] shadow-sm">
            Recommended
          </span>
        )}
        {!isAvailable && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-[#333530] px-2.5 py-1 text-[10px] font-semibold text-white">
            Coming soon
          </span>
        )}
      </div>

      <div className="flex items-start justify-between gap-3 p-3.5">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-semibold text-[#171816]">{theme.name}</h3>
          <p className="mt-1 line-clamp-2 min-h-8 text-[11px] leading-4 text-[#777870]">
            {theme.description || (isAvailable ? 'A thoughtfully designed portfolio layout.' : 'This layout is not available yet.')}
          </p>
        </div>
        <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${isSelected ? 'border-[#171816] bg-[#171816]' : 'border-[#C9C8C0] bg-white'}`} aria-hidden="true">
          {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
        </span>
      </div>
    </button>
  )
}
