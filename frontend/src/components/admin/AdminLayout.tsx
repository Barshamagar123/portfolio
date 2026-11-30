import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '◉' },
  { href: '/admin/users', label: 'Users', icon: '◐' },
  { href: '/admin/themes', label: 'Themes', icon: '◑' },
]

export default function AdminLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleLogout() {
    logout()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen flex bg-[#F5F4EF]">
      {/* SIDEBAR — Ink Black */}
      <aside className="w-64 bg-[#171816] text-[#F5F4EF] flex flex-col flex-shrink-0">
        <div className="px-6 py-6 border-b border-[#333530]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[6px] bg-[#7C8066] flex items-center justify-center">
              <span className="text-white font-semibold text-[15px]">P</span>
            </div>
            <div>
              <h1 className="font-[Manrope,sans-serif] font-semibold text-[15px]">PortfolioHub</h1>
              <p className="font-[JetBrains_Mono,monospace] text-[10px] uppercase tracking-wider text-[#999994]">
                Admin
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="px-3 mb-2 text-[10px] font-[JetBrains_Mono,monospace] text-[#999994] uppercase tracking-wider">
            Menu
          </p>
          {NAV.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-[14px] font-medium transition-all ${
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

        <div className="p-3 border-t border-[#333530]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-[14px] font-medium text-[#D8D7CF] hover:bg-[#C84444]/20 hover:text-[#F5F4EF] transition"
          >
            <span className="text-[16px]">↗</span>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-auto bg-[#F5F4EF]">
        <Outlet />
      </main>
    </div>
  )
}