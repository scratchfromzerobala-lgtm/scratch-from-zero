import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Modal } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import { useAuth } from '@/context/AuthContext'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlineBookOpen, HiOutlinePlus } from 'react-icons/hi'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const CATEGORIES = ['Development', 'Testing', 'Data', 'Career']
const EMPTY_FORM = { title: '', slug: '', category: CATEGORIES[0], level: LEVELS[0], duration: '', description: '' }
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function TrainerManageCourses() {
  const { data, loading, refetch } = useFetch('/courses')
  const { user } = useAuth()
  const courses = (data?.courses || []).filter(c => c.trainer_id === user?.id || !c.trainer_id)

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(p => {
      const next = { ...p, [name]: value }
      if (name === 'title' && p.slug === slugify(p.title)) next.slug = slugify(value)
      return next
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      // Backend assigns trainer_id automatically to the logged-in trainer.
      await api.post('/courses', form)
      toast.success('Course created — an admin can review and activate it.')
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
      <Helmet><title>My Courses | Trainer</title></Helmet>
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <h1 className="font-heading font-bold text-white text-2xl">My Courses</h1>
        <button onClick={() => setModalOpen(true)} className="btn-primary text-sm px-4 py-2.5 gap-1.5">
          <HiOutlinePlus className="w-4 h-4" /> Propose Course
        </button>
      </div>
      {loading ? <PageLoader /> : courses.length === 0 ? (
        <EmptyState
          icon="📚" title="No courses assigned"
          description="Propose a new course, or ask your admin to assign one to you."
          action={<button onClick={() => setModalOpen(true)} className="btn-primary text-sm px-4 py-2">Propose Course</button>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {courses.map(c => (
            <div key={c.id} className="card p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 flex items-center justify-center shrink-0">
                  <HiOutlineBookOpen className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-white text-sm">{c.title}</p>
                  <p className="text-slate-500 text-xs">{c.category} · {c.level}</p>
                </div>
              </div>
              <p className="text-slate-500 text-xs line-clamp-2">{c.description}</p>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Propose a Course">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="input-field" placeholder="e.g. Advanced React Patterns" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Slug *</label>
            <input name="slug" value={form.slug} onChange={handleChange} required className="input-field" placeholder="advanced-react-patterns" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Level *</label>
              <select name="level" value={form.level} onChange={handleChange} className="input-field">
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Duration *</label>
            <input name="duration" value={form.duration} onChange={handleChange} required className="input-field" placeholder="e.g. 6 weeks" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field resize-none" placeholder="What students will learn..." />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center disabled:opacity-60">
            {saving ? 'Creating...' : 'Create Course'}
          </button>
        </form>
      </Modal>
    </DashboardShell>
  )
}
