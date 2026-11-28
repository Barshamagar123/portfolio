import { useState } from 'react'
import type { User, SuspendInput } from '../../api/users'

interface Props {
  user: User | null
  open: boolean
  onClose: () => void
  onConfirm: (input: SuspendInput) => Promise<void>
}

const DURATIONS = [
  { label: '1 day', value: 1 },
  { label: '2 days', value: 2 },
  { label: '5 days', value: 5 },
  { label: '1 month', value: 30 },
  { label: '3 months', value: 90 },
  { label: '1 year', value: 365 },
  { label: 'Permanent', value: null },
]

export default function SuspendModal({ user, open, onClose, onConfirm }: Props) {
  const [reason, setReason] = useState('')
  const [duration, setDuration] = useState<number | null>(5)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (!open || !user) return null

  async function handleSubmit() {
    if (!reason.trim()) {
      setError('Please provide a reason')
      return
    }
    setLoading(true)
    setError('')
    try {
      await onConfirm({ reason, durationDays: duration })
      setReason('')
      setDuration(5)
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to suspend user')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-slate-900">Suspend User</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-4 p-3 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-600">
            Suspending <span className="font-semibold text-slate-900">{user.email}</span>
          </p>
        </div>

        {error && (
          <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Reason *
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            placeholder="e.g. Violation of terms of service"
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Duration
          </label>
          <div className="grid grid-cols-2 gap-2">
            {DURATIONS.map((d) => (
              <button
                key={String(d.value)}
                type="button"
                onClick={() => setDuration(d.value)}
                className={`px-3 py-2 text-sm rounded-lg border transition ${
                  duration === d.value
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-medium'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 disabled:opacity-50"
          >
            {loading ? 'Suspending...' : 'Suspend User'}
          </button>
        </div>
      </div>
    </div>
  )
}