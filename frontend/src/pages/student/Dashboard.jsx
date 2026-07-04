import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useAuth } from '@/context/AuthContext'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { StatCard, ProgressBar, PageLoader, EmptyState } from '@/components/ui'
import { useDashboardProgress } from '@/hooks/useData'
import { HiArrowRight, HiOutlineBookOpen, HiOutlineClipboardList, HiOutlineVideoCamera, HiOutlineDocumentText, HiOutlineBadgeCheck } from 'react-icons/hi'

const QUICK = [
  { label: 'My Courses',     to: '/student/courses',        icon: HiOutlineBookOpen,     color: 'from-brand-500 to-brand-700' },
  { label: 'Assignments',    to: '/student/assignments',    icon: HiOutlineClipboardList, color: 'from-purple-500 to-violet-700' },
  { label: 'Mock Interview', to: '/student/mock-interview', icon: HiOutlineVideoCamera,   color: 'from-green-500 to-emerald-700' },
  { label: 'Resume Builder', to: '/student/resume',         icon: HiOutlineDocumentText,  color: 'from-accent-500 to-orange-600' },
  { label: 'Certificates',   to: '/student/certificates',   icon: HiOutlineBadgeCheck,    color: 'from-pink-500 to-rose-600' },
]

export default function StudentDashboard() {
  const { user } = useAuth()
  const { data, loading } = useDashboardProgress()

  const stats = data?.stats || {}
  const courses = data?.courses || []

  return (
    <DashboardShell>
      <Helmet><title>Dashboard | Scratch From Zero</title></Helmet>

      <div className="mb-6">
        <p className="text-slate-500 text-sm">Welcome back 👋</p>
        <h1 className="font-heading font-bold text-white text-2xl">{user?.name}</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Courses Enrolled" value={loading ? '—' : stats.enrolled_courses ?? 0} icon="📚" color="text-brand-400" />
        <StatCard label="Lessons Completed" value={loading ? '—' : stats.completed_lessons ?? 0} icon="✅" color="text-green-400" />
        <StatCard label="Pending Assignments" value={loading ? '—' : stats.pending_assignments ?? 0} icon="📋" color="text-yellow-400" />
        <StatCard label="Certificates" value={loading ? '—' : stats.certificates ?? 0} icon="🏆" color="text-purple-400" />
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {QUICK.map(({ label, to, icon: Icon, color }) => (
          <Link key={label} to={to} className="card p-4 flex flex-col items-center text-center group">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-2`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-slate-300 text-xs font-medium group-hover:text-white transition-colors">{label}</p>
          </Link>
        ))}
      </div>

      {/* Continue Learning */}
      <h2 className="font-heading font-semibold text-white text-lg mb-4">Continue Learning</h2>
      {loading ? <PageLoader /> : courses.length === 0 ? (
        <EmptyState icon="📚" title="No courses yet" description="Browse our courses and enroll to start learning."
          action={<Link to="/courses" className="btn-primary">Explore Courses</Link>} />
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map(c => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-heading font-semibold text-white text-sm">{c.title}</h3>
                  <p className="text-slate-500 text-xs mt-0.5 capitalize">{c.enrollment_status}</p>
                </div>
                <span className="font-heading font-bold text-brand-400 text-sm">{c.percentage ?? 0}%</span>
              </div>
              <ProgressBar value={c.percentage ?? 0} showLabel={false} />
              <p className="text-slate-600 text-xs mt-2">{c.completed_lessons ?? 0} / {c.total_lessons ?? 0} lessons completed</p>
              <Link to={`/student/learning/${c.id}`} className="flex items-center gap-1 text-brand-400 text-xs font-semibold mt-3 hover:gap-2 transition-all">
                Continue <HiArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
