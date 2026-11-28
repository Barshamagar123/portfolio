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
    <div className="p-6 lg:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Users</h1>
          <p className="text-slate-500 mt-1">
            Manage all users on your platform ({users.length} total)
          </p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New User
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Search */}
      <div className="mb-4">
        <div className="relative max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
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
            className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500">Loading users...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-slate-500 mb-4">No users found</p>
            <button
              onClick={() => setShowCreate(true)}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Create your first user →
            </button>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  User
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Created
                </th>
                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-semibold text-sm">
                        {(user.fullName || user.email).charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          {user.fullName || '—'}
                        </p>
                        <p className="text-sm text-slate-500">{user.email}</p>
                        {user.username && (
                          <p className="text-xs text-slate-400">@{user.username}</p>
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
                      <p className="text-xs text-rose-600 mt-1 max-w-xs truncate">
                        {user.suspensionReason}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/users/${user.id}`}
                        className="px-3 py-1.5 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg"
                      >
                        View
                      </Link>
                      {user.isSuspended ? (
                        <button
                          onClick={() => handleUnsuspend(user)}
                          className="px-3 py-1.5 text-xs font-medium text-emerald-600 hover:bg-emerald-50 rounded-lg"
                        >
                          Unsuspend
                        </button>
                      ) : (
                        <button
                          onClick={() => setSuspendTarget(user)}
                          className="px-3 py-1.5 text-xs font-medium text-amber-600 hover:bg-amber-50 rounded-lg"
                        >
                          Suspend
                        </button>
                      )}
                      <button
                        onClick={() => setDeleteTarget(user)}
                        className="px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg"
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

      {/* Delete confirm modal */}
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

      {/* Suspend modal */}
      <SuspendModal
        user={suspendTarget}
        open={!!suspendTarget}
        onClose={() => setSuspendTarget(null)}
        onConfirm={handleSuspend}
      />

      {/* Create user modal */}
      <CreateUserModal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        onSuccess={load}
      />
    </div>
  )
}