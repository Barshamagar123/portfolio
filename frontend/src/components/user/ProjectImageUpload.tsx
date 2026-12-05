import { useRef, useState } from 'react'
import { uploadCoverImage } from '../../api/userProjects'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  projectId: string | null
  currentUrl: string | null
  onUploadSuccess: (url: string) => void
  onPendingFile?: (file: File) => void
}

const ACCEPTED = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
const MAX_SIZE = 5 * 1024 * 1024

export default function ProjectImageUpload({
  projectId,
  currentUrl,
  onUploadSuccess,
  onPendingFile,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(currentUrl)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [dragOver, setDragOver] = useState(false)

  async function handleFile(file: File) {
    setError('')
    if (!ACCEPTED.includes(file.type)) {
      setError('Only PNG, JPG, WEBP allowed')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('File must be under 5MB')
      return
    }

    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)

    if (!projectId) {
      onPendingFile?.(file)
      return
    }

    setUploading(true)
    try {
      const data = await uploadCoverImage(projectId, file)
      setPreview(data.imageUrl)
      onUploadSuccess(data.imageUrl)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Upload failed')
      setPreview(currentUrl)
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

  return (
    <div>
      <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
        Cover Image
      </label>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !preview && inputRef.current?.click()}
        className={`relative w-full h-48 ${radius.md} border-2 border-dashed ${motion.fast} overflow-hidden flex items-center justify-center ${
          dragOver
            ? 'border-[#7C8066] bg-[#F5F4EF]'
            : preview
            ? 'border-[#D8D7CF]'
            : 'border-[#D8D7CF] hover:border-[#171816] cursor-pointer bg-[#F5F4EF]'
        }`}
      >
        {uploading ? (
          <svg className="animate-spin w-8 h-8 text-[#7C8066]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
        ) : preview ? (
          <>
            <img src={preview} alt="Cover" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setPreview(null)
                onUploadSuccess('')
              }}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#C84444] text-white flex items-center justify-center text-sm hover:bg-[#A83636]"
            >
              ×
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); inputRef.current?.click() }}
              className="absolute bottom-2 right-2 px-3 py-1.5 bg-white/90 backdrop-blur text-[12px] font-medium rounded"
            >
              Replace
            </button>
          </>
        ) : (
          <div className="text-center px-4">
            <svg className="w-10 h-10 mx-auto text-[#999994] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className={`text-[13px] ${colors.text} font-medium`}>
              Click or drag to upload
            </p>
            <p className={`${fonts.mono} text-[10px] ${colors.textMuted} mt-1`}>
              PNG, JPG, WEBP · Max 5MB · 1200×750 recommended
            </p>
          </div>
        )}
      </div>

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

      {error && <p className={`text-[11px] ${colors.danger} mt-1.5`}>{error}</p>}
    </div>
  )
}