import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import {
  HiOutlineMenuAlt3, HiX, HiOutlineChevronDown,
  HiOutlineUser, HiOutlineLogout, HiOutlineViewGrid
} from 'react-icons/hi'

const NAV_LINKS = [
  { label: 'Home',       to: '/' },
  { label: 'About',      to: '/about' },
  {
    label: 'Courses', to: '/courses',
    children: [
      { label: 'Java Full Stack',      to: '/courses/java-full-stack' },
      { label: 'Python Development',   to: '/courses/python' },
      { label: '.NET Development',     to: '/courses/dotnet' },
      { label: 'Manual Testing',       to: '/courses/manual-testing' },
      { label: 'Automation Testing',   to: '/courses/automation-testing' },
      { label: 'SQL & Database',       to: '/courses/sql-database' },
      { label: 'Data Analytics',       to: '/courses/data-analytics' },
      { label: 'Interview Prep',       to: '/courses/interview-prep' },
    ]
  },
  {
    label: 'Services', to: '/services',
    children: [
      { label: 'Web Development',  to: '/services#web' },
      { label: 'Software Dev',     to: '/services#software' },
      { label: 'UI/UX Design',     to: '/services#uiux' },
      { label: 'Documentation',    to: '/services#docs' },
      { label: 'Marketing',        to: '/services#marketing' },
    ]
  },
  { label: 'Portfolio',   to: '/portfolio' },
  { label: 'Internship',  to: '/internship' },
  { label: 'Career',      to: '/career' },
  { label: 'Contact',     to: '/contact' },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [dropdown,    setDropdown]    = useState(null)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleLogout = () => { logout(); navigate('/') }

  const dashboardPath = user
    ? `/${user.role}/dashboard`
    : '/login'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-800/95 backdrop-blur-xl border-b border-white/5 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="container-app">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <img src="/logo.png" alt="Scratch From Zero" className="w-9 h-9 rounded-xl shadow-glow-blue" />
              <div className="hidden sm:block">
                <p className="font-heading font-bold text-white text-base leading-tight">
                  Scratch From Zero
                </p>
                <p className="font-body text-slate-500 text-[10px] leading-none tracking-wider">
                  Build Skills. Build Career.
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200 ${
                        isActive
                          ? 'text-brand-400 bg-brand-500/10'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.label}
                    {link.children && (
                      <HiOutlineChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdown === link.label ? 'rotate-180' : ''}`} />
                    )}
                  </NavLink>

                  {/* Dropdown */}
                  {link.children && dropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 glass rounded-xl shadow-card py-1.5 border border-white/8 animate-fade-in">
                      {link.children.map(child => (
                        <Link
                          key={child.label}
                          to={child.to}
                          className="flex items-center px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors duration-150"
                          onClick={() => setDropdown(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right CTA */}
            <div className="hidden lg:flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-2">
                  <Link to={dashboardPath} className="btn-secondary text-xs px-4 py-2 gap-1.5">
                    <HiOutlineViewGrid className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary text-xs px-4 py-2 gap-1.5 text-red-400 border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10">
                    <HiOutlineLogout className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login"    className="btn-secondary text-xs px-4 py-2">Login</Link>
                  <Link to="/register" className="btn-primary  text-xs px-4 py-2">Start Free</Link>
                </>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenuAlt3 className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Backdrop */}
        <div className="absolute inset-0 bg-dark-900/95 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />

        {/* Drawer */}
        <nav className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-dark-800 border-l border-white/5 flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between p-4 border-b border-white/5">
            <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <img src="/logo.png" alt="Scratch From Zero" className="w-8 h-8 rounded-lg" />
              <span className="font-heading font-bold text-white">Scratch From Zero</span>
            </Link>
            <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5">
              <HiX className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {NAV_LINKS.map(link => (
              <div key={link.label}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center px-3 py-2.5 rounded-lg text-sm font-body font-medium transition-colors ${
                      isActive ? 'text-brand-400 bg-brand-500/10' : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                  onClick={() => !link.children && setMobileOpen(false)}
                >
                  {link.label}
                </NavLink>
                {link.children && (
                  <div className="ml-3 mt-1 space-y-0.5 border-l border-white/5 pl-3">
                    {link.children.map(c => (
                      <Link
                        key={c.label}
                        to={c.to}
                        className="block px-3 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-white/5 space-y-2">
            {user ? (
              <>
                <Link to={dashboardPath} className="btn-secondary w-full text-sm justify-center" onClick={() => setMobileOpen(false)}>
                  Dashboard
                </Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false) }} className="btn-secondary w-full text-sm justify-center text-red-400">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn-secondary w-full text-sm justify-center" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link to="/register" className="btn-primary  w-full text-sm justify-center" onClick={() => setMobileOpen(false)}>Start Free →</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </>
  )
}