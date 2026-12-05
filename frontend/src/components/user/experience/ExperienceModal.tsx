
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import {
  createExperience,
  updateExperience,
} from '../../../api/experience'

import type {
  Experience,
  ExperiencePayload,
} from '../../../api/experience'

import ExperienceForm from './ExperienceForm'
import type {
  ExperienceFormData,
} from './ExperienceForm'

interface Props {
  open: boolean
  isEditing: boolean
  experience: Experience | null
  onClose: () => void
  onSuccess: () => void | Promise<void>
}

const emptyForm: ExperienceFormData = {
  company: '',
  role: '',
  startDate: '',
  endDate: '',
  description: '',
  isCurrent: false,
}

export default function ExperienceModal({
  open,
  isEditing,
  experience,
  onClose,
  onSuccess,
}: Props) {
  const [form, setForm] = useState<ExperienceFormData>(emptyForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Populate form when adding or editing experience
  useEffect(() => {
    if (!open) return

    if (experience) {
      setForm({
        company: experience.company,
        role: experience.role,
        startDate: experience.startDate
          ? experience.startDate.slice(0, 10)
          : '',
        endDate: experience.endDate
          ? experience.endDate.slice(0, 10)
          : '',
        description: experience.description || '',
        isCurrent: experience.isCurrent,
      })
    } else {
      setForm(emptyForm)
    }

    setError('')
  }, [open, experience])

  // Handle form input changes
  function handleChange<K extends keyof ExperienceFormData>(
    field: K,
    value: ExperienceFormData[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === 'isCurrent' && value === true
        ? { endDate: '' }
        : {}),
    }))
  }

  // Submit experience
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setError('')

    if (!form.company.trim()) {
      setError('Company name is required.')
      return
    }

    if (!form.role.trim()) {
      setError('Job title is required.')
      return
    }

    if (
      form.startDate &&
      form.endDate &&
      new Date(form.endDate) < new Date(form.startDate)
    ) {
      setError('End date cannot be earlier than start date.')
      return
    }

    const payload: ExperiencePayload = {
      company: form.company.trim(),
      role: form.role.trim(),
      startDate: form.startDate || null,
      endDate: form.isCurrent ? null : form.endDate || null,
      description: form.description.trim() || null,
      isCurrent: form.isCurrent,
    }

    setSaving(true)

    try {
      if (isEditing && experience) {
        await updateExperience(experience.id, payload)
      } else {
        await createExperience(payload)
      }

      await onSuccess()
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Failed to save experience. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-xl">

        {/* MODAL HEADER */}
        <div className="flex items-center justify-between border-b border-[#D8D7CF] px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-[#171816]">
              {isEditing ? 'Edit Experience' : 'Add Experience'}
            </h2>

            <p className="mt-1 text-sm text-[#777870]">
              Add your professional work experience.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="text-2xl text-[#777870] hover:text-[#171816] disabled:opacity-50"
          >
            ×
          </button>
        </div>

        {/* EXPERIENCE FORM */}
        <ExperienceForm
          form={form}
          saving={saving}
          error={error}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />

      </div>
    </div>
  )
}
