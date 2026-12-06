import { useEffect, useState } from 'react'
import {
  listSocialLinks,
  deleteSocialLink,
  type SocialLink,
} from '../../api/userSocial'
import SocialLinkModal from '../../components/user/SocialLinkModal'
import SocialLinkCard from '../../components/user/SocialLinkCard'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import { colors, fonts, radius, spacing } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

export default function SocialLinksPage() {
  const [links, setLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<SocialLink | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SocialLink | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await listSocialLinks()
      setLinks(data.links)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load links')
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

  function openEdit(link: SocialLink) {
    setEditing(link)
    setShowModal(true)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteSocialLink(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>
      {/* Header */}
      <div className={`mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4`}>
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            Content / Social Links
          </p>
          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Social Links
          </h1>
          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Connect your online profiles ({links.length} total)
          </p>
        </div>
        <button onClick={openCreate} className={buttonStyles.primary}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Link
        </button>
      </div>

      {error && (
        <div className={`mb-6 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`bg-white ${radius.lg} border border-[#D8D7CF] p-5 flex items-center gap-4 animate-pulse`}>
              <div className={`w-12 h-12 ${radius.md} bg-[#F5F4EF]`} />
              <div className="flex-1">
                <div className={`h-3 bg-[#F5F4EF] rounded w-1/3 mb-2`} />
                <div className={`h-3 bg-[#F5F4EF] rounded w-1/2`} />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && links.length === 0 && (
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-16 text-center`}>
          <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
            No social links yet
          </h3>
          <p className={`text-[14px] ${colors.textMuted} mb-5`}>
            Add your GitHub, LinkedIn, or any other profile
          </p>
          <button onClick={openCreate} className={buttonStyles.primary}>
            + Add Your First Link
          </button>
        </div>
      )}

      {!loading && links.length > 0 && (
        <div className="space-y-3">
          {links.map((link) => (
            <SocialLinkCard
              key={link.id}
              link={link}
              onEdit={() => openEdit(link)}
              onDelete={() => setDeleteTarget(link)}
            />
          ))}
        </div>
      )}

      <SocialLinkModal
        open={showModal}
        editing={editing}
        onClose={() => setShowModal(false)}
        onSuccess={load}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete link?"
        message={`Delete "${deleteTarget?.label || deleteTarget?.platform}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}