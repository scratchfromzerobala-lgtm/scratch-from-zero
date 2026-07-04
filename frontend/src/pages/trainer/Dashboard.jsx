import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { StatCard, PageLoader, EmptyState, StatusBadge } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import { Link } from 'react-router-dom'

export default function TrainerDashboard() {
  const { data: assignData, loading } = useFetch('/assignments/trainer')
  const assignments = assignData?.assignments || []
  const totalSubmissions = assignments.reduce((a,x) => a + x.total_submissions, 0)
  const pendingReview    = assignments.reduce((a,x) => a + (x.total_submissions - x.reviewed), 0)

  return (
    <DashboardShell>
      <Helmet><title>Trainer Dashboard | Scratch From Zero</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Trainer Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="My Assignments"  value={assignments.length} icon="📋" color="text-brand-400" />
        <StatCard label="Total Submissions" value={totalSubmissions} icon="📤" color="text-green-400" />
        <StatCard label="Pending Review"  value={pendingReview}      icon="⏳" color="text-yellow-400" />
      </div>
      <h2 className="font-heading font-semibold text-white text-base mb-3">Assignments</h2>
      {loading ? <PageLoader /> : assignments.length === 0 ? (
        <EmptyState icon="📋" title="No assignments yet" description="Create assignments for your courses." />
      ) : (
        <div className="space-y-3">
          {assignments.map(a => (
            <div key={a.id} className="card p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-heading font-semibold text-white text-sm">{a.title}</p>
                <p className="text-slate-500 text-xs mt-0.5">{a.course_title}</p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span>{a.total_submissions} submitted</span>
                <span className="text-yellow-400">{a.total_submissions - a.reviewed} to review</span>
              </div>
              <Link to="/trainer/students" className="btn-secondary text-xs px-3 py-1.5">Review</Link>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
