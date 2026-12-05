
import { useEffect, useState } from 'react'

import {
  getEducations,
  deleteEducation,
} from '../../api/education'

import type {
  Education,
} from '../../api/education'

import EducationModal from '../../components/user/education/EducationModal'
import EducationList from '../../components/user/education/EducationList'
import EducationEmptyState from '../../components/user/education/EducationEmptyState'
import DeleteEducationModal from '../../components/user/education/DeleteEducationModal'

import {
  colors,
  fonts,
  radius,
  spacing,
} from '../../styles/theme'

import Button from '../../ui/Button'
import { PlusIcon } from '../../ui/Icons'

export default function EducationPage() {
  const [educations, setEducations] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Education | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<Education | null>(null)
  const [deleting, setDeleting] = useState(false)

  // LOAD EDUCATION RECORDS
  async function load() {
    setLoading(true)
    setError('')

    try {
      const data = await getEducations()
      setEducations(data)
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Failed to load education'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  // OPEN CREATE MODAL
  function openCreate() {
    setEditing(null)
    setShowModal(true)
  }

  // OPEN EDIT MODAL
  function openEdit(education: Education) {
    setEditing(education)
    setShowModal(true)
  }

  // CREATE / UPDATE SUCCESS
  async function handleSuccess() {
    const message = editing
      ? 'Education updated successfully.'
      : 'Education added successfully.'

    setShowModal(false)
    setEditing(null)
    setSuccess(message)

    await load()
  }

  // DELETE EDUCATION
  async function handleDelete() {
    if (!deleteTarget) return

    setDeleting(true)
    setError('')
    setSuccess('')

    try {
      await deleteEducation(deleteTarget.id)

      setEducations((current) =>
        current.filter((item) => item.id !== deleteTarget.id)
      )

      setDeleteTarget(null)
      setSuccess('Education deleted successfully.')
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Failed to delete education'
      )
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>

      {/* PAGE HEADER */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4">
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            Content / Education
          </p>

          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Education
          </h1>

          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Manage your academic background ({educations.length} total)
          </p>
        </div>

        {/* ADD EDUCATION BUTTON */}
        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={openCreate}
          leftIcon={<PlusIcon />}
        >
          Add Education
        </Button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className={`mb-6 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {success && (
        <div className={`mb-6 border border-[#7C8066]/30 bg-[#7C8066]/10 text-[#555B43] p-4 ${radius.md} text-[14px]`}>
          {success}
        </div>
      )}

      {/* LOADING SKELETON */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 animate-pulse`}
            >
              <div className="h-3 bg-[#F5F4EF] rounded w-1/3 mb-4" />
              <div className="h-5 bg-[#F5F4EF] rounded w-2/3 mb-3" />
              <div className="h-3 bg-[#F5F4EF] rounded w-1/2 mb-5" />
              <div className="h-3 bg-[#F5F4EF] rounded w-full mb-2" />
              <div className="h-3 bg-[#F5F4EF] rounded w-4/5" />
            </div>
          ))}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && educations.length === 0 && !error && (
        <EducationEmptyState onAdd={openCreate} />
      )}

      {/* EDUCATION LIST */}
      {!loading && educations.length > 0 && (
        <EducationList
          educations={educations}
          onEdit={openEdit}
          onDelete={(education) => setDeleteTarget(education)}
          onAdd={openCreate}
        />
      )}

      {/* CREATE / EDIT MODAL */}
      <EducationModal
        open={showModal}
        editing={editing}
        onClose={() => {
          setShowModal(false)
          setEditing(null)
        }}
        onSuccess={handleSuccess}
      />

      {/* DELETE CONFIRMATION */}
      <DeleteEducationModal
        education={deleteTarget}
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />

    </div>
  )
}
