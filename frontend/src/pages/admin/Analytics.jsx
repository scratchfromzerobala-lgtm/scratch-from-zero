import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { StatCard } from '@/components/ui'
import { useFetch } from '@/hooks/useData'

export default function AdminAnalytics() {
  const { data } = useFetch('/admin/stats')
  const stats = data?.stats || {}
  return (
    <DashboardShell>
      <Helmet><title>Analytics | Admin</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Analytics</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Students"  value={stats.totalStudents ?? 0}  icon="👨‍🎓" color="text-brand-400" />
        <StatCard label="Active Courses"  value={stats.totalCourses  ?? 0}  icon="📚"  color="text-green-400" />
        <StatCard label="Pending Queries" value={stats.newInquiries  ?? 0}  icon="📬"  color="text-yellow-400" />
        <StatCard label="Active Leads"    value={stats.newLeads      ?? 0}  icon="💼"  color="text-purple-400" />
      </div>
      <div className="card p-8 text-center">
        <p className="text-3xl mb-3">📊</p>
        <p className="font-heading font-semibold text-white mb-2">Advanced Analytics</p>
        <p className="text-slate-500 text-sm">Charts and detailed analytics dashboard (enrollment trends, completion rates, revenue projections) will be added in Phase 2 using Recharts.</p>
      </div>
    </DashboardShell>
  )
}
