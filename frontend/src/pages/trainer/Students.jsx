import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Table, Tr, Td, StatusBadge, Modal } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function TrainerStudents() {
  const { data, loading, refetch } = useFetch('/assignments/trainer')
  const [selected, setSelected] = useState(null)
  const [subs, setSubs] = useState([])
  const [reviewModal, setReviewModal] = useState(null)
  const [reviewForm, setReviewForm] = useState({ marks:'', feedback:'' })
  const [saving, setSaving] = useState(false)

  const loadSubs = async (assignment) => {
    setSelected(assignment)
    const res = await api.get(`/assignments/${assignment.id}/submissions`).catch(() => null)
    setSubs(res?.data?.submissions || [])
  }

  const submitReview = async e => {
    e.preventDefault(); setSaving(true)
    try {
      await api.patch(`/assignments/submissions/${reviewModal.id}/review`, reviewForm)
      toast.success('Review submitted!'); setReviewModal(null); loadSubs(selected); refetch()
    } catch (_) {} finally { setSaving(false) }
  }

  const assignments = data?.assignments || []

  return (
    <DashboardShell>
      <Helmet><title>Students | Trainer</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">Student Submissions</h1>

      {loading ? <PageLoader /> : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-3">Assignments</p>
            <div className="space-y-2">
              {assignments.map(a => (
                <button key={a.id} onClick={() => loadSubs(a)}
                  className={`w-full text-left p-3 rounded-xl transition-all ${selected?.id===a.id?'bg-brand-500/20 border border-brand-500/30':'card hover:bg-white/5'}`}>
                  <p className="font-medium text-white text-sm">{a.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{a.total_submissions} submissions</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            {!selected ? (
              <EmptyState icon="📋" title="Select an assignment" description="Click an assignment to view submissions." />
            ) : subs.length === 0 ? (
              <EmptyState icon="📭" title="No submissions yet" />
            ) : (
              <Table headers={['Student','Submitted','Status','Score','Action']}>
                {subs.map(s => (
                  <Tr key={s.id}>
                    <Td>
                      <p className="font-medium text-white">{s.student_name}</p>
                      <p className="text-slate-500 text-xs">{s.student_email}</p>
                    </Td>
                    <Td>{new Date(s.submitted_at).toLocaleDateString('en-IN')}</Td>
                    <Td><StatusBadge status={s.status} /></Td>
                    <Td>{s.marks != null ? `${s.marks}/${selected.max_marks}` : '—'}</Td>
                    <Td>
                      <button onClick={() => { setReviewModal(s); setReviewForm({ marks: s.marks||'', feedback: s.feedback||'' }) }}
                        className="btn-primary text-xs px-3 py-1.5">Review</button>
                    </Td>
                  </Tr>
                ))}
              </Table>
            )}
          </div>
        </div>
      )}

      <Modal open={!!reviewModal} onClose={() => setReviewModal(null)} title={`Review: ${reviewModal?.student_name}`}>
        <form onSubmit={submitReview} className="space-y-4">
          {reviewModal?.file_url && (
            <a href={reviewModal.file_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-brand-400 text-sm hover:underline">
              📎 View Submission
            </a>
          )}
          {reviewModal?.notes && <div className="p-3 glass rounded-xl text-slate-400 text-sm">{reviewModal.notes}</div>}
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Marks (out of {selected?.max_marks})</label>
            <input type="number" min="0" max={selected?.max_marks} value={reviewForm.marks} onChange={e=>setReviewForm(p=>({...p,marks:e.target.value}))} required className="input-field" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Feedback</label>
            <textarea value={reviewForm.feedback} onChange={e=>setReviewForm(p=>({...p,feedback:e.target.value}))} rows={4} placeholder="Detailed feedback for the student..." className="input-field resize-none" />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center disabled:opacity-60">{saving ? 'Saving...' : 'Submit Review'}</button>
        </form>
      </Modal>
    </DashboardShell>
  )
}
