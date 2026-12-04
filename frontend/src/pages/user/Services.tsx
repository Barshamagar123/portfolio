import { useEffect, useState } from 'react'
import {
  listServices,
  deleteService,
  updateService,
  type Service,
} from '../../api/userServices'
import ServiceModal from '../../components/user/ServiceModal'
import ServiceCard from '../../components/user/ServiceCard'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import { colors, fonts, radius, motion, spacing } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'

export default function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await listServices()
      setServices(data.services)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load services')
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

  function openEdit(service: Service) {
    setEditing(service)
    setShowModal(true)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteService(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed')
    } finally {
      setDeleting(false)
    }
  }

  async function handleToggleActive(service: Service) {
    try {
      await updateService(service.id, { isActive: !service.isActive })
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to toggle')
    }
  }

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}>
      {/* Header */}
      <div className={`mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4`}>
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            Content / Services
          </p>
          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Services
          </h1>
          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            What you offer to clients ({services.length} total)
          </p>
        </div>
        <button onClick={openCreate} className={buttonStyles.primary}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Service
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
            <div key={i} className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 animate-pulse`}>
              <div className={`h-4 bg-[#F5F4EF] rounded w-1/3 mb-3`} />
              <div className={`h-3 bg-[#F5F4EF] rounded w-2/3`} />
            </div>
          ))}
        </div>
      )}

      {!loading && services.length === 0 && (
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-16 text-center`}>
          <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
            No services yet
          </h3>
          <p className={`text-[14px] ${colors.textMuted} mb-5`}>
            Add what you offer to attract clients
          </p>
          <button onClick={openCreate} className={buttonStyles.primary}>
            + Add Your First Service
          </button>
        </div>
      )}

      {!loading && services.length > 0 && (
        <div className="space-y-3">
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              onEdit={() => openEdit(service)}
              onDelete={() => setDeleteTarget(service)}
              onToggleActive={() => handleToggleActive(service)}
            />
          ))}
        </div>
      )}

      <ServiceModal
        open={showModal}
        editing={editing}
        onClose={() => setShowModal(false)}
        onSuccess={load}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete service?"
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