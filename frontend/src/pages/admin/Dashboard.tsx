import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchPlatformStats, type PlatformStats } from '../../api/stats'
import StatCard from '../../components/admin/StatCard'

export default function Dashboard() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchPlatformStats()
        setStats(data)
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to load stats')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="p-6 lg:p-10 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-10 flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live overview
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-500 mt-1.5">
            Welcome back — here's what's happening on your platform today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/users/create"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New User
          </Link>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-sm">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse"
            >
              <div className="flex justify-between mb-5">
                <div className="h-3 bg-slate-200 rounded w-24" />
                <div className="h-11 w-11 bg-slate-200 rounded-xl" />
              </div>
              <div className="h-9 bg-slate-200 rounded w-20 mb-2" />
              <div className="h-3 bg-slate-200 rounded w-32" />
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      {!loading && stats && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            <StatCard
              label="Total Users"
              value={stats.totalUsers}
              subtitle={`${stats.totalSuperadmins} superadmin · ${stats.newUsersThisMonth} this month`}
              icon="users"
              color="indigo"
            />
            <StatCard
              label="Published"
              value={stats.publishedPortfolios}
              subtitle={`${stats.publishedRate} publish rate`}
              icon="check"
              color="emerald"
            />
            <StatCard
              label="Suspended"
              value={stats.suspendedUsers}
              subtitle={`${stats.permanentlySuspended} permanent · ${stats.temporarilySuspended} temporary`}
              icon="ban"
              color="rose"
            />
            <StatCard
              label="New This Week"
              value={stats.newUsersThisWeek}
              subtitle="Last 7 days"
              icon="trending"
              color="violet"
            />
            <StatCard
              label="New This Month"
              value={stats.newUsersThisMonth}
              subtitle="Last 30 days"
              icon="calendar"
              color="amber"
            />
            <StatCard
              label="Pending Onboarding"
              value={stats.mustChangePasswordCount}
              subtitle="Haven't set password yet"
              icon="clock"
              color="slate"
            />
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 lg:p-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
                <p className="text-sm text-slate-500 mt-0.5">
                  Jump straight to common admin tasks
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link
                to="/admin/users"
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Manage Users</p>
                  <p className="text-xs text-slate-500">View, edit, or suspend</p>
                </div>
              </Link>

              <Link
                to="/admin/users/create"
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Create User</p>
                  <p className="text-xs text-slate-500">Send invite & credentials</p>
                </div>
              </Link>

              <Link
                to="/admin/themes"
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-violet-300 hover:bg-violet-50/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Manage Themes</p>
                  <p className="text-xs text-slate-500">Portfolio designs</p>
                </div>
              </Link>
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-6 text-center">
            Last updated: {new Date(stats.generatedAt).toLocaleString()}
          </p>
        </>
      )}
    </div>
  )
}