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
    <div className="px-6 lg:px-10 py-8 lg:py-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4">
        <div>
          <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-2">
            Content / Themes
          </p>
          <h1 className="font-[Manrope,sans-serif] text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171816]">
            Themes
          </h1>
          <p className="text-[15px] text-[#777870] mt-2">
            Manage portfolio designs available to users ({themes.length} total)
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#171816] text-[#F5F4EF] px-5 py-2.5 rounded-[6px] text-[14px] font-medium hover:bg-[#333530] transition"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Theme
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-4 rounded-[6px] text-[14px]">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-[8px] border border-[#D8D7CF] p-5 animate-pulse">
              <div className="h-40 bg-[#F5F4EF] rounded-[6px] mb-4" />
              <div className="h-4 bg-[#F5F4EF] rounded w-2/3 mb-2" />
              <div className="h-3 bg-[#F5F4EF] rounded w-1/2" />
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && themes.length === 0 && (
        <div className="bg-white rounded-[8px] border border-[#D8D7CF] p-16 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-[8px] bg-[#F5F4EF] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#7C8066]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className="font-[Manrope,sans-serif] text-[20px] font-semibold text-[#171816] mb-1">
            No themes yet
          </h3>
          <p className="text-[14px] text-[#777870] mb-5">Create your first theme to get started.</p>
          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 bg-[#171816] text-[#F5F4EF] px-5 py-2.5 rounded-[6px] text-[14px] font-medium hover:bg-[#333530] transition"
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
              className="group bg-white rounded-[8px] border border-[#D8D7CF] overflow-hidden transition-all hover:border-[#171816]"
            >
              {/* Preview */}
              <div className="relative h-40 bg-[#F5F4EF] overflow-hidden border-b border-[#D8D7CF]">
                {theme.previewUrl ? (
                  <img
                    src={theme.previewUrl}
                    alt={theme.name}
                    className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-[1.02]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-[6px] bg-white flex items-center justify-center border border-[#D8D7CF]">
                        <svg className="w-6 h-6 text-[#999994]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="font-[JetBrains_Mono,monospace] text-[11px] text-[#777870]">
                        {theme.templateKey}
                      </p>
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                  {theme.isDefault && (
                    <span className="px-2 py-1 rounded-[3px] bg-[#171816] text-[#F5F4EF] text-[10px] font-bold uppercase tracking-wide">
                      Default
                    </span>
                  )}
                  {!theme.isActive && (
                    <span className="px-2 py-1 rounded-[3px] bg-[#777870] text-[#F5F4EF] text-[10px] font-bold uppercase tracking-wide">
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-[Manrope,sans-serif] font-semibold text-[#171816] text-[18px]">
                  {theme.name}
                </h3>
                <p className="font-[JetBrains_Mono,monospace] text-[11px] text-[#999994] mb-2">
                  {theme.templateKey}
                </p>
                {theme.description && (
                  <p className="text-[14px] text-[#777870] line-clamp-2 mb-3 leading-relaxed">
                    {theme.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-[12px] text-[#777870] mb-4">
                  <span className="inline-flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    {theme.userCount || 0} users
                  </span>
                  <span>·</span>
                  <span className="font-[JetBrains_Mono,monospace]">
                    {new Date(theme.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-[#D8D7CF]">
                  <button
                    onClick={() => openEdit(theme)}
                    className="px-3 py-1.5 text-[12px] font-medium text-[#7C8066] hover:bg-[#F5F4EF] rounded-[4px] transition"
                  >
                    Edit
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => handleSetDefault(theme)}
                      className="px-3 py-1.5 text-[12px] font-medium text-[#171816] hover:bg-[#F5F4EF] rounded-[4px] transition"
                    >
                      Set Default
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleActive(theme)}
                    className={`px-3 py-1.5 text-[12px] font-medium rounded-[4px] transition ${
                      theme.isActive
                        ? 'text-[#D99A32] hover:bg-[#FCF3E5]'
                        : 'text-[#27804B] hover:bg-[#E8F3EC]'
                    }`}
                  >
                    {theme.isActive ? 'Deactivate' : 'Activate'}
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => setDeleteTarget(theme)}
                      className="px-3 py-1.5 text-[12px] font-medium text-[#C84444] hover:bg-[#F7EBEB] rounded-[4px] transition ml-auto"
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