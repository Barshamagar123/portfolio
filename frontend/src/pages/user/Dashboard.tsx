
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  fetchDashboard,
  publishPortfolio,
  unpublishPortfolio,
  type DashboardData,
} from '../../api/userDashboard'

import { colors, fonts, radius, spacing } from '../../styles/theme'
import { buttonStyles } from '../../styles/components'
import PublishModal from '../../components/user/PublishModal'

type ChecklistKey = keyof DashboardData['completion']['checks']

export default function UserDashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showPublishModal, setShowPublishModal] = useState(false)
  const [publishing, setPublishing] = useState(false)

  // Fetch logged-in user's dashboard data
  const load = useCallback(async () => {
    try {
      setError('')

      const result = await fetchDashboard()

      setData(result)
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to load dashboard'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Get the actual full name from the database
  const displayName = data?.user.fullName?.trim() || 'User'

  // Check whether the user can publish
  const canPublish = Boolean(
    data &&
      data.user.fullName?.trim() &&
      data.user.username &&
      data.completion.checks.profileFilled &&
      (
        data.completion.checks.hasSkills ||
        data.completion.checks.hasProjects
      )
  )

  // Generate missing publishing requirements
  const missingForPublish: string[] = []

  if (data) {
    if (!data.user.fullName?.trim()) {
      missingForPublish.push('Add your full name')
    }

    if (!data.completion.checks.profileFilled) {
      missingForPublish.push('Complete your profile and add a bio')
    }

    if (!data.user.username) {
      missingForPublish.push('Set your username')
    }

    if (
      !data.completion.checks.hasSkills &&
      !data.completion.checks.hasProjects
    ) {
      missingForPublish.push('Add at least one skill or project')
    }
  }

  // Publish or unpublish portfolio
  async function handleTogglePublish() {
    if (!data || publishing) return

    try {
      setPublishing(true)
      setError('')

      if (data.status.isPublished) {
        await unpublishPortfolio()
      } else {
        await publishPortfolio()
      }

      setShowPublishModal(false)

      // Fetch updated data after publishing
      await load()
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          'Unable to update portfolio publishing status'
      )
    } finally {
      setPublishing(false)
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className={`p-10 ${colors.textMuted}`}>
        Loading dashboard...
      </div>
    )
  }

  // Error state
  if (error && !data) {
    return (
      <div className={`p-10 ${colors.danger}`}>
        <p>{error}</p>

        <button
          onClick={load}
          className="mt-4 underline"
        >
          Try again
        </button>
      </div>
    )
  }

  if (!data) return null

  const { user, completion, status, stats } = data

  // Dashboard checklist
  const CHECKLIST: {
    key: ChecklistKey
    label: string
    href: string
  }[] = [
    {
      key: 'profileFilled',
      label: 'Fill your profile',
      href: '/user/profile',
    },
    {
      key: 'hasSkills',
      label: 'Add at least 1 skill',
      href: '/user/skills',
    },
    {
      key: 'hasExperience',
      label: 'Add work experience',
      href: '/user/experience',
    },
    {
      key: 'hasEducation',
      label: 'Add education',
      href: '/user/education',
    },
    {
      key: 'hasProjects',
      label: 'Add a project',
      href: '/user/projects',
    },
    {
      key: 'hasSocialLinks',
      label: 'Add social links',
      href: '/user/social',
    },
    {
      key: 'hasTheme',
      label: 'Pick a theme',
      href: '/user/appearance',
    },
    {
      key: 'isPublished',
      label: 'Publish your portfolio',
      href: '#',
    },
  ]

  return (
    <div
      className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-[1400px] mx-auto`}
    >
      {/* Dashboard Header */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF] flex items-start justify-between flex-wrap gap-4">

        <div>
          <p
            className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}
          >
            Dashboard
          </p>

          <h1
            className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}
          >
            Welcome back, {displayName} 👋
          </h1>

          <p className={`text-[15px] ${colors.textMuted} mt-2`}>
            Here's how your portfolio is doing.
          </p>
        </div>

        {/* Publish Button */}
        <div className="flex flex-col items-end gap-2">
          <button
            onClick={() => setShowPublishModal(true)}
            disabled={
              publishing ||
              (!status.isPublished && !canPublish)
            }
            className={`${
              status.isPublished
                ? buttonStyles.danger
                : buttonStyles.primary
            } ${
              !status.isPublished && !canPublish
                ? 'opacity-50 cursor-not-allowed'
                : ''
            }`}
          >
            {status.isPublished
              ? 'Unpublish'
              : '🚀 Publish Portfolio'}
          </button>

          {!status.isPublished &&
            !canPublish &&
            missingForPublish.length > 0 && (
              <div className="text-right">
                <p className={`text-[11px] ${colors.textMuted}`}>
                  Complete to publish:
                </p>

                <ul
                  className={`text-[11px] ${colors.textSubtle} mt-1 space-y-0.5`}
                >
                  {missingForPublish.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}

          {status.isPublished && status.publicUrl && (
            <p className={`text-[11px] ${colors.success}`}>
              ✓ Live at {status.publicUrl}
            </p>
          )}
        </div>
      </div>

      {/* Action Error */}
      {error && (
        <div className="mb-6 p-3 border border-[#C84444]/30 bg-[#C84444]/5 rounded-md">
          <p className={`text-sm ${colors.danger}`}>
            {error}
          </p>
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        {/* Completion */}
        <div
          className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6`}
        >
          <p
            className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}
          >
            Completion
          </p>

          <p
            className={`${fonts.heading} text-[36px] font-semibold leading-none ${colors.text}`}
          >
            {completion.percentage}%
          </p>

          <div className="mt-3 h-2 bg-[#F5F4EF] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#171816] transition-all duration-500"
              style={{
                width: `${completion.percentage}%`,
              }}
            />
          </div>

          <p className={`text-[12px] ${colors.textMuted} mt-2`}>
            {completion.completed}/{completion.total} steps done
          </p>
        </div>

        {/* Portfolio Status */}
        <div
          className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6`}
        >
          <p
            className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}
          >
            Status
          </p>

          {status.isPublished ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E8F3EC] text-[#27804B] text-[12px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#27804B] animate-pulse" />
              Live
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F5F4EF] text-[#777870] text-[12px] font-medium border border-[#D8D7CF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#999994]" />
              Draft
            </span>
          )}

          {status.publicUrl && (
            <p
              className={`text-[11px] ${colors.textSubtle} mt-3 ${fonts.mono} truncate`}
            >
              {status.publicUrl}
            </p>
          )}
        </div>

        {/* Projects */}
        <div
          className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6`}
        >
          <p
            className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}
          >
            Projects
          </p>

          <p
            className={`${fonts.heading} text-[36px] font-semibold leading-none ${colors.text}`}
          >
            {stats.projects}
          </p>

          <p className={`text-[12px] ${colors.textMuted} mt-2`}>
            {stats.skills} skills
          </p>
        </div>

        {/* Inquiries */}
        <div
          className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6`}
        >
          <p
            className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}
          >
            Inquiries
          </p>

          <p
            className={`${fonts.heading} text-[36px] font-semibold leading-none ${colors.text}`}
          >
            {stats.unreadInquiries}
          </p>

          <p className={`text-[12px] ${colors.textMuted} mt-2`}>
            {stats.totalInquiries} total
          </p>
        </div>
      </div>

      {/* Main Dashboard Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Getting Started */}
        <div
          className={`lg:col-span-2 bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8`}
        >
          <h2
            className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}
          >
            Getting Started
          </h2>

          <p className={`text-[14px] ${colors.textMuted} mb-6`}>
            Complete these steps to build your portfolio (
            {completion.completed}/{completion.total})
          </p>

          <div className="space-y-2">
            {CHECKLIST.map((item) => {
              const done = completion.checks[item.key]

              if (item.key === 'isPublished') {
                return (
                  <button
                    key={item.key}
                    onClick={() => setShowPublishModal(true)}
                    className={`w-full flex items-center gap-3 p-3 ${radius.md} border transition text-left ${
                      done
                        ? 'bg-[#E8F3EC] border-[#27804B]/30'
                        : 'bg-white border-[#D8D7CF] hover:border-[#171816]'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                        done
                          ? 'bg-[#27804B]'
                          : 'bg-[#F5F4EF] border border-[#D8D7CF]'
                      }`}
                    >
                      {done && (
                        <svg
                          className="w-3.5 h-3.5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>

                    <span
                      className={`text-[14px] font-medium ${
                        done
                          ? 'text-[#27804B] line-through'
                          : colors.text
                      }`}
                    >
                      {item.label}
                    </span>

                    {!done && (
                      <span
                        className={`ml-auto text-[12px] ${colors.accent} font-medium`}
                      >
                        Publish →
                      </span>
                    )}
                  </button>
                )
              }

              return (
                <Link
                  key={item.key}
                  to={item.href}
                  className={`flex items-center gap-3 p-3 ${radius.md} border transition ${
                    done
                      ? 'bg-[#E8F3EC] border-[#27804B]/30'
                      : 'bg-white border-[#D8D7CF] hover:border-[#171816]'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      done
                        ? 'bg-[#27804B]'
                        : 'bg-[#F5F4EF] border border-[#D8D7CF]'
                    }`}
                  >
                    {done && (
                      <svg
                        className="w-3.5 h-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>

                  <span
                    className={`text-[14px] font-medium ${
                      done
                        ? 'text-[#27804B] line-through'
                        : colors.text
                    }`}
                  >
                    {item.label}
                  </span>

                  {!done && (
                    <span
                      className={`ml-auto text-[12px] ${colors.accent}`}
                    >
                      Start →
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div
          className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8`}
        >
          <h2
            className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-4`}
          >
            Quick Actions
          </h2>

          <div className="space-y-3">
            <Link
              to="/user/profile"
              className={`flex items-center gap-3 p-3 ${radius.md} border border-[#D8D7CF] hover:border-[#171816] transition`}
            >
              <span className="text-[18px]">◐</span>
              <span className={`text-[14px] font-medium ${colors.text}`}>
                Edit Profile
              </span>
            </Link>

            <Link
              to="/user/projects"
              className={`flex items-center gap-3 p-3 ${radius.md} border border-[#D8D7CF] hover:border-[#171816] transition`}
            >
              <span className="text-[18px]">◔</span>
              <span className={`text-[14px] font-medium ${colors.text}`}>
                Manage Projects
              </span>
            </Link>

            <Link
              to="/user/appearance"
              className={`flex items-center gap-3 p-3 ${radius.md} border border-[#D8D7CF] hover:border-[#171816] transition`}
            >
              <span className="text-[18px]">◖</span>
              <span className={`text-[14px] font-medium ${colors.text}`}>
                Pick a Theme
              </span>
            </Link>

            <Link
              to="/user/preview"
              className="flex items-center gap-3 p-3 rounded-md bg-[#171816] text-[#F5F4EF] hover:bg-[#333530] transition"
            >
              <span className="text-[18px]">◗</span>
              <span className="text-[14px] font-medium">
                Preview Portfolio
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Publish Modal */}
      <PublishModal
        open={showPublishModal}
        isCurrentlyPublished={status.isPublished}
        publicUrl={status.publicUrl}
        canPublish={canPublish}
        missingForPublish={missingForPublish}
        onClose={() => setShowPublishModal(false)}
        onConfirm={handleTogglePublish}
      />
    </div>
  )
}
