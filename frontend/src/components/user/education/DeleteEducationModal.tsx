
import { useState } from 'react'
import { deleteEducation } from '../../../api/education'
import type { Education } from '../../../api/education'

interface Props {
  open: boolean
  education: Education | null
  onClose: () => void
  onSuccess: () => void | Promise<void>
}

export default function DeleteEducationModal({
  open,
  education,
  onClose,
  onSuccess,
}: Props) {
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  if (!open || education === null) return null

  // TypeScript now knows selectedEducation is not null
  const selectedEducation = education

  async function handleDelete() {
    try {
      setDeleting(true)
      setError('')

      await deleteEducation(selectedEducation.id)
      await onSuccess()
    } catch (err: unknown) {
      const message =
        typeof err === 'object' &&
        err !== null &&
        'response' in err &&
        typeof err.response === 'object' &&
        err.response !== null &&
        'data' in err.response &&
        typeof err.response.data === 'object' &&
        err.response.data !== null &&
        'error' in err.response.data
          ? String(err.response.data.error)
          : 'Unable to delete this education record. Please try again.'

      setError(message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !deleting) {
          onClose()
        }
      }}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
          !
        </div>

        <h2 className="mt-4 text-lg font-semibold text-[#171816]">
          Delete education?
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#77786F]">
          Are you sure you want to delete{' '}
          <strong className="text-[#34352F]">
            {selectedEducation.institution}
          </strong>
          ? This action cannot be undone.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="rounded-lg border border-[#D8D7CF] px-4 py-2.5 text-sm font-medium text-[#34352F] transition hover:bg-[#F5F4EF] disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting ? 'Deleting...' : 'Delete education'}
          </button>
        </div>
      </div>
    </div>
  )
}
