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
      try {
        const data = await fetchPlatformStats()
        setStats(data)
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="px-6 lg:px-10 py-8 lg:py-12 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF]">
        <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-2">
          Overview / {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
        <h1 className="font-[Manrope,sans-serif] text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171816]">
          Dashboard
        </h1>
        <p className="text-[15px] text-[#777870] mt-2">
          Welcome back. Here's what's happening on your platform.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-4 rounded-[6px] text-[14px]">
          {error}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-[8px] border border-[#D8D7CF] p-6 animate-pulse">
              <div className="h-3 bg-[#F5F4EF] rounded w-1/2 mb-4" />
              <div className="h-8 bg-[#F5F4EF] rounded w-1/3" />
            </div>
          ))}
        </div>
      )}

      {!loading && stats && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            <StatCard label="Total Users" value={stats.totalUsers} subtitle={`${stats.totalSuperadmins} superadmin`} />
            <StatCard label="Published" value={stats.publishedPortfolios} subtitle={stats.publishedRate + ' of users'} />
            <StatCard label="Suspended" value={stats.suspendedUsers} subtitle={`${stats.permanentlySuspended} perm · ${stats.temporarilySuspended} temp`} />
            <StatCard label="New This Week" value={stats.newUsersThisWeek} subtitle="Last 7 days" />
            <StatCard label="New This Month" value={stats.newUsersThisMonth} subtitle="Last 30 days" />
            <StatCard label="Pending Onboarding" value={stats.mustChangePasswordCount} subtitle="Haven't set password" />
          </div>

          <div className="bg-white rounded-[8px] border border-[#D8D7CF] p-6 lg:p-8">
            <h2 className="font-[Manrope,sans-serif] text-[20px] font-semibold text-[#171816] mb-1">
              Quick Actions
            </h2>
            <p className="text-[14px] text-[#777870] mb-6">Jump straight to common admin tasks</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/admin/users/create" className="inline-flex items-center gap-2 bg-[#171816] text-[#F5F4EF] px-5 py-2.5 rounded-[6px] text-[14px] font-medium hover:bg-[#333530] transition">
                + Create User
              </Link>
              <Link to="/admin/users" className="inline-flex items-center gap-2 border border-[#D8D7CF] text-[#171816] px-5 py-2.5 rounded-[6px] text-[14px] font-medium hover:bg-[#171816] hover:text-[#F5F4EF] transition">
                View Users
              </Link>
              <Link to="/admin/themes" className="inline-flex items-center gap-2 border border-[#D8D7CF] text-[#171816] px-5 py-2.5 rounded-[6px] text-[14px] font-medium hover:bg-[#171816] hover:text-[#F5F4EF] transition">
                Manage Themes
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}