import { useRef, useState } from 'react'
import { uploadServiceIcon } from '../../api/userServices'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

interface Props {
  serviceId: string | null   // null = service not created yet
  currentIconUrl: string | null
  onUploadSuccess: (url: string) => void
  onPendingFile?: (file: File) => void
}

const MAX_SIZE = 2 * 1024 * 1024   // 2MB
const ACCEPTED = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/svg+xml']

export default function ServiceIconUpload({
  serviceId,
  currentIconUrl,
  onUploadSuccess,
  onPendingFile,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(currentIconUrl)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)

  async function handleFile(file: File) {
    setError('')

    // Validate type
    if (!ACCEPTED.includes(file.type)) {
      setError('Only PNG, JPG, WEBP, or SVG allowed')
      return
    }
    // Validate size
    if (file.size > MAX_SIZE) {
      setError('File must be under 2MB')
      return
    }

    // Preview
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)

    // If no service yet → store pending file in parent, upload after create
    if (!serviceId) {
      onPendingFile?.(file)
      return
    }

    // Upload to Cloudinary
    setUploading(true)
    try {
      const data = await uploadServiceIcon(serviceId, file)
      setPreview(data.iconUrl)
      onUploadSuccess(data.iconUrl)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Upload failed')
      setPreview(currentIconUrl)
    } finally {
      setUploading(false)
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  function handleRemove() {
    setPreview(null)
    onUploadSuccess('')
  }

  return (
    <div>
      <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
        Icon
      </label>

      {/* Preview or dropzone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !preview && inputRef.current?.click()}
        className={`relative w-24 h-24 ${radius.md} border-2 border-dashed ${motion.fast} flex items-center justify-center ${
          dragOver
            ? 'border-[#7C8066] bg-[#F5F4EF]'
            : preview
            ? 'border-[#D8D7CF]'
            : 'border-[#D8D7CF] hover:border-[#171816] cursor-pointer bg-[#F5F4EF]'
        }`}
      >
        {uploading ? (
          <svg className="animate-spin w-6 h-6 text-[#7C8066]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        ) : preview ? (
          <>
            <img
              src={preview}
              alt="Service icon"
              className="w-full h-full object-contain p-2"
            />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleRemove() }}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#C84444] text-white flex items-center justify-center text-xs hover:bg-[#A83636]"
            >
              ×
            </button>
          </>
        ) : (
          <div className="text-center px-2">
            <svg className="w-6 h-6 mx-auto text-[#999994] mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className={`${fonts.mono} text-[9px] uppercase tracking-wider ${colors.textMuted}`}>
              Upload
            </p>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleFile(file)
          e.target.value = ''
        }}
        className="hidden"
      />

      {/* Replace button */}
      {preview && !uploading && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`mt-2 text-[11px] ${colors.accent} hover:text-[#171816] underline ${motion.fast}`}
        >
          Replace icon
        </button>
      )}

      {error && <p className={`text-[11px] ${colors.danger} mt-1.5`}>{error}</p>}
      <p className={`${fonts.mono} text-[10px] ${colors.textSubtle} mt-1.5`}>
        PNG, JPG, WEBP, SVG · Max 2MB · Or drag & drop
      </p>
    </div>
  )
}