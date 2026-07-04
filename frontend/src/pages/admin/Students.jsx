import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Table, Tr, Td } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlineSearch } from 'react-icons/hi'

export default function AdminStudents() {
  const { data, loading, refetch } = useFetch('/admin/students')
  const [search, setSearch] = useState('')

  const students = (data?.students || []).filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  )

  const toggle = async (id) => {
    try { await api.patch(`/admin/users/${id}/toggle`); toast.success('Status updated'); refetch() }
    catch (_) {}
  }

  return (
    <DashboardShell>
      <Helmet><title>Students | Admin</title></Helmet>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading font-bold text-white text-2xl">Students</h1>
        <div className="relative">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search..." className="input-field pl-9 w-48 py-2 text-sm" />
        </div>
      </div>
      {loading ? <PageLoader /> : students.length === 0 ? (
        <EmptyState icon="👨‍🎓" title="No students found" />
      ) : (
        <Table headers={['Name','Email','Phone','Courses','Joined','Status','Action']}>
          {students.map(s => (
            <Tr key={s.id}>
              <Td className="font-medium text-white">{s.name}</Td>
              <Td>{s.email}</Td>
              <Td>{s.phone || '—'}</Td>
              <Td>{s.enrolled_courses}</Td>
              <Td>{new Date(s.created_at).toLocaleDateString('en-IN')}</Td>
              <Td><span className={`badge ${s.is_active ? 'badge-green' : 'text-red-300 bg-red-500/20 border border-red-500/30'}`}>{s.is_active ? 'Active' : 'Inactive'}</span></Td>
              <Td>
                <button onClick={()=>toggle(s.id)} className={`text-xs px-3 py-1 rounded-lg transition-colors ${s.is_active ? 'text-red-400 hover:bg-red-500/10' : 'text-green-400 hover:bg-green-500/10'}`}>
                  {s.is_active ? 'Deactivate' : 'Activate'}
                </button>
              </Td>
            </Tr>
          ))}
        </Table>
      )}
    </DashboardShell>
  )
}
