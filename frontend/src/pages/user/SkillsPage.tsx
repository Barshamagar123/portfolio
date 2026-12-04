
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  getSkills,
  getSkillOptions,
  createSkill,
  updateSkill,
  deleteSkill,
  uploadSkillLogo,
  deleteSkillLogo,
} from '../../api/skills'

import type { Skill, SkillOptions } from '../../api/skills'

import SkillForm from '../../components/skills/SkillForm'
import SkillsList from '../../components/skills/SkillsList'

import {
  buttonStyles,
  inputStyles,
  cardStyles,
} from '../../styles/components'

import { text } from '../../styles/theme'

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])

  const [options, setOptions] = useState<SkillOptions>({
    categories: [],
    levels: [],
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [showForm, setShowForm] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)

  // DELETE MODAL STATE
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [skillToDelete, setSkillToDelete] = useState<Skill | null>(null)
  const [deleting, setDeleting] = useState(false)

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // LOAD SKILLS AND OPTIONS
  const loadSkills = useCallback(async () => {
    try {
      setError('')

      const [skillsData, optionsData] = await Promise.all([
        getSkills(),
        getSkillOptions(),
      ])

      setSkills(skillsData)
      setOptions(optionsData)
    } catch (err) {
      console.error('Failed to load skills:', err)
      setError('Unable to load skills. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSkills()
  }, [loadSkills])

  // OPEN ADD SKILL MODAL
  const handleAddSkill = () => {
    setEditingSkill(null)
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  // OPEN EDIT SKILL MODAL
  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill)
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  // CLOSE ADD / EDIT MODAL
  const handleCancel = () => {
    if (saving) return

    setShowForm(false)
    setEditingSkill(null)
    setError('')
  }

  // CREATE OR UPDATE SKILL
  const handleSubmit = async (data: {
    name: string
    category: string
    level: string
  }) => {
    try {
      setSaving(true)
      setError('')
      setSuccess('')

      if (editingSkill) {
        await updateSkill(editingSkill.id, {
          name: data.name,
          category: data.category || null,
          level: data.level || null,
        })

        setSuccess('Skill updated successfully.')
      } else {
        await createSkill({
          name: data.name,
          category: data.category || null,
          level: data.level || null,
        })

        setSuccess('Skill added successfully.')
      }

      setShowForm(false)
      setEditingSkill(null)

      await loadSkills()
    } catch (err: any) {
      console.error('Failed to save skill:', err)

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to save skill. Please try again.'
      )

      throw err
    } finally {
      setSaving(false)
    }
  }

  // OPEN DELETE CONFIRMATION MODAL
  const handleDelete = (skill: Skill) => {
    setSkillToDelete(skill)
    setError('')
    setSuccess('')
    setDeleteModalOpen(true)
  }

  // CLOSE DELETE CONFIRMATION MODAL
  const handleCancelDelete = () => {
    if (deleting) return

    setDeleteModalOpen(false)
    setSkillToDelete(null)
  }

  // CONFIRM DELETE SKILL
  const confirmDelete = async () => {
    if (!skillToDelete || deleting) return

    try {
      setDeleting(true)
      setError('')
      setSuccess('')

      await deleteSkill(skillToDelete.id)

      setSkills((previous) =>
        previous.filter((item) => item.id !== skillToDelete.id)
      )

      setSuccess(`${skillToDelete.name} deleted successfully.`)

      setDeleteModalOpen(false)
      setSkillToDelete(null)
    } catch (err: any) {
      console.error('Failed to delete skill:', err)

      setError(
        err.response?.data?.message ||
        'Unable to delete skill. Please try again.'
      )
    } finally {
      setDeleting(false)
    }
  }

  // UPLOAD SKILL LOGO
  const handleUploadLogo = async (
    skillId: string,
    file: File
  ) => {
    try {
      const updatedSkill = await uploadSkillLogo(skillId, file)

      setSkills((previous) =>
        previous.map((skill) =>
          skill.id === skillId ? updatedSkill : skill
        )
      )

      setSuccess('Skill logo uploaded successfully.')
    } catch (err: any) {
      console.error('Logo upload failed:', err)

      setError(
        err.response?.data?.message ||
        'Unable to upload skill logo.'
      )

      throw err
    }
  }

  // DELETE SKILL LOGO
  const handleDeleteLogo = async (skillId: string) => {
    try {
      await deleteSkillLogo(skillId)

      setSkills((previous) =>
        previous.map((skill) =>
          skill.id === skillId
            ? {
                ...skill,
                logoUrl: null,
                logoPublicId: null,
              }
            : skill
        )
      )

      setSuccess('Skill logo removed successfully.')
    } catch (err: any) {
      console.error('Logo deletion failed:', err)

      setError(
        err.response?.data?.message ||
        'Unable to remove skill logo.'
      )

      throw err
    }
  }

  // FILTER SKILLS
  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        (skill.category || '')
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'all' ||
        skill.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [skills, search, selectedCategory])

  // SUMMARY DATA
  const totalSkills = skills.length

  const totalCategories = new Set(
    skills
      .map((skill) => skill.category)
      .filter(Boolean)
  ).size

  const skillsWithLogos = skills.filter(
    (skill) => Boolean(skill.logoUrl)
  ).length

  return (
    <div className="min-h-screen space-y-8 bg-[#F5F4EF] p-4 md:p-8">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <span className={text.metaMono}>
            PORTFOLIO MANAGEMENT
          </span>

          <h1 className={`${text.h1} mt-2`}>
            My Skills
          </h1>

          <p className={`${text.muted} mt-2`}>
            Manage your technical skills and professional expertise.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddSkill}
          className={`${buttonStyles.primary} ${buttonStyles.sizes.md}`}
        >
          <span className="text-lg">+</span>
          Add New Skill
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <span>{success}</span>

          <button
            type="button"
            onClick={() => setSuccess('')}
            aria-label="Dismiss success message"
          >
            ×
          </button>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError('')}
            aria-label="Dismiss error message"
          >
            ×
          </button>
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className={`${cardStyles.base} ${cardStyles.padding}`}>
          <p className={text.muted}>Total Skills</p>

          <h2 className="mt-3 text-3xl font-semibold text-[#171816]">
            {totalSkills}
          </h2>

          <p className={`${text.subtle} mt-2`}>
            Technical expertise added
          </p>
        </div>

        <div className={`${cardStyles.base} ${cardStyles.padding}`}>
          <p className={text.muted}>Categories</p>

          <h2 className="mt-3 text-3xl font-semibold text-[#171816]">
            {totalCategories}
          </h2>

          <p className={`${text.subtle} mt-2`}>
            Skill categories
          </p>
        </div>

        <div className={`${cardStyles.base} ${cardStyles.padding}`}>
          <p className={text.muted}>Skill Logos</p>

          <h2 className="mt-3 text-3xl font-semibold text-[#171816]">
            {skillsWithLogos}
          </h2>

          <p className={`${text.subtle} mt-2`}>
            Uploaded skill logos
          </p>
        </div>

      </div>

      {/* SEARCH AND FILTER */}
      <div className={`${cardStyles.base} ${cardStyles.padding} space-y-5`}>
        <div>
          <h2 className={text.h3}>
            Your technical expertise
          </h2>

          <p className={`${text.muted} mt-1`}>
            Search, filter, edit, and organize your skills.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <div>
            <label
              htmlFor="skill-search"
              className={text.label}
            >
              Search skills
            </label>

            <input
              id="skill-search"
              type="search"
              placeholder="Search by skill name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${inputStyles.base} mt-2`}
            />
          </div>

          <div>
            <label
              htmlFor="skill-category-filter"
              className={text.label}
            >
              Filter by category
            </label>

            <select
              id="skill-category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`${inputStyles.base} mt-2`}
            >
              <option value="all">All categories</option>

              {options.categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* SKILLS LIST */}
      <div className="space-y-5">

        <div className="flex items-center justify-between">
          <h2 className={text.h3}>
            Your Skills
          </h2>

          <span className={text.subtle}>
            {filteredSkills.length} skills
          </span>
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#D8D7CF] bg-white p-12 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#D8D7CF] border-t-[#171816]" />

            <p className={`${text.muted} mt-4`}>
              Loading your skills...
            </p>
          </div>
        ) : (
          <SkillsList
            skills={filteredSkills}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onUploadLogo={handleUploadLogo}
            onDeleteLogo={handleDeleteLogo}
          />
        )}

      </div>

      {/* ADD / EDIT SKILL MODAL */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              handleCancel()
            }
          }}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
          >
            <SkillForm
              editingSkill={editingSkill}
              categories={options.categories}
              levels={options.levels}
              saving={saving}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModalOpen && skillToDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !deleting
            ) {
              handleCancelDelete()
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#E3E2DA] bg-white p-6 shadow-2xl"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            aria-describedby="delete-modal-description"
          >

            {/* DELETE ICON */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FBEFEE] text-[#C84444]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M3 6h18" strokeLinecap="round" />
                <path d="M8 6V4h8v2" strokeLinecap="round" />
                <path
                  d="m19 6-1 14H6L5 6"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 11v5M14 11v5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* MODAL CONTENT */}
            <div className="mt-5">
              <h2
                id="delete-modal-title"
                className="text-lg font-semibold text-[#171816]"
              >
                Delete skill?
              </h2>

              <p
                id="delete-modal-description"
                className="mt-2 text-sm leading-6 text-[#777870]"
              >
                Are you sure you want to delete{' '}
                <span className="font-semibold text-[#171816]">
                  {skillToDelete.name}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            {/* MODAL BUTTONS */}
            <div className="mt-7 flex justify-end gap-3">

              <button
                type="button"
                disabled={deleting}
                onClick={handleCancelDelete}
                className="rounded-md border border-[#D8D7CF] px-4 py-2.5 text-sm font-medium text-[#55564F] transition-colors hover:bg-[#F5F4EF] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="rounded-md bg-[#C84444] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#AE3636] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Delete Skill'}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}
