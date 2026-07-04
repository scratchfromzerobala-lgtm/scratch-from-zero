import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, StatusBadge, Modal, Table, Tr, Td } from '@/components/ui'
import { useAssignments } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlineUpload, HiOutlineClock } from 'react-icons/hi'

export default function Assignments() {
  const { data, loading, refetch } = useAssignments()
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({ notes: '', file_url: '' })
  const [submitting, setSubmitting] = useState(false)

  const assignments = data?.assignments || []
  const pending   = assignments.filter(a => !a.submission_id)
  const submitted = assignments.filter(a =>  a.submission_id)

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post(`/assignments/${modal.id}/submit`, form)
      toast.success('Assignment submitted!')
      setModal(null)
      refetch()
    } catch (_) {} finally { setSubmitting(false) }
  }

  const dueLabel = due => {
    if (!due) return 'No deadline'
    const d = new Date(due)
    const diff = Math.ceil((d - Date.now()) / 86400000)
    if (diff < 0)  return `Overdue by ${Math.abs(diff)}d`
    if (diff === 0) return 'Due today!'
    if (diff === 1) return 'Due tomorrow'
    return `Due in ${diff} days`
  }
  const dueColor = due => {
    if (!due) return 'text-slate-500'
    const diff = Math.ceil((new Date(due) - Date.now()) / 86400000)
    return diff < 0 ? 'text-red-400' : diff <= 2 ? 'text-yellow-400' : 'text-slate-500'
  }

  return (
    <DashboardShell>
      <Helmet><title>Assignments | Student Portal</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Assignments</h1>

      {loading ? <PageLoader /> : (
        <>
          {/* Pending */}
          <h2 className="font-heading font-semibold text-white text-base mb-3">Pending ({pending.length})</h2>
          {pending.length === 0 ? (
            <div className="card p-8 text-center mb-6">
              <p className="text-2xl mb-2">🎉</p>
              <p className="text-slate-400 text-sm">No pending assignments!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {pending.map(a => (
                <div key={a.id} className="card p-5 border-l-4 border-yellow-500/50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-slate-500 text-xs mb-1">{a.course_title}</p>
                      <h3 className="font-heading font-semibold text-white text-sm">{a.title}</h3>
                    </div>
                    <span className={`flex items-center gap-1 text-xs ${dueColor(a.due_date)}`}>
                      <HiOutlineClock className="w-3.5 h-3.5" /> {dueLabel(a.due_date)}
                    </span>
                  </div>
                  {a.description && <p className="text-slate-500 text-xs mb-4 leading-relaxed">{a.description}</p>}
                  <button onClick={() => { setModal(a); setForm({ notes:'', file_url:'' }) }}
                    className="btn-primary text-xs px-4 py-2">
                    <HiOutlineUpload className="w-3.5 h-3.5" /> Submit Assignment
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Submitted */}
          <h2 className="font-heading font-semibold text-white text-base mb-3">Submitted ({submitted.length})</h2>
          {submitted.length === 0 ? (
            <p className="text-slate-500 text-sm">No submissions yet.</p>
          ) : (
            <Table headers={['Assignment','Course','Status','Score','Submitted']}>
              {submitted.map(a => (
                <Tr key={a.id}>
                  <Td className="font-medium text-white">{a.title}</Td>
                  <Td>{a.course_title}</Td>
                  <Td><StatusBadge status={a.submission_status} /></Td>
                  <Td>{a.marks != null ? `${a.marks} / ${a.max_marks}` : '—'}</Td>
                  <Td>{new Date(a.submitted_at).toLocaleDateString('en-IN')}</Td>
                </Tr>
              ))}
            </Table>
          )}
        </>
      )}

      {/* Submit Modal */}
      <Modal open={!!modal} onClose={() => setModal(null)} title={`Submit: ${modal?.title}`}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">File URL (Google Drive / GitHub link)</label>
            <input value={form.file_url} onChange={e => setForm(p => ({ ...p, file_url: e.target.value }))}
              placeholder="https://..." className="input-field" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Notes (optional)</label>
            <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
              rows={3} placeholder="Any notes for your trainer..." className="input-field resize-none" />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full justify-center disabled:opacity-60">
            {submitting ? 'Submitting...' : 'Submit Assignment'}
          </button>
        </form>
      </Modal>
    </DashboardShell>
  )
}
