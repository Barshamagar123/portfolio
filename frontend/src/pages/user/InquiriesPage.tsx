import { useEffect, useState } from 'react'
import {
  listInquiries,
  getInquiry,
  markAsRead,
  type Inquiry,
  type InquiryFilters,
} from '../../api/userInquiries'
import InquiryCard from '../../components/user/InquiryCard'
import InquiryDetailModal from '../../components/user/InquiryDetailModal'
import { colors, fonts, radius, motion, spacing } from '../../styles/theme'

type FilterTab = 'all' | 'unread' | 'replied'

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<FilterTab>('all')
  const [selected, setSelected] = useState<Inquiry | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const filters: InquiryFilters = {}
      if (filter === 'unread') filters.isRead = false
      if (filter === 'replied') filters.isReplied = true

      const data = await listInquiries(filters)
      setInquiries(data.inquiries)
      setUnreadCount(data.unreadCount)
      setTotalCount(data.totalCount)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load inquiries')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [filter])

  async function handleCardClick(inquiry: Inquiry) {
    setSelected(inquiry)
    setDetailOpen(true)

    // Auto-mark as read
    if (!inquiry.isRead) {
      try {
        await markAsRead(inquiry.id)
        // Optimistic update
        setInquiries((list) =>
          list.map((i) => (i.id === inquiry.id ? { ...i, isRead: true } : i))
        )
        setUnreadCount((c) => Math.max(0, c - 1))
        setSelected({ ...inquiry, isRead: true })
      } catch (err) {
        console.error(err)
      }
    }
  }

  async function handleDetailRefresh() {
    // Re-fetch the selected inquiry
    if (selected) {
      try {
        const fresh = await getInquiry(selected.id)
        setSelected(fresh)
      } catch (err) {
        console.error(err)
      }
    }
    await load()
  }

  const FILTERS: { key: FilterTab; label: string; count?: number }[] = [
    { key: 'all', label: 'All', count: totalCount },
    { key: 'unread', label: 'Unread', count: unreadCount },
    { key: 'replied', label: 'Replied' },
  ]

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1000px] mx-auto`}>
      {/* Header */}
      <div className="mb-8 pb-8 border-b border-[#D8D7CF]">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
              Inbox
            </p>
            <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
              Inquiries
            </h1>
            <p className={`text-[15px] ${colors.textMuted} mt-2`}>
              Messages from visitors of your portfolio
            </p>
          </div>
          {unreadCount > 0 && (
            <div className="text-right">
              <div className={`${fonts.heading} text-[36px] font-semibold ${colors.accent} leading-none`}>
                {unreadCount}
              </div>
              <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.textMuted} mt-1`}>
                unread
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-6 border-b border-[#D8D7CF]">
        {FILTERS.map((f) => {
          const active = filter === f.key
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2.5 text-[13px] font-medium ${motion.fast} border-b-2 -mb-px flex items-center gap-2 ${
                active
                  ? 'border-[#171816] text-[#171816]'
                  : 'border-transparent text-[#777870] hover:text-[#171816]'
              }`}
            >
              {f.label}
              {f.count !== undefined && f.count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${fonts.mono} ${
                    active
                      ? 'bg-[#171816] text-[#F5F4EF]'
                      : 'bg-[#F5F4EF] text-[#777870]'
                  }`}
                >
                  {f.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Error */}
      {error && (
        <div className={`mb-6 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={`bg-white ${radius.lg} border border-[#D8D7CF] p-5 flex items-start gap-4 animate-pulse`}>
              <div className={`w-11 h-11 ${radius.md} bg-[#F5F4EF] flex-shrink-0`} />
              <div className="flex-1">
                <div className={`h-3 bg-[#F5F4EF] rounded w-1/3 mb-2`} />
                <div className={`h-3 bg-[#F5F4EF] rounded w-2/3`} />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && inquiries.length === 0 && (
        <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-16 text-center`}>
          <div className={`w-16 h-16 mx-auto mb-4 ${radius.lg} bg-[#F5F4EF] flex items-center justify-center`}>
            <svg className={`w-8 h-8 ${colors.textSubtle}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
            {filter === 'all'
              ? 'No inquiries yet'
              : filter === 'unread'
              ? 'No unread inquiries'
              : 'No replied inquiries'}
          </h3>
          <p className={`text-[14px] ${colors.textMuted}`}>
            {filter === 'all'
              ? 'When someone contacts you through your portfolio, their message will appear here.'
              : 'Try a different filter to see more messages.'}
          </p>
        </div>
      )}

      {/* List */}
      {!loading && inquiries.length > 0 && (
        <div className="space-y-3">
          {inquiries.map((inquiry) => (
            <InquiryCard
              key={inquiry.id}
              inquiry={inquiry}
              onClick={() => handleCardClick(inquiry)}
            />
          ))}
        </div>
      )}

      {/* Detail modal */}
      <InquiryDetailModal
        inquiry={selected}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        onUpdate={handleDetailRefresh}
      />
    </div>
  )
}