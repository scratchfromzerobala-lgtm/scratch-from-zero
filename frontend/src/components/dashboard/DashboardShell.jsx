import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import {
  HiOutlineHome, HiOutlineBookOpen, HiOutlineClipboardList,
  HiOutlineAcademicCap, HiOutlineUser, HiOutlineDocumentText,
  HiOutlineVideoCamera, HiOutlineBadgeCheck, HiOutlineBell,
  HiOutlineLogout, HiOutlineMenuAlt2, HiX, HiOutlineChartBar,
  HiOutlineUsers, HiOutlineBriefcase, HiOutlineCog,
  HiOutlineLightningBolt
} from 'react-icons/hi'
import NotificationBell from './NotificationBell'

const NAV_BY_ROLE = {
  student: [
    { label: 'Dashboard',      to: '/student/dashboard',       icon: HiOutlineHome },
    { label: 'My Courses',     to: '/student/courses',         icon: HiOutlineBookOpen },
    { label: 'Assignments',    to: '/student/assignments',     icon: HiOutlineClipboardList },
    { label: 'Mock Interview', to: '/student/mock-interview',  icon: HiOutlineVideoCamera },
    { label: 'Resume Builder', to: '/student/resume',          icon: HiOutlineDocumentText },
    { label: 'Certificates',   to: '/student/certificates',    icon: HiOutlineBadgeCheck },
    { label: 'Profile',        to: '/student/profile',         icon: HiOutlineUser },
  ],
  trainer: [
    { label: 'Dashboard',      to: '/trainer/dashboard',       icon: HiOutlineHome },
    { label: 'My Courses',     to: '/trainer/courses',         icon: HiOutlineBookOpen },
    { label: 'Students',       to: '/trainer/students',        icon: HiOutlineUsers },
  ],
  admin: [
    { label: 'Dashboard',      to: '/admin/dashboard',         icon: HiOutlineHome },
    { label: 'Students',       to: '/admin/students',          icon: HiOutlineUsers },
    { label: 'Trainers',       to: '/admin/trainers',          icon: HiOutlineBriefcase },
    { label: 'Courses',        to: '/admin/courses',           icon: HiOutlineBookOpen },
    { label: 'Leads',          to: '/admin/leads',             icon: HiOutlineLightningBolt },
    { label: 'Analytics',      to: '/admin/analytics',         icon: HiOutlineChartBar },
  ],
}

export default function DashboardShell({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navItems = NAV_BY_ROLE[user?.role] || []
  const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() || 'U'

  const handleLogout = () => { logout(); navigate('/') }

  const Sidebar = () => (
    <aside className="flex flex-col h-full bg-dark-800 border-r border-white/5 w-64">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/5">
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="Scratch From Zero" className="w-8 h-8 rounded-lg" />
          <div>
            <p className="font-heading font-bold text-white text-sm leading-tight">Scratch From Zero</p>
            <p className="text-slate-500 text-[10px] capitalize">{user?.role} Portal</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-brand-500/15 text-brand-300 border border-brand-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2.5 mb-1 rounded-xl bg-white/3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shrink-0">
            <span className="font-heading font-bold text-white text-xs">{initials}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-white text-xs truncate">{user?.name}</p>
            <p className="text-slate-500 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <HiOutlineLogout className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen bg-dark-900 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col w-64 shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 z-50">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-4 lg:px-6 py-4 border-b border-white/5 bg-dark-800/50 backdrop-blur shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
          >
            <HiOutlineMenuAlt2 className="w-5 h-5" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <NotificationBell />
            <Link to="/" className="text-xs text-slate-500 hover:text-slate-300 transition-colors ml-2">
              ← Public Site
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}