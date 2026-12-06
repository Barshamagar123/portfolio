import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { colors, fonts, radius, motion } from '../../styles/theme'

const NAV = [
  { href: '/user/dashboard', label: 'Dashboard', icon: '◉' },
  { href: '/user/profile/details', label: 'Profile', icon: '◐' },
  { href: '/user/skills', label: 'Skills', icon: '◑' },
  { href: '/user/services', label: 'Services', icon: '◑' },
  { href: '/user/experiences', label: 'Experience', icon: '◒' },
  { href: '/user/educations', label: 'Education', icon: '◓' },
  { href: '/user/projects', label: 'Projects', icon: '◔' },
  { href: '/user/socials', label: 'Social', icon: '◕' },
  { href: '/user/appearance', label: 'Appearance', icon: '◖' },
  { href: '/user/preview', label: 'Preview', icon: '◗' },
  { href: '/user/inquiries', label: 'Inquiries', icon: '◈' },
  { href: '/user/settings', label: 'Settings', icon: '◆' },
]

export default function UserLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="h-screen flex bg-[#F5F4EF] overflow-hidden">
      {/* SIDEBAR — fixed, full height, sticky */}
      <aside className="w-64 h-screen bg-[#171816] text-[#F5F4EF] flex flex-col flex-shrink-0 border-r border-[#333530]">
        {/* Header — fixed at top of sidebar */}
        <div className="px-6 py-6 border-b border-[#333530] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 ${radius.md} bg-[#7C8066] flex items-center justify-center`}>
              <span className="text-white font-semibold text-[15px]">P</span>
            </div>
            <div>
              <h1 className={`${fonts.heading} font-semibold text-[15px]`}>PortfolioHub</h1>
              <p className={`${fonts.mono} text-[10px] uppercase tracking-wider text-[#999994]`}>
                My Portfolio
              </p>
            </div>
          </div>
        </div>

        {/* Nav — scrollable only if too many items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <p className={`px-3 mb-2 ${fonts.mono} text-[10px] uppercase tracking-wider text-[#777870]`}>
            Menu
          </p>
          {NAV.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 ${radius.md} text-[14px] font-medium ${motion.fast} ${
                  active
                    ? 'bg-[#7C8066] text-white'
                    : 'text-[#D8D7CF] hover:bg-[#333530] hover:text-white'
                }`}
              >
                <span className="text-[16px]">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Logout — always fixed at bottom, never scrolls */}
        <div className="p-3 border-t border-[#333530] flex-shrink-0">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 ${radius.md} text-[14px] font-medium text-[#D8D7CF] hover:bg-[#C84444]/20 hover:text-white ${motion.fast}`}
          >
            <span className="text-[16px]">↗</span>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT — independently scrollable */}
      <main className="flex-1 overflow-y-auto bg-[#F5F4EF]">
        <Outlet />
      </main>
    </div>
  )
}