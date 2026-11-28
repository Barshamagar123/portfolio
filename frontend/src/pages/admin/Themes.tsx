import { useEffect, useState } from 'react'
import {
  listThemes,
  deleteTheme,
  updateTheme,
  type Theme,
} from '../../api/themes'
import ThemeModal from '../../components/admin/ThemeModal'
import ConfirmDialog from '../../components/admin/ConfirmDialog'

export default function Themes() {
  const [themes, setThemes] = useState<Theme[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Theme | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<Theme | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await listThemes()
      setThemes(data.themes)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load themes')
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

  function openEdit(theme: Theme) {
    setEditing(theme)
    setShowModal(true)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteTheme(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } catch (err: any) {
      if (err.response?.status === 409) {
        const proceed = confirm(
          err.response.data.error + '\n\nForce delete and migrate users to default theme?'
        )
        if (proceed) {
          try {
            await deleteTheme(deleteTarget.id, true)
            setDeleteTarget(null)
            load()
          } catch (e: any) {
            alert(e.response?.data?.error || 'Force delete failed')
          }
        }
      } else {
        alert(err.response?.data?.error || 'Delete failed')
      }
    } finally {
      setDeleting(false)
    }
  }

  async function handleSetDefault(theme: Theme) {
    try {
      await updateTheme(theme.id, { isDefault: true })
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to set default')
    }
  }

  async function handleToggleActive(theme: Theme) {
    try {
      await updateTheme(theme.id, { isActive: !theme.isActive })
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to toggle')
    }
  }

  return (
    <div className="p-6 lg:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Themes</h1>
          <p className="text-slate-500 mt-1">
            Manage portfolio designs available to users ({themes.length} total)
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Theme
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse">
              <div className="h-40 bg-slate-200 rounded-xl mb-4" />
              <div className="h-4 bg-slate-200 rounded w-2/3 mb-2" />
              <div className="h-3 bg-slate-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && themes.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-16 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-50 flex items-center justify-center">
            <svg className="w-8 h-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-1">No themes yet</h3>
          <p className="text-slate-500 mb-5">Create your first theme to get started.</p>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700"
          >
            + Create Theme
          </button>
        </div>
      )}

      {/* Grid */}
      {!loading && themes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {themes.map((theme) => (
            <div
              key={theme.id}
              className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              {/* Preview */}
              <div className="relative h-40 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
                {theme.previewUrl ? (
                  <img
                    src={theme.previewUrl}
                    alt={theme.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-white/60 flex items-center justify-center">
                        <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-xs text-slate-500 font-mono">{theme.templateKey}</p>
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                  {theme.isDefault && (
                    <span className="px-2 py-1 rounded-md bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wide shadow">
                      Default
                    </span>
                  )}
                  {!theme.isActive && (
                    <span className="px-2 py-1 rounded-md bg-slate-600 text-white text-[10px] font-bold uppercase tracking-wide shadow">
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-semibold text-slate-900 text-lg">{theme.name}</h3>
                <p className="text-xs text-slate-400 font-mono mb-2">{theme.templateKey}</p>
                {theme.description && (
                  <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                    {theme.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                  <span className="inline-flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    {theme.userCount || 0} users
                  </span>
                  <span>·</span>
                  <span>{new Date(theme.createdAt).toLocaleDateString()}</span>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => openEdit(theme)}
                    className="px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                  >
                    Edit
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => handleSetDefault(theme)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition"
                    >
                      Set Default
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleActive(theme)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                      theme.isActive
                        ? 'text-amber-600 hover:bg-amber-50'
                        : 'text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    {theme.isActive ? 'Deactivate' : 'Activate'}
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => setDeleteTarget(theme)}
                      className="px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition ml-auto"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <ThemeModal
        open={showModal}
        editing={editing}
        onClose={() => setShowModal(false)}
        onSuccess={load}
      />

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete theme?"
        message={`Delete "${deleteTarget?.name}"? Users using this theme will need to be migrated.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}