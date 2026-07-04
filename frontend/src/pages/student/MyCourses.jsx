import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, ProgressBar, StatusBadge } from '@/components/ui'
import { useDashboardProgress } from '@/hooks/useData'
import { HiArrowRight, HiClock } from 'react-icons/hi'

export default function MyCourses() {
  const { data, loading } = useDashboardProgress()
  const courses = data?.courses || []
  return (
    <DashboardShell>
      <Helmet><title>My Courses | Student Portal</title></Helmet>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading font-bold text-white text-2xl">My Courses</h1>
        <Link to="/courses" className="btn-primary text-sm px-4 py-2">+ Enroll More</Link>
      </div>
      {loading ? <PageLoader /> : courses.length === 0 ? (
        <EmptyState icon="📚" title="No courses enrolled yet" description="Browse our courses and start learning today."
          action={<Link to="/courses" className="btn-primary">Browse Courses</Link>} />
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {courses.map(c => (
            <div key={c.id} className="card p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <StatusBadge status={c.enrollment_status} />
                <span className="font-heading font-bold text-brand-400">{c.percentage ?? 0}%</span>
              </div>
              <h3 className="font-heading font-semibold text-white text-base mb-3 leading-snug">{c.title}</h3>
              <ProgressBar value={c.percentage ?? 0} showLabel={false} />
              <p className="text-slate-500 text-xs mt-2 mb-4">{c.completed_lessons ?? 0} / {c.total_lessons ?? 0} lessons</p>
              <Link to={`/student/learning/${c.id}`} className="btn-primary text-xs px-4 py-2 justify-center mt-auto">
                {c.percentage === 100 ? 'Review' : 'Continue'} <HiArrowRight className="w-3.5 h-3.5" />
              </Link>
              <p className="text-slate-600 text-[10px] mt-3">
                Enrolled {new Date(c.enrolled_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
              </p>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
