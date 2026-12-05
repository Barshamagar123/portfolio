
import { useCallback, useEffect, useState } from 'react'

import {
  getEducations,
} from '../../api/education'

import type {
  Education,
} from '../../api/education'

import EducationList from '../../components/user/education/EducationList'
import EducationModal from '../../components/user/education/EducationModal'
import DeleteEducationModal from '../../components/user/education/DeleteEducationModal'

export default function EducationPage() {
  const [educations, setEducations] = useState<Education[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingEducation, setEditingEducation] =
    useState<Education | null>(null)

  const [deletingEducation, setDeletingEducation] =
    useState<Education | null>(null)

  // Fetch education records
  const loadEducations = useCallback(async () => {
    try {
      setError('')

      const data = await getEducations()

      setEducations(data)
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
          : 'Unable to load education records. Please try again.'

      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadEducations()
  }, [loadEducations])

  // Open create modal
  const handleAdd = () => {
    setEditingEducation(null)
    setModalOpen(true)
  }

  // Open edit modal
  const handleEdit = (education: Education) => {
    setEditingEducation(education)
    setModalOpen(true)
  }

  // Close add/edit modal
  const handleCloseModal = () => {
    setModalOpen(false)
    setEditingEducation(null)
  }

  // Called after successfully creating or updating education
  const handleModalSuccess = async () => {
    handleCloseModal()
    await loadEducations()
  }

  // Open delete confirmation modal
  const handleDelete = (education: Education) => {
    setDeletingEducation(education)
  }

  // Close delete confirmation modal
  const handleCloseDeleteModal = () => {
    setDeletingEducation(null)
  }

  // Called after successfully deleting education
  const handleDeleteSuccess = async () => {
    handleCloseDeleteModal()
    await loadEducations()
  }

  return (
    <div className="min-h-screen bg-[#F5F4EF] px-5 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[#77786F]">
              <span>Content</span>
              <span>/</span>
              <span className="text-[#171816]">Education</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#171816]">
              Education
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77786F]">
              Manage your academic background, qualifications, and
              educational journey displayed on your public portfolio.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#171816] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#34352F]"
          >
            <span className="text-lg leading-none">+</span>
            Add education
          </button>

        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
            <div>
              <p className="text-sm font-medium text-red-700">
                Something went wrong
              </p>

              <p className="mt-1 text-sm text-red-600">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void loadEducations()}
              className="shrink-0 text-sm font-medium text-red-700 underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Education Content */}
        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-[#D8D7CF] bg-white p-6"
              >
                <div className="h-5 w-2/3 rounded bg-[#E9E8E1]" />

                <div className="mt-4 h-4 w-1/2 rounded bg-[#E9E8E1]" />

                <div className="mt-3 h-4 w-1/3 rounded bg-[#E9E8E1]" />

                <div className="mt-6 h-16 rounded-lg bg-[#E9E8E1]" />
              </div>
            ))}

          </div>
        ) : (
          <EducationList
            educations={educations}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onAdd={handleAdd}
          />
        )}

        {/* Add / Edit Education Modal */}
        <EducationModal
          open={modalOpen}
          editing={editingEducation}
          onClose={handleCloseModal}
          onSuccess={handleModalSuccess}
        />

        {/* Delete Confirmation Modal */}
        <DeleteEducationModal
          open={deletingEducation !== null}
          education={deletingEducation}
          onClose={handleCloseDeleteModal}
          onSuccess={handleDeleteSuccess}
        />

      </div>
    </div>
  )
}
