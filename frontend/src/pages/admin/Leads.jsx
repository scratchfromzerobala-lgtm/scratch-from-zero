import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Table, Tr, Td, StatusBadge } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'

const STATUSES = ['new','contacted','proposal_sent','won','lost']

export default function AdminLeads() {
  const { data, loading, refetch } = useFetch('/admin/leads')
  const leads = data?.leads || []

  const updateStatus = async (id, status) => {
    try { await api.patch(`/admin/leads/${id}/status`, { status }); toast.success('Lead updated'); refetch() }
    catch (_) {}
  }

  return (
    <DashboardShell>
      <Helmet><title>Leads | Admin</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Client Leads</h1>
      {loading ? <PageLoader /> : leads.length === 0 ? (
        <EmptyState icon="💼" title="No leads yet" description="Leads from the website contact form will appear here." />
      ) : (
        <Table headers={['Name','Company','Email','Service','Status','Created','Action']}>
          {leads.map(l => (
            <Tr key={l.id}>
              <Td className="font-medium text-white">{l.name}</Td>
              <Td>{l.company || '—'}</Td>
              <Td>{l.email}</Td>
              <Td>{l.service_type || '—'}</Td>
              <Td><StatusBadge status={l.status} /></Td>
              <Td>{new Date(l.created_at).toLocaleDateString('en-IN')}</Td>
              <Td>
                <select value={l.status} onChange={e=>updateStatus(l.id,e.target.value)}
                  className="bg-dark-700 border border-white/10 text-slate-300 text-xs rounded-lg px-2 py-1 outline-none">
                  {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s.replace('_',' ')}</option>)}
                </select>
              </Td>
            </Tr>
          ))}
        </Table>
      )}
    </DashboardShell>
  )
}
