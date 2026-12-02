import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  listUsers,
  deleteUser,
  suspendUser,
  unsuspendUser,
  type User,
  type SuspendInput,
} from '../../api/users'
import UserStatusBadge from '../../components/admin/UserStatusBadge'
import ConfirmDialog from '../../components/admin/ConfirmDialog'
import SuspendModal from '../../components/admin/SuspendModal'
import CreateUserModal from '../../components/admin/CreateUserModal'
import { colors, fonts, radius, motion, spacing } from '../../styles/theme'

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)
  const [deleting, setDeleting] = useState(false)

  const [suspendTarget, setSuspendTarget] = useState<User | null>(null)

  const [showCreate, setShowCreate] = useState(false)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await listUsers()
      setUsers(data.users)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteUser(deleteTarget.id)
      setDeleteTarget(null)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed')
    } finally {
      setDeleting(false)
    }
  }

  async function handleSuspend(input: SuspendInput) {
    if (!suspendTarget) return
    await suspendUser(suspendTarget.id, input)
    load()
  }

  async function handleUnsuspend(user: User) {
    try {
      await unsuspendUser(user.id)
      load()
    } catch (err: any) {
      alert(err.response?.data?.error || 'Unsuspend failed')
    }
  }

  const filtered = users.filter((u) =>
    [u.email, u.username, u.fullName].some((v) =>
      v?.toLowerCase().includes(search.toLowerCase())
    )
  )

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} ${spacing.container}`}>
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4">
        <div>
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
            User Management
          </p>
          <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
            Users
          </h1>
          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Manage all users on your platform ({users.length} total)
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className={`inline-flex items-center gap-2 ${colors.dark} ${colors.textOnDark} px-5 py-2.5 ${radius.md} text-[14px] font-medium hover:bg-[#333530] ${motion.fast}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New User
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className={`mb-6 ${colors.dangerBg} border ${colors.dangerBorder}/30 ${colors.danger} p-4 ${radius.md} text-[14px]`}>
          {error}
        </div>
      )}

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <svg
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textSubtle}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by email, username, or name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full pl-10 pr-3 py-2.5 border border-[#D8D7CF] ${radius.md} text-[14px] ${colors.text} placeholder-[#999994] bg-white focus:outline-none focus:border-[#171816] focus:ring-2 focus:ring-[#171816]/10 ${motion.fast}`}
          />
        </div>
      </div>

      {/* Table */}
      <div className={`bg-white ${radius.lg} border border-[#D8D7CF] overflow-hidden`}>
        {loading ? (
          <div className={`p-12 text-center ${colors.textMuted}`}>Loading users...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className={`${colors.textMuted} mb-4`}>No users found</p>
            <button
              onClick={() => setShowCreate(true)}
              className={`${colors.accent} hover:${colors.accentHover} font-medium`}
            >
              Create your first user →
            </button>
          </div>
        ) : (
          <table className="w-full">
            <thead className={`bg-[#F5F4EF] border-b border-[#D8D7CF]`}>
              <tr>
                <th className={`text-left px-6 py-3 ${fonts.mono} text-[11px] font-semibold ${colors.textMuted} uppercase tracking-wider`}>
                  User
                </th>
                <th className={`text-left px-6 py-3 ${fonts.mono} text-[11px] font-semibold ${colors.textMuted} uppercase tracking-wider`}>
                  Status
                </th>
                <th className={`text-left px-6 py-3 ${fonts.mono} text-[11px] font-semibold ${colors.textMuted} uppercase tracking-wider`}>
                  Created
                </th>
                <th className={`text-right px-6 py-3 ${fonts.mono} text-[11px] font-semibold ${colors.textMuted} uppercase tracking-wider`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8D7CF]">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-[#F5F4EF]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full ${colors.dark} ${colors.textOnDark} flex items-center justify-center font-semibold text-sm`}>
                        {(user.fullName || user.email).charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className={`font-medium ${colors.text}`}>
                          {user.fullName || '—'}
                        </p>
                        <p className={`text-[13px] ${colors.textMuted}`}>{user.email}</p>
                        {user.username && (
                          <p className={`${fonts.mono} text-[11px] ${colors.textSubtle}`}>@{user.username}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <UserStatusBadge
                      isSuspended={user.isSuspended}
                      isPublished={user.isPublished}
                      mustChangePassword={user.mustChangePassword}
                    />
                    {user.isSuspended && user.suspensionReason && (
                      <p className={`text-[11px] ${colors.danger} mt-1 max-w-xs truncate`}>
                        {user.suspensionReason}
                      </p>
                    )}
                  </td>
                  <td className={`px-6 py-4 text-[13px] ${colors.textMuted}`}>
                    <span className={fonts.mono}>
                      {new Date(user.createdAt).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/users/${user.id}`}
                        className={`px-3 py-1.5 text-[12px] font-medium ${colors.accent} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
                      >
                        View
                      </Link>
                      {user.isSuspended ? (
                        <button
                          onClick={() => handleUnsuspend(user)}
                          className={`px-3 py-1.5 text-[12px] font-medium ${colors.success} hover:bg-[#E8F3EC] ${radius.sm} ${motion.fast}`}
                        >
                          Unsuspend
                        </button>
                      ) : (
                        <button
                          onClick={() => setSuspendTarget(user)}
                          className={`px-3 py-1.5 text-[12px] font-medium ${colors.warning} hover:bg-[#FCF3E5] ${radius.sm} ${motion.fast}`}
                        >
                          Suspend
                        </button>
                      )}
                      <button
                        onClick={() => setDeleteTarget(user)}
                        className={`px-3 py-1.5 text-[12px] font-medium ${colors.danger} hover:bg-[#F7EBEB] ${radius.sm} ${motion.fast}`}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modals */}
      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete user?"
        message={`This will permanently delete ${deleteTarget?.email}. This cannot be undone.`}
        confirmLabel="Delete"
        danger
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <SuspendModal
        user={suspendTarget}
        open={!!suspendTarget}
        onClose={() => setSuspendTarget(null)}
        onConfirm={handleSuspend}
      />

      <CreateUserModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onSuccess={load}
      />
    </div>
  )
}