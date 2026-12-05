import type { FormEvent } from 'react'
import type { EducationPayload } from '../../../api/education'

interface Props {
  form: EducationPayload
  saving: boolean
  error: string
  onChange: <K extends keyof EducationPayload>(
    field: K,
    value: EducationPayload[K]
  ) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onCancel: () => void
}

export default function EducationForm({
  form,
  saving,
  error,
  onChange,
  onSubmit,
  onCancel,
}: Props) {
  const fieldClass =
    'w-full rounded-lg border border-[#D8D7CF] bg-white px-3 py-2.5 text-sm text-[#171816] outline-none transition focus:border-[#7C8066] focus:ring-2 focus:ring-[#7C8066]/10'

  const labelClass = 'mb-1.5 block text-sm font-medium text-[#34352F]'

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div>
        <label className={labelClass}>
          Institution <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.institution ?? ''}
          onChange={(event) => onChange('institution', event.target.value)}
          placeholder="e.g. Tribhuvan University"
          className={fieldClass}
          required
          maxLength={150}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Degree</label>
          <input
            type="text"
            value={form.degree ?? ''}
            onChange={(event) => onChange('degree', event.target.value)}
            placeholder="e.g. Bachelor's Degree"
            className={fieldClass}
            maxLength={150}
          />
        </div>

        <div>
          <label className={labelClass}>Field of study</label>
          <input
            type="text"
            value={form.fieldOfStudy ?? ''}
            onChange={(event) => onChange('fieldOfStudy', event.target.value)}
            placeholder="e.g. Information Technology"
            className={fieldClass}
            maxLength={150}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Year</label>
        <input
          type="text"
          value={form.year ?? ''}
          onChange={(event) => onChange('year', event.target.value)}
          placeholder="e.g. 2023 - 2027"
          className={fieldClass}
          maxLength={50}
        />
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-[#D8D7CF] p-3">
        <input
          id="education-current"
          type="checkbox"
          checked={form.isCurrent ?? false}
          onChange={(event) => onChange('isCurrent', event.target.checked)}
          className="mt-1 h-4 w-4 accent-[#7C8066]"
        />
        <label htmlFor="education-current" className="cursor-pointer">
          <span className="block text-sm font-medium text-[#171816]">
            I am currently studying here
          </span>
          <span className="mt-1 block text-xs text-[#77786F]">
            Select this if this is your current institution.
          </span>
        </label>
      </div>

      <div>
        <label className={labelClass}>Description</label>
        <textarea
          value={form.description ?? ''}
          onChange={(event) => onChange('description', event.target.value)}
          placeholder="Write a short description about your education..."
          rows={4}
          maxLength={1000}
          className={`${fieldClass} resize-y`}
        />
        <p className="mt-1 text-right text-xs text-[#77786F]">
          {(form.description ?? '').length}/1000
        </p>
      </div>

      <div className="flex justify-end gap-3 border-t border-[#E8E7E0] pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-lg border border-[#D8D7CF] px-4 py-2.5 text-sm font-medium text-[#34352F] transition hover:bg-[#F5F4EF] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving || !form.institution?.trim()}
          className="rounded-lg bg-[#171816] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#34352F] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save education'}
        </button>
      </div>
    </form>
  )
}