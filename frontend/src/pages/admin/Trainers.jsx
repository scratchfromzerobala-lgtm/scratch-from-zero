import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Table, Tr, Td, Modal } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlinePlus } from 'react-icons/hi'

const EMPTY_FORM = { name: '', email: '', phone: '', password: '' }

export default function AdminTrainers() {
  const { data, loading, refetch } = useFetch('/admin/trainers')
  const trainers = data?.trainers || []

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const toggle = async (id) => {
    try { await api.patch(`/admin/users/${id}/toggle`); toast.success('Updated'); refetch() }
    catch (_) {}
  }

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.post('/admin/trainers', form)
      toast.success('Trainer account created')
      setModalOpen(false)
      setForm(EMPTY_FORM)
      refetch()
    } catch (_) {
      // error toast handled by the axios interceptor
    } finally {
      setSaving(false)
    }
  }

  return (
    <DashboardShell>
      <Helmet><title>Trainers | Admin</title></Helmet>
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <h1 className="font-heading font-bold text-white text-2xl">Trainers</h1>
        <button onClick={() => setModalOpen(true)} className="btn-primary text-sm px-4 py-2.5 gap-1.5">
          <HiOutlinePlus className="w-4 h-4" /> Add Trainer
        </button>
      </div>
      {loading ? <PageLoader /> : trainers.length === 0 ? (
        <EmptyState
          icon="👨‍🏫" title="No trainers yet"
          description="Add a trainer account to get started."
          action={<button onClick={() => setModalOpen(true)} className="btn-primary text-sm px-4 py-2">Add Trainer</button>}
        />
      ) : (
        <Table headers={['Name','Email','Courses','Status','Joined','Action']}>
          {trainers.map(t => (
            <Tr key={t.id}>
              <Td className="font-medium text-white">{t.name}</Td>
              <Td>{t.email}</Td>
              <Td>{t.courses_assigned}</Td>
              <Td><span className={`badge ${t.is_active ? 'badge-green' : 'text-red-300 bg-red-500/20 border border-red-500/30'}`}>{t.is_active ? 'Active' : 'Inactive'}</span></Td>
              <Td>{new Date(t.created_at).toLocaleDateString('en-IN')}</Td>
              <Td>
                <button onClick={()=>toggle(t.id)} className={`text-xs px-3 py-1 rounded-lg ${t.is_active ? 'text-red-400 hover:bg-red-500/10' : 'text-green-400 hover:bg-green-500/10'}`}>
                  {t.is_active ? 'Deactivate' : 'Activate'}
                </button>
              </Td>
            </Tr>
          ))}
        </Table>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Trainer">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required className="input-field" placeholder="Trainer's full name" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required className="input-field" placeholder="trainer@example.com" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+91 9999999999" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Temporary Password *</label>
            <input name="password" type="text" value={form.password} onChange={handleChange} required minLength={8} className="input-field" placeholder="Min 8 characters — share this with the trainer" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center disabled:opacity-60">
            {saving ? 'Creating...' : 'Create Trainer Account'}
          </button>
        </form>
      </Modal>
    </DashboardShell>
  )
}
