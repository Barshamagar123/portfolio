
import type { FormEvent } from 'react'
import Input from '../../../ui/Input'
import Button from '../../../ui/Button'



export interface ExperienceFormData {
  company: string
  role: string
  startDate: string
  endDate: string
  description: string
  isCurrent: boolean
}

interface Props {
  form: ExperienceFormData
  saving: boolean
  error: string
  onChange: <K extends keyof ExperienceFormData>(
    field: K,
    value: ExperienceFormData[K]
  ) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onCancel: () => void
}

export default function ExperienceForm({
  form,
  saving,
  error,
  onChange,
  onSubmit,
  onCancel,
}: Props) {
  return (
    <form onSubmit={onSubmit} className="p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          id="company"
          label="Company name"
          placeholder="e.g. Google"
          value={form.company}
          onChange={(event) => onChange('company', event.target.value)}
          required
          requiredMark
        />

        <Input
          id="role"
          label="Job title / Role"
          placeholder="e.g. Frontend Developer"
          value={form.role}
          onChange={(event) => onChange('role', event.target.value)}
          required
          requiredMark
        />

        <Input
          id="startDate"
          label="Start date"
          type="date"
          value={form.startDate}
          onChange={(event) => onChange('startDate', event.target.value)}
        />

        <Input
          id="endDate"
          label="End date"
          type="date"
          value={form.endDate}
          onChange={(event) => onChange('endDate', event.target.value)}
          disabled={form.isCurrent}
        />
      </div>

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={form.isCurrent}
          onChange={(event) => onChange('isCurrent', event.target.checked)}
          className="w-4 h-4 accent-[#7C8066]"
        />

        <span className="text-sm text-[#171816]">
          I currently work here
        </span>
      </label>

      <div>
        <label
          htmlFor="description"
          className="block text-[13px] font-medium text-[#171816] mb-2"
        >
          Description
        </label>

        <textarea
          id="description"
          rows={5}
          value={form.description}
          onChange={(event) => onChange('description', event.target.value)}
          placeholder="Describe your responsibilities, achievements, and work..."
          className="w-full rounded-xl border border-[#D8D7CF] bg-white px-4 py-3 text-sm text-[#171816] outline-none focus:border-[#7C8066] focus:ring-2 focus:ring-[#7C8066]/10 resize-y"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-3 border-t border-[#D8D7CF]">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </Button>

        <Button type="submit" loading={saving}>
          Save Experience
        </Button>
      </div>
    </form>
  )
}
