
import { useRef, useState } from 'react'
import type React from 'react'

import { buttonStyles } from '../../styles/components'
import { radius, text } from '../../styles/theme'

interface Props {
  logoUrl: string | null
  skillName: string
  onUpload: (file: File) => Promise<void>
  onDelete: () => Promise<void>
}

const MAX_FILE_SIZE = 5 * 1024 * 1024

const ALLOWED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
]

export default function SkillLogoUpload({
  logoUrl,
  skillName,
  onUpload,
  onDelete,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // ============================================
  // UPLOAD LOGO
  // ============================================

  const handleUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) return

    setError('')
    setSuccess('')

    // Validate image format
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError(
        'Unsupported image format. Please select a PNG, JPG, or WebP image.'
      )
      event.target.value = ''
      return
    }

    // Validate image size
    if (file.size > MAX_FILE_SIZE) {
      setError(
        'Your image is too large. Maximum file size is 5 MB. Please choose a smaller image.'
      )
      event.target.value = ''
      return
    }

    try {
      setUploading(true)

      await onUpload(file)

      setSuccess(
        `${skillName} logo uploaded successfully!`
      )
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to upload logo. Please try again.'

      setError(message)
    } finally {
      setUploading(false)

      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  // ============================================
  // DELETE LOGO
  // ============================================

  const handleDelete = async () => {
    try {
      setUploading(true)
      setError('')
      setSuccess('')

      await onDelete()

      setSuccess('Logo removed successfully!')
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to remove logo. Please try again.'

      setError(message)
    } finally {
      setUploading(false)
    }
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="space-y-3">

      {/* LOGO PREVIEW */}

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

      {/* UPLOAD AND REMOVE BUTTONS */}

      <div className="flex flex-wrap gap-2">

        <input
          ref={inputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
          hidden
          disabled={uploading}
          onChange={handleUpload}
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => {
            setError('')
            setSuccess('')
            inputRef.current?.click()
          }}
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
            {uploading ? 'Please wait...' : 'Remove'}
          </button>
        )}
      </div>

      {/* UPLOAD INSTRUCTIONS */}

      <p className={text.subtle}>
        PNG, JPG or WebP · Maximum 5 MB
      </p>

      {/* ERROR MESSAGE */}

      {error && (
        <p
          className="text-xs text-[#C84444]"
          role="alert"
        >
          {error}
        </p>
      )}

      {/* SUCCESS MESSAGE */}

      {success && (
        <p
          className="text-xs font-medium text-green-700"
          role="status"
        >
          {success}
        </p>
      )}

    </div>
  )
}
