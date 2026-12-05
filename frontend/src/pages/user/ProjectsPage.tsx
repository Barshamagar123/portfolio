import { useEffect, useState } from 'react'
import {
  listProjects,
  deleteProject,
  updateProject,
  type Project,
} from '../../api/userProjects'
import ProjectModal from '../../components/user/ProjectModal'
import ProjectCard from '../../components/user/ProjectCard'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import { colors, fonts, radius, motion, spacing } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Project | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await listProjects()
      setProjects(data.projects)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  function openCreate() {
    setEditing(null)
    setShowModal(true)
  }

  function openEdit(project: Project) {
    setEditing(project)
    setShowModal(true)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteProject(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed')
    } finally {
      setDeleting(false)
    }
  }

  async function handleTogglePublish(project: Project) {
    try {
      await updateProject(project.id, { isPublished: !project.isPublished })
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to toggle')
    }
  }

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>
      <div className={`mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4`}>
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            Content / Projects
          </p>
          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Projects
          </h1>
          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Showcase your work ({projects.length} total)
          </p>
        </div>
        <button onClick={openCreate} className={buttonStyles.primary}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </button>
      </div>

      {error && (
        <div className={`mb-6 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`bg-white ${radius.lg} border border-[#D8D7CF] overflow-hidden animate-pulse`}>
              <div className={`aspect-video bg-[#F5F4EF]`} />
              <div className="p-5">
                <div className={`h-3 bg-[#F5F4EF] rounded w-1/3 mb-2`} />
                <div className={`h-4 bg-[#F5F4EF] rounded w-2/3`} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && projects.length === 0 && (
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-16 text-center`}>
          <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
            No projects yet
          </h3>
          <p className={`text-[14px] ${colors.textMuted} mb-5`}>
            Add your first project to showcase your work
          </p>
          <button onClick={openCreate} className={buttonStyles.primary}>
            + Add Your First Project
          </button>
        </div>
      )}

      {!loading && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={() => openEdit(project)}
              onDelete={() => setDeleteTarget(project)}
              onTogglePublish={() => handleTogglePublish(project)}
            />
          ))}
        </div>
      )}

      <ProjectModal
        open={showModal}
        editing={editing}
        onClose={() => setShowModal(false)}
        onSuccess={load}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete project?"
        message={`Delete "${deleteTarget?.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}