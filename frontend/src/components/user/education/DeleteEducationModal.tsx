
import type { Education } from '../../../api/education'
import Button from '../../../ui/Button'
import { TrashIcon } from '../../../ui/Icons'

interface Props {
  education: Education | null
  deleting: boolean
  onCancel: () => void
  onConfirm: () => void
}

export default function DeleteEducationModal({
  education,
  deleting,
  onCancel,
  onConfirm,
}: Props) {
  if (!education) return null

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
      <div
        className="bg-[#F5F4EF] rounded-2xl w-full max-w-md p-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-education-title"
      >
        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
          <TrashIcon />
        </div>

        <h2
          id="delete-education-title"
          className="text-lg font-semibold text-[#171816]"
        >
          Delete education?
        </h2>

        <p className="text-sm text-[#777870] mt-2 leading-6">
          Are you sure you want to delete your education record from{' '}
          <strong className="text-[#171816]">
            {education.institution}
          </strong>
          ? This action cannot be undone.
        </p>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-7">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="danger"
            loading={deleting}
            onClick={onConfirm}
            leftIcon={<TrashIcon />}
          >
            Delete Education
          </Button>
        </div>
      </div>
    </div>
  )
}
