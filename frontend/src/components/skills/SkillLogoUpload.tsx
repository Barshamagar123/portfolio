import { useRef, useState } from 'react'
import { buttonStyles } from '../../styles/components'
import { motion, radius, text } from '../../styles/theme'

interface Props {
  logoUrl: string | null
  skillName: string
  onUpload: (file: File) => Promise<void>
  onDelete: () => Promise<void>
}

export default function SkillLogoUpload({
  logoUrl,
  skillName,
  onUpload,
  onDelete,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const handleUpload = async (file?: File) => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5 MB.')
      return
    }

    try {
      setUploading(true)
      setError('')
      await onUpload(file)
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Failed to upload logo.'
      )
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  const handleDelete = async () => {
    try {
      setUploading(true)
      setError('')
      await onDelete()
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Failed to remove logo.'
      )
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-3">
      <div
        className={`relative flex h-16 w-16 items-center justify-center overflow-hidden border border-[#D8D7CF] bg-[#F5F4EF] ${radius.lg}`}
      >
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={`${skillName} logo`}
            className="h-full w-full object-contain p-2"
          />
        ) : (
          <span className="text-2xl font-semibold text-[#7C8066]">
            {skillName.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          hidden
          onChange={(e) => handleUpload(e.target.files?.[0])}
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className={`${buttonStyles.secondary} ${buttonStyles.sizes.sm}`}
        >
          {uploading
            ? 'Uploading...'
            : logoUrl
              ? 'Change logo'
              : 'Upload logo'}
        </button>

        {logoUrl && (
          <button
            type="button"
            disabled={uploading}
            onClick={handleDelete}
            className={`${buttonStyles.ghost} ${buttonStyles.sizes.sm} text-[#C84444]`}
          >
            Remove
          </button>
        )}
      </div>

      <p className={text.subtle}>
        PNG, JPG, SVG or WebP · Maximum 5 MB
      </p>

      {error && (
        <p className="text-xs text-[#C84444]">{error}</p>
      )}
    </div>
  )
}