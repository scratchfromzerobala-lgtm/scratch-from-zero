import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { useAuth } from '@/context/AuthContext'
import api from '@/utils/api'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name:'', email:'', phone:'' })
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (user) setForm({ name: user.name||'', email: user.email||'', phone: user.phone||'' }) }, [user])

  const handleSave = async e => {
    e.preventDefault(); setSaving(true)
    try {
      await api.patch('/auth/profile', form)
      toast.success('Profile updated!')
    } catch (_) {} finally { setSaving(false) }
  }

  const initials = user?.name?.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()||'U'

  return (
    <DashboardShell>
      <Helmet><title>Profile | Student Portal</title></Helmet>
      <h1 className="font-heading font-bold text-white text-2xl mb-6">My Profile</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6 text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center mx-auto mb-4">
            <span className="font-heading font-black text-white text-2xl">{initials}</span>
          </div>
          <h2 className="font-heading font-bold text-white text-lg">{user?.name}</h2>
          <p className="text-slate-500 text-sm mt-1 capitalize">{user?.role}</p>
          <div className="mt-4 p-3 glass rounded-xl">
            <p className="text-slate-500 text-xs">Member since</p>
            <p className="text-white text-sm font-medium">{user?.created_at ? new Date(user.created_at).toLocaleDateString('en-IN',{month:'long',year:'numeric'}) : '—'}</p>
          </div>
        </div>
        <div className="lg:col-span-2 card p-6">
          <h2 className="font-heading font-semibold text-white text-lg mb-5">Edit Profile</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Full Name</label>
              <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} className="input-field" />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Email (read-only)</label>
              <input value={form.email} disabled className="input-field opacity-50 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-slate-400 text-xs mb-1.5">Phone</label>
              <input value={form.phone} onChange={e=>setForm(p=>({...p,phone:e.target.value}))} className="input-field" placeholder="+91 ..." />
            </div>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </DashboardShell>
  )
}
