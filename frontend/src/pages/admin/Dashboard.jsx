import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { StatCard, PageLoader, Table, Tr, Td, StatusBadge } from '@/components/ui'
import { useFetch } from '@/hooks/useData'

export default function AdminDashboard() {
  const { data: statsData, loading } = useFetch('/admin/stats')
  const { data: contactsData }       = useFetch('/admin/contacts')
  const { data: leadsData }          = useFetch('/admin/leads')

  const stats    = statsData?.stats    || {}
  const contacts = (contactsData?.contacts || []).slice(0, 5)
  const leads    = (leadsData?.leads    || []).slice(0, 5)

  return (
    <DashboardShell>
      <Helmet><title>Admin Dashboard | Scratch From Zero</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Admin Dashboard</h1>

      {loading ? <PageLoader /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Students"   value={stats.totalStudents  ?? 0} icon="👨‍🎓" color="text-brand-400" />
          <StatCard label="Active Courses"   value={stats.totalCourses   ?? 0} icon="📚"  color="text-green-400" />
          <StatCard label="New Inquiries"    value={stats.newInquiries   ?? 0} icon="📬"  color="text-yellow-400" />
          <StatCard label="New Leads"        value={stats.newLeads       ?? 0} icon="💼"  color="text-purple-400" />
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="font-heading font-semibold text-white text-base mb-3">Recent Inquiries</h2>
          {contacts.length === 0 ? <p className="text-slate-500 text-sm card p-4">No inquiries yet.</p> : (
            <div className="space-y-2">
              {contacts.map(c => (
                <div key={c.id} className="card p-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-white text-sm">{c.name}</p>
                    <p className="text-slate-500 text-xs">{c.subject} · {c.email}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          <h2 className="font-heading font-semibold text-white text-base mb-3">Recent Leads</h2>
          {leads.length === 0 ? <p className="text-slate-500 text-sm card p-4">No leads yet.</p> : (
            <div className="space-y-2">
              {leads.map(l => (
                <div key={l.id} className="card p-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-white text-sm">{l.name} {l.company ? `(${l.company})` : ''}</p>
                    <p className="text-slate-500 text-xs">{l.service_type} · {l.email}</p>
                  </div>
                  <StatusBadge status={l.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  )
}
