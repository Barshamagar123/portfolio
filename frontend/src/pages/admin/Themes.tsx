import { useEffect, useState } from 'react'
import {
  listThemes,
  deleteTheme,
  updateTheme,
  type Theme,
} from '../../api/themes'
import ThemeModal from '../../components/admin/ThemeModal'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import { colors, fonts, text, radius, motion, spacing } from '../../styles/theme'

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
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} ${spacing.container}`}>
      {/* Header */}
      <div className={`mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4`}>
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            Content / Themes
          </p>
          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Themes
          </h1>
          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Manage portfolio designs available to users ({themes.length} total)
          </p>
        </div>
        <button
          onClick={openCreate}
          className={`inline-flex items-center gap-2 ${colors.dark} ${colors.textOnDark} px-5 py-2.5 ${radius.md} text-[14px] font-medium hover:bg-[#333530] ${motion.fast}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Theme
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className={`mb-6 ${colors.dangerBg} border ${colors.danger}/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={`bg-white ${radius.lg} border border-[#D8D7CF] p-5 animate-pulse`}>
              <div className={`h-40 ${colors.bg} ${radius.md} mb-4`} />
              <div className={`h-4 ${colors.bg} rounded w-2/3 mb-2`} />
              <div className={`h-3 ${colors.bg} rounded w-1/2`} />
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && themes.length === 0 && (
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-16 text-center`}>
          <div className={`w-16 h-16 mx-auto mb-4 ${radius.lg} ${colors.bg} flex items-center justify-center`}>
            <svg className={`w-8 h-8 ${colors.accent}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
            No themes yet
          </h3>
          <p className={`text-[14px] ${colors.textMuted} mb-5`}>Create your first theme to get started.</p>
          <button
            onClick={openCreate}
            className={`inline-flex items-center gap-2 ${colors.dark} ${colors.textOnDark} px-5 py-2.5 ${radius.md} text-[14px] font-medium hover:bg-[#333530] ${motion.fast}`}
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
              className={`group bg-white ${radius.lg} border border-[#D8D7CF] overflow-hidden ${motion.base} hover:border-[#171816]`}
            >
              {/* Preview */}
              <div className={`relative h-40 ${colors.bg} overflow-hidden border-b border-[#D8D7CF]`}>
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
                      <div className={`w-12 h-12 mx-auto mb-2 ${radius.md} bg-white flex items-center justify-center border border-[#D8D7CF]`}>
                        <svg className={`w-6 h-6 ${colors.textSubtle}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className={`${fonts.mono} text-[11px] ${colors.textMuted}`}>
                        {theme.templateKey}
                      </p>
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                  {theme.isDefault && (
                    <span className={`px-2 py-1 ${radius.sm} ${colors.dark} ${colors.textOnDark} text-[10px] font-bold uppercase tracking-wide`}>
                      Default
                    </span>
                  )}
                  {!theme.isActive && (
                    <span className={`px-2 py-1 ${radius.sm} bg-[#777870] ${colors.textOnDark} text-[10px] font-bold uppercase tracking-wide`}>
                      Inactive
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className={`${fonts.heading} font-semibold ${colors.text} text-[18px]`}>
                  {theme.name}
                </h3>
                <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mb-2`}>
                  {theme.templateKey}
                </p>
                {theme.description && (
                  <p className={`text-[14px] ${colors.textMuted} line-clamp-2 mb-3 leading-relaxed`}>
                    {theme.description}
                  </p>
                )}

                <div className={`flex items-center gap-2 text-[12px] ${colors.textMuted} mb-4`}>
                  <span className="inline-flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    {theme.userCount || 0} users
                  </span>
                  <span>·</span>
                  <span className={fonts.mono}>
                    {new Date(theme.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Actions */}
                <div className={`flex flex-wrap gap-2 pt-3 border-t border-[#D8D7CF]`}>
                  <button
                    onClick={() => openEdit(theme)}
                    className={`px-3 py-1.5 text-[12px] font-medium ${colors.accent} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
                  >
                    Edit
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => handleSetDefault(theme)}
                      className={`px-3 py-1.5 text-[12px] font-medium ${colors.text} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
                    >
                      Set Default
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleActive(theme)}
                    className={`px-3 py-1.5 text-[12px] font-medium ${radius.sm} ${motion.fast} ${
                      theme.isActive
                        ? `${colors.warning} hover:bg-[#FCF3E5]`
                        : `${colors.success} hover:bg-[#E8F3EC]`
                    }`}
                  >
                    {theme.isActive ? 'Deactivate' : 'Activate'}
                  </button>

                  {!theme.isDefault && (
                    <button
                      onClick={() => setDeleteTarget(theme)}
                      className={`px-3 py-1.5 text-[12px] font-medium ${colors.danger} hover:bg-[#F7EBEB] ${radius.sm} ${motion.fast} ml-auto`}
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