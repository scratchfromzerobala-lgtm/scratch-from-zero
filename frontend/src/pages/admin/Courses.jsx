import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, Table, Tr, Td, Modal } from '@/components/ui'
import { useFetch } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const CATEGORIES = ['Development', 'Testing', 'Data', 'Career']

const EMPTY_FORM = { title: '', slug: '', category: CATEGORIES[0], level: LEVELS[0], duration: '', description: '', trainer_id: '' }

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function AdminCourses() {
  const { data, loading, refetch } = useFetch('/courses/admin/all')
  const { data: trainerData } = useFetch('/admin/trainers')
  const courses = data?.courses || []
  const trainers = trainerData?.trainers || []

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setModalOpen(true) }
  const openEdit = (c) => {
    setEditing(c)
    setForm({
      title: c.title, slug: c.slug, category: c.category, level: c.level,
      duration: c.duration, description: c.description || '', trainer_id: c.trainer_id || '',
    })
    setModalOpen(true)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(p => {
      const next = { ...p, [name]: value }
      // Auto-generate the slug from the title, but only while the user
      // hasn't started editing the slug field themselves.
      if (name === 'title' && (!editing || p.slug === slugify(p.title))) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { ...form, trainer_id: form.trainer_id || null }
      if (editing) {
        await api.patch(`/courses/${editing.id}`, payload)
        toast.success('Course updated')
      } else {
        await api.post('/courses', payload)
        toast.success('Course created')
      }
      setModalOpen(false)
      refetch()
    } catch (_) {
      // error toast handled by the axios interceptor
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (c) => {
    try {
      await api.patch(`/courses/${c.id}`, { is_active: !c.is_active })
      toast.success(c.is_active ? 'Course deactivated' : 'Course activated')
      refetch()
    } catch (_) {}
  }

  const remove = async (c) => {
    if (!window.confirm(`Delete "${c.title}"? This can't be undone unless students are enrolled.`)) return
    try {
      const res = await api.delete(`/courses/${c.id}`)
      toast.success(res.data?.message || 'Course deleted')
      refetch()
    } catch (_) {}
  }

  return (
    <DashboardShell>
      <Helmet><title>Courses | Admin</title></Helmet>
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <h1 className="font-heading font-bold text-white text-2xl">Course Management</h1>
        <button onClick={openCreate} className="btn-primary text-sm px-4 py-2.5 gap-1.5">
          <HiOutlinePlus className="w-4 h-4" /> Add Course
        </button>
      </div>

      {loading ? <PageLoader /> : courses.length === 0 ? (
        <EmptyState
          icon="📚" title="No courses yet"
          description="Create your first course to get started."
          action={<button onClick={openCreate} className="btn-primary text-sm px-4 py-2">Add Course</button>}
        />
      ) : (
        <Table headers={['Title', 'Category', 'Level', 'Duration', 'Trainer', 'Status', 'Actions']}>
          {courses.map(c => (
            <Tr key={c.id}>
              <Td className="font-medium text-white">{c.title}</Td>
              <Td>{c.category}</Td>
              <Td>{c.level}</Td>
              <Td>{c.duration}</Td>
              <Td>{c.trainer_name || '—'}</Td>
              <Td>
                <button onClick={() => toggleActive(c)} className={`badge ${c.is_active ? 'badge-green' : 'text-red-300 bg-red-500/20 border border-red-500/30'}`}>
                  {c.is_active ? 'Active' : 'Inactive'}
                </button>
              </Td>
              <Td>
                <div className="flex items-center gap-1">
                  <button onClick={() => openEdit(c)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Edit">
                    <HiOutlinePencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => remove(c)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10" aria-label="Delete">
                    <HiOutlineTrash className="w-4 h-4" />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </Table>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Course' : 'Add Course'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Title *</label>
            <input name="title" value={form.title} onChange={handleChange} required className="input-field" placeholder="e.g. Java Full Stack Development" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Slug *</label>
            <input name="slug" value={form.slug} onChange={handleChange} required className="input-field" placeholder="java-full-stack" />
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Duration *</label>
              <input name="duration" value={form.duration} onChange={handleChange} required className="input-field" placeholder="e.g. 4 months" />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Trainer</label>
              <select name="trainer_id" value={form.trainer_id} onChange={handleChange} className="input-field">
                <option value="">Unassigned</option>
                {trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1.5">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="input-field resize-none" placeholder="What students will learn..." />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full justify-center disabled:opacity-60">
            {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Course'}
          </button>
        </form>
      </Modal>
    </DashboardShell>
  )
}
