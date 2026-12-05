
import type { FormEvent } from 'react'

import ExperienceForm from './ExperienceForm'
import type { ExperienceFormData } from './ExperienceForm'

interface Props {
  open: boolean
  isEditing: boolean
  form: ExperienceFormData
  saving: boolean
  error: string
  onChange: <K extends keyof ExperienceFormData>(
    field: K,
    value: ExperienceFormData[K]
  ) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onClose: () => void
}

export default function ExperienceModal({
  open,
  isEditing,
  form,
  saving,
  error,
  onChange,
  onSubmit,
  onClose,
}: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div
        className="bg-[#F5F4EF] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
      >
        <div className="flex items-start justify-between p-6 border-b border-[#D8D7CF]">
          <div>
            <h2
              id="experience-modal-title"
              className="text-xl font-semibold text-[#171816]"
            >
              {isEditing ? 'Edit experience' : 'Add experience'}
            </h2>

            <p className="text-sm text-[#777870] mt-1">
              Enter the details of your work experience.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="text-[#777870] hover:text-[#171816] text-2xl leading-none disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <ExperienceForm
          form={form}
          saving={saving}
          error={error}
          onChange={onChange}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </div>
    </div>
  )
}
