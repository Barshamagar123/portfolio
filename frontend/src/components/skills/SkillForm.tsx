
import { useEffect, useState } from 'react'
import type React from 'react'
import type { Skill } from '../../api/skills'

import {
  buttonStyles,
  inputStyles,
} from '../../styles/components'

import { radius, text } from '../../styles/theme'

interface Props {
  editingSkill: Skill | null
  categories: string[]
  levels: string[]
  saving: boolean
  onSubmit: (data: {
    name: string
    category: string
    level: string
  }) => Promise<void>
  onCancel: () => void
}

export default function SkillForm({
  editingSkill,
  categories,
  levels,
  saving,
  onSubmit,
  onCancel,
}: Props) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [level, setLevel] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    setName(editingSkill?.name || '')
    setCategory(editingSkill?.category || '')
    setLevel(editingSkill?.level || '')
    setError('')
  }, [editingSkill])

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (!name.trim()) {
      setError('Please enter a skill name.')
      return
    }

    try {
      setError('')

      await onSubmit({
        name: name.trim(),
        category: category.trim(),
        level: level.trim(),
      })
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Unable to save skill.'

      setError(errorMessage)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-6 border border-[#D8D7CF] bg-white p-6 md:p-8 ${radius.lg}`}
    >
      {/* Form Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={text.metaMono}>
            SKILL INFORMATION
          </span>

          <h2 className={`${text.h3} mt-2`}>
            {editingSkill ? 'Edit skill' : 'Add a new skill'}
          </h2>

          <p className={`${text.muted} mt-2`}>
            Add your technical expertise to your portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-xl text-[#777870] hover:text-[#171816]"
          aria-label="Close form"
        >
          ×
        </button>
      </div>

      {/* Skill Name */}
      <div className="space-y-2">
        <label
          htmlFor="skill-name"
          className={text.label}
        >
          Skill name <span className="text-[#C84444]">*</span>
        </label>

        <input
          id="skill-name"
          className={inputStyles.base}
          type="text"
          placeholder="e.g. React, Node.js, Python"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Category and Proficiency */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="skill-category"
            className={text.label}
          >
            Category
          </label>

          <input
            id="skill-category"
            className={inputStyles.base}
            list="skill-category-options"
            placeholder="e.g. Frontend Development"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <datalist id="skill-category-options">
            {categories.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>

          <p className={text.subtle}>
            Select an existing category or type a new one.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="skill-level"
            className={text.label}
          >
            Proficiency level
          </label>

          <input
            id="skill-level"
            className={inputStyles.base}
            list="skill-level-options"
            placeholder="e.g. Intermediate"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          />

          <datalist id="skill-level-options">
            {levels.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>

          <p className={text.subtle}>
            Select an existing level or enter a new one.
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-md border border-[#C84444]/30 bg-[#F7EBEB] px-4 py-3 text-sm text-[#C84444]">
          {error}
        </div>
      )}

      {/* Form Actions */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#D8D7CF] pt-5 sm:flex-row">
        <button
          type="button"
          onClick={onCancel}
          className={`${buttonStyles.secondary} ${buttonStyles.sizes.md}`}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className={`${buttonStyles.primary} ${buttonStyles.sizes.md}`}
        >
          {saving
            ? 'Saving...'
            : editingSkill
              ? 'Save changes'
              : 'Add skill'}
        </button>
      </div>
    </form>
  )
}
