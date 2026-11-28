import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  getUser,
  updateUser,
  resetPassword,
  resendInvite,
  impersonateUser,
  type User,
} from '../../api/users'
import UserStatusBadge from '../../components/admin/UserStatusBadge'

export default function UserDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ email: '', username: '', fullName: '' })
  const [saving, setSaving] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')

  async function load() {
    if (!id) return
    setLoading(true)
    try {
      const data = await getUser(id)
      setUser(data)
      setForm({
        email: data.email,
        username: data.username || '',
        fullName: data.fullName || '',
      })
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load user')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [id])

  async function handleSave() {
    if (!user) return
    setSaving(true)
    try {
      await updateUser(user.id, form)
      setEditMode(false)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  async function handleResetPassword() {
    if (!user || !newPassword) return
    try {
      await resetPassword(user.id, newPassword)
      setNewPassword('')
      setMessage('Password reset. Check server logs for the new password.')
    } catch (err: any) {
      alert(err.response?.data?.error || 'Reset failed')
    }
  }

  async function handleResendInvite() {
    if (!user) return
    try {
      await resendInvite(user.id)
      setMessage('Invite resent. Check server logs for the new password.')
    } catch (err: any) {
      alert(err.response?.data?.error || 'Resend failed')
    }
  }

  async function handleImpersonate() {
    if (!user) return
    try {
      const data = await impersonateUser(user.id)
      setMessage(`Impersonation token: ${data.token.slice(0, 20)}... (1hr)`)
    } catch (err: any) {
      alert(err.response?.data?.error || 'Impersonation failed')
    }
  }

  if (loading) return <div className="p-10 text-slate-500">Loading...</div>
  if (error) return <div className="p-10 text-rose-600">{error}</div>
  if (!user) return null

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/admin/users')}
        className="text-sm text-slate-500 hover:text-slate-700 mb-4 inline-flex items-center gap-1"
      >
        ← Back to Users
      </button>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl">
              {(user.fullName || user.email).charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {user.fullName || 'Unnamed'}
              </h1>
              <p className="text-slate-500">{user.email}</p>
              <div className="mt-2">
                <UserStatusBadge
                  isSuspended={user.isSuspended}
                  isPublished={user.isPublished}
                  mustChangePassword={user.mustChangePassword}
                />
              </div>
            </div>
          </div>
          <button
            onClick={() => setEditMode((v) => !v)}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {editMode ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {message && (
          <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-sm">
            {message}
          </div>
        )}

        {editMode ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-500">Username</p>
              <p className="font-medium text-slate-900">@{user.username || '—'}</p>
            </div>
            <div>
              <p className="text-slate-500">Created</p>
              <p className="font-medium text-slate-900">
                {new Date(user.createdAt).toLocaleString()}
              </p>
            </div>
            {user.isSuspended && (
              <>
                <div>
                  <p className="text-slate-500">Suspension reason</p>
                  <p className="font-medium text-rose-700">{user.suspensionReason}</p>
                </div>
                <div>
                  <p className="text-slate-500">Suspended until</p>
                  <p className="font-medium text-slate-900">
                    {user.suspendedUntil
                      ? new Date(user.suspendedUntil).toLocaleString()
                      : 'Permanent'}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
        <h2 className="font-semibold text-slate-900 mb-4">Account Actions</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Reset Password
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="New temp password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <button
                onClick={handleResetPassword}
                disabled={!newPassword}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleResendInvite}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Resend Invite
            </button>
            <button
              onClick={handleImpersonate}
              className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Impersonate (1hr)
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}