import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import {
  createEducation,
  updateEducation,
} from '../../../api/education'

import type {
  Education,
  EducationPayload,
} from '../../../api/education'

import EducationForm from './EducationForm'

interface Props {
  open: boolean
  editing: Education | null
  onClose: () => void
  onSuccess: () => void | Promise<void>
}

const initialForm: EducationPayload = {
  institution: '',
  degree: '',
  fieldOfStudy: '',
  year: '',
  isCurrent: false,
  description: '',
}

export default function EducationModal({
  open,
  editing,
  onClose,
  onSuccess,
}: Props) {
  const [form, setForm] = useState<EducationPayload>(initialForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return

    if (editing) {
      setForm({
        institution: editing.institution,
        degree: editing.degree ?? '',
        fieldOfStudy: editing.fieldOfStudy ?? '',
        year: editing.year ?? '',
        isCurrent: editing.isCurrent,
        description: editing.description ?? '',
      })
    } else {
      setForm(initialForm)
    }

    setError('')
  }, [open, editing])

  if (!open) return null

  function handleChange<K extends keyof EducationPayload>(
    field: K,
    value: EducationPayload[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!form.institution?.trim()) {
      setError('Institution name is required.')
      return
    }

    const payload: EducationPayload = {
      institution: form.institution.trim(),
      degree: form.degree?.trim() || null,
      fieldOfStudy: form.fieldOfStudy?.trim() || null,
      year: form.year?.trim() || null,
      isCurrent: Boolean(form.isCurrent),
      description: form.description?.trim() || null,
    }

    try {
      setSaving(true)
      setError('')

      if (editing) {
        await updateEducation(editing.id, payload)
      } else {
        await createEducation(payload)
      }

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
          : 'Something went wrong. Please try again.'

      setError(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose()
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F5F4EF] shadow-2xl">
        <div className="flex items-start justify-between border-b border-[#D8D7CF] px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-[#171816]">
              {editing ? 'Edit education' : 'Add education'}
            </h2>
            <p className="mt-1 text-sm text-[#77786F]">
              Add your academic background to your portfolio.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="rounded-lg px-2 py-1 text-xl text-[#77786F] hover:bg-[#EAE9E2] disabled:opacity-50"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <EducationForm
            form={form}
            saving={saving}
            error={error}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  )
}