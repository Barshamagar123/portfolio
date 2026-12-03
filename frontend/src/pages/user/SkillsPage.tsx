import { useCallback, useEffect, useMemo, useState } from 'react'
import type {  Skill, SkillOptions, } from '../../api/skills'
import {
  
  getSkills,
  getSkillOptions,
  createSkill,
  updateSkill,
  deleteSkill,
  uploadSkillLogo,
  deleteSkillLogo,
} from '../../api/skills'

import SkillForm from '../../components/skills/SkillForm'
import SkillsList from '../../components/skills/SkillsList'

import {
  buttonStyles,
  cardStyles,
  inputStyles,
} from '../../styles/components'

import { text, radius } from '../../styles/theme'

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

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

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
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Unable to load skills.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSkills()
  }, [loadSkills])

  // FILTER SKILLS
  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        (skill.category || '')
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesCategory =
        selectedCategory === 'All' ||
        (skill.category || 'Other Skills') === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [skills, search, selectedCategory])

  // OPEN CREATE FORM
  const handleAdd = () => {
    setEditingSkill(null)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // OPEN EDIT FORM
  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // CREATE OR UPDATE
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
        await updateSkill(editingSkill.id, data)
        setSuccess('Skill updated successfully.')
      } else {
        await createSkill(data)
        setSuccess('Skill added successfully.')
      }

      setShowForm(false)
      setEditingSkill(null)

      await loadSkills()
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Unable to save skill.'
      )
      throw err
    } finally {
      setSaving(false)
    }
  }

  // DELETE SKILL
  const handleDelete = async (skill: Skill) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${skill.name}"? This action cannot be undone.`
    )

    if (!confirmed) return

    try {
      setError('')
      setSuccess('')

      await deleteSkill(skill.id)

      setSkills((previous) =>
        previous.filter((item) => item.id !== skill.id)
      )

      setSuccess(`${skill.name} deleted successfully.`)

      await loadSkills()
    } catch (err: any) {
      setError(
        err.response?.data?.message || 'Failed to delete skill.'
      )
    }
  }

  // UPLOAD OR REPLACE LOGO
  const handleUploadLogo = async (
    skillId: string,
    file: File
  ) => {
    const updatedSkill = await uploadSkillLogo(skillId, file)

    setSkills((previous) =>
      previous.map((skill) =>
        skill.id === skillId ? updatedSkill : skill
      )
    )

    setSuccess('Skill logo uploaded successfully.')
  }

  // DELETE LOGO
  const handleDeleteLogo = async (skillId: string) => {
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
  }

  const totalSkills = skills.length

  const totalCategories = new Set(
    skills.map((skill) => skill.category).filter(Boolean)
  ).size

  const skillsWithLogos = skills.filter(
    (skill) => Boolean(skill.logoUrl)
  ).length

  const categoryFilters = [
    'All',
    ...Array.from(
      new Set(
        skills.map((skill) => skill.category || 'Other Skills')
      )
    ),
  ]

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#D8D7CF] border-t-[#171816]" />
          <p className={text.muted}>Loading your skills...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#F5F4EF] px-5 py-8 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1280px]">

        {/* PAGE HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className={text.metaMono}>
              PORTFOLIO MANAGEMENT / SKILLS
            </p>

            <h1 className={`${text.h1} mt-3`}>
              My Skills<span className="text-[#7C8066]">.</span>
            </h1>

            <p className={`${text.muted} mt-3 max-w-xl`}>
              Showcase your technical expertise, organize your
              capabilities, and build a stronger professional profile.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`${buttonStyles.primary} ${buttonStyles.sizes.md}`}
          >
            <span className="text-lg">+</span>
            Add new skill
          </button>
        </div>

        {/* NOTIFICATIONS */}
        {error && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-[#C84444]/30 bg-[#F7EBEB] px-4 py-3 text-sm text-[#C84444]">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center justify-between gap-3 rounded-md border border-[#27804B]/30 bg-[#E8F3EC] px-4 py-3 text-sm text-[#27804B]">
            <span>{success}</span>
            <button
              type="button"
              onClick={() => setSuccess('')}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        {/* SUMMARY CARDS */}
        <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className={`${cardStyles.base} ${cardStyles.padding}`}>
            <div className="flex items-center justify-between">
              <p className={text.meta}>TOTAL SKILLS</p>
              <span className="text-xl text-[#7C8066]">✳</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold text-[#171816]">
              {totalSkills.toString().padStart(2, '0')}
            </h2>

            <p className={`${text.subtle} mt-2`}>
              Skills in your portfolio
            </p>
          </div>

          <div className={`${cardStyles.base} ${cardStyles.padding}`}>
            <div className="flex items-center justify-between">
              <p className={text.meta}>CATEGORIES</p>
              <span className="text-xl text-[#7C8066]">▦</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold text-[#171816]">
              {totalCategories.toString().padStart(2, '0')}
            </h2>

            <p className={`${text.subtle} mt-2`}>
              Technical skill groups
            </p>
          </div>

          <div className={`${cardStyles.base} ${cardStyles.padding}`}>
            <div className="flex items-center justify-between">
              <p className={text.meta}>SKILL LOGOS</p>
              <span className="text-xl text-[#7C8066]">◈</span>
            </div>

            <h2 className="mt-4 text-3xl font-semibold text-[#171816]">
              {skillsWithLogos.toString().padStart(2, '0')}
            </h2>

            <p className={`${text.subtle} mt-2`}>
              Skills with uploaded logos
            </p>
          </div>
        </section>

        {/* SKILL FORM */}
        {showForm && (
          <section className="mb-9">
            <SkillForm
              editingSkill={editingSkill}
              categories={options.categories}
              levels={options.levels}
              saving={saving}
              onSubmit={handleSubmit}
              onCancel={() => {
                setShowForm(false)
                setEditingSkill(null)
              }}
            />
          </section>
        )}

        {/* SKILLS CONTENT */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h2 className={text.h2}>Your expertise</h2>
              <p className={`${text.muted} mt-2`}>
                Manage and organize your professional skills.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                placeholder="Search skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`${inputStyles.base} sm:w-[230px]`}
              />

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`${inputStyles.base} sm:w-[210px]`}
              >
                {categoryFilters.map((category) => (
                  <option key={category} value={category}>
                    {category === 'All'
                      ? 'All categories'
                      : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between border-b border-[#D8D7CF] pb-3">
            <p className={text.meta}>
              SHOWING {filteredSkills.length} OF {totalSkills} SKILLS
            </p>

            {(search || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setSelectedCategory('All')
                }}
                className="text-xs font-medium text-[#7C8066] hover:text-[#171816]"
              >
                Clear filters
              </button>
            )}
          </div>

          <SkillsList
            skills={filteredSkills}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onUploadLogo={handleUploadLogo}
            onDeleteLogo={handleDeleteLogo}
          />
        </section>

        {/* FOOTER NOTE */}
        <div className="mt-12 border-t border-[#D8D7CF] py-5">
          <p className={text.subtle}>
            Your skills are saved to your account and displayed
            dynamically on your portfolio.
          </p>
        </div>
      </div>
    </main>
  )
}