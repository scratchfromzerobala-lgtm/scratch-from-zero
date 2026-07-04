import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader } from '@/components/ui'
import { useResume } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'

const TABS = ['Personal','Education','Experience','Skills','Projects','Summary']

export default function ResumeBuilder() {
  const { data, loading } = useResume()
  const [tab,    setTab]    = useState('Personal')
  const [resume, setResume] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (data?.resume) setResume(data.resume) }, [data])

  const save = async () => {
    setSaving(true)
    try {
      await api.put('/resume', resume)
      toast.success('Resume saved! ✅')
    } catch (_) {} finally { setSaving(false) }
  }

  const setPersonal = (k, v) => setResume(r => ({ ...r, personal: { ...r.personal, [k]: v } }))

  const addItem = (section) => {
    const templates = {
      education:   { institution:'', degree:'', field:'', year_from:'', year_to:'', grade:'' },
      experience:  { company:'', role:'', year_from:'', year_to:'', description:'' },
      projects:    { name:'', description:'', tech:'', link:'' },
      certifications: { name:'', issuer:'', year:'' },
    }
    setResume(r => ({ ...r, [section]: [...(r[section]||[]), templates[section]] }))
  }

  const updateItem = (section, idx, key, val) =>
    setResume(r => ({ ...r, [section]: r[section].map((item, i) => i===idx ? { ...item, [key]: val } : item) }))

  const removeItem = (section, idx) =>
    setResume(r => ({ ...r, [section]: r[section].filter((_, i) => i!==idx) }))

  const addSkill = () => {
    const skill = prompt('Enter skill:')
    if (skill?.trim()) setResume(r => ({ ...r, skills: [...(r.skills||[]), skill.trim()] }))
  }
  const removeSkill = (i) => setResume(r => ({ ...r, skills: r.skills.filter((_,idx) => idx!==i) }))

  if (loading || !resume) return <DashboardShell><PageLoader /></DashboardShell>

  const Field = ({ label, value, onChange, placeholder='', type='text', full=false }) => (
    <div className={full ? 'col-span-2' : ''}>
      <label className="block text-slate-400 text-xs mb-1">{label}</label>
      <input type={type} value={value||''} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="input-field" />
    </div>
  )

  return (
    <DashboardShell>
      <Helmet><title>Resume Builder | Student Portal</title></Helmet>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading font-bold text-white text-2xl">Resume Builder</h1>
        <button onClick={save} disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? 'Saving...' : '💾 Save Resume'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab===t?'bg-brand-500 text-white':'glass text-slate-400 hover:text-white border border-white/5'}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="card p-6">
        {tab === 'Personal' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name"  value={resume.personal?.name}      onChange={v=>setPersonal('name',v)} placeholder="Your Name" full />
            <Field label="Email"      value={resume.personal?.email}     onChange={v=>setPersonal('email',v)} placeholder="you@email.com" />
            <Field label="Phone"      value={resume.personal?.phone}     onChange={v=>setPersonal('phone',v)} placeholder="+91 ..." />
            <Field label="Location"   value={resume.personal?.location}  onChange={v=>setPersonal('location',v)} placeholder="City, State" />
            <Field label="LinkedIn"   value={resume.personal?.linkedin}  onChange={v=>setPersonal('linkedin',v)} placeholder="linkedin.com/in/..." />
            <Field label="GitHub"     value={resume.personal?.github}    onChange={v=>setPersonal('github',v)} placeholder="github.com/..." />
            <Field label="Portfolio"  value={resume.personal?.portfolio} onChange={v=>setPersonal('portfolio',v)} placeholder="yoursite.com" full />
          </div>
        )}

        {tab === 'Education' && (
          <div>
            {(resume.education||[]).map((e,i) => (
              <div key={i} className="p-4 mb-3 bg-white/3 rounded-xl border border-white/5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input value={e.institution} onChange={ev=>updateItem('education',i,'institution',ev.target.value)} placeholder="Institution Name" className="input-field col-span-2" />
                  <input value={e.degree}      onChange={ev=>updateItem('education',i,'degree',ev.target.value)}      placeholder="Degree (B.Tech, MBA...)" className="input-field" />
                  <input value={e.field}       onChange={ev=>updateItem('education',i,'field',ev.target.value)}       placeholder="Field (CSE, IT...)"    className="input-field" />
                  <input value={e.year_from}   onChange={ev=>updateItem('education',i,'year_from',ev.target.value)}   placeholder="From Year"              className="input-field" />
                  <input value={e.year_to}     onChange={ev=>updateItem('education',i,'year_to',ev.target.value)}     placeholder="To Year / Present"      className="input-field" />
                  <input value={e.grade}       onChange={ev=>updateItem('education',i,'grade',ev.target.value)}       placeholder="CGPA / Percentage"      className="input-field" />
                </div>
                <button onClick={()=>removeItem('education',i)} className="text-red-400 text-xs hover:underline">Remove</button>
              </div>
            ))}
            <button onClick={()=>addItem('education')} className="btn-secondary text-sm">+ Add Education</button>
          </div>
        )}

        {tab === 'Experience' && (
          <div>
            {(resume.experience||[]).map((e,i) => (
              <div key={i} className="p-4 mb-3 bg-white/3 rounded-xl border border-white/5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input value={e.company}     onChange={ev=>updateItem('experience',i,'company',ev.target.value)}     placeholder="Company Name"     className="input-field" />
                  <input value={e.role}        onChange={ev=>updateItem('experience',i,'role',ev.target.value)}        placeholder="Role/Designation"  className="input-field" />
                  <input value={e.year_from}   onChange={ev=>updateItem('experience',i,'year_from',ev.target.value)}   placeholder="Start (Mar 2023)"  className="input-field" />
                  <input value={e.year_to}     onChange={ev=>updateItem('experience',i,'year_to',ev.target.value)}     placeholder="End / Present"     className="input-field" />
                  <textarea value={e.description} onChange={ev=>updateItem('experience',i,'description',ev.target.value)} placeholder="Describe your responsibilities and achievements..." rows={3} className="input-field resize-none col-span-2" />
                </div>
                <button onClick={()=>removeItem('experience',i)} className="text-red-400 text-xs hover:underline">Remove</button>
              </div>
            ))}
            <button onClick={()=>addItem('experience')} className="btn-secondary text-sm">+ Add Experience</button>
          </div>
        )}

        {tab === 'Skills' && (
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {(resume.skills||[]).map((s,i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-sm text-slate-300 border border-white/10">
                  {s}
                  <button onClick={()=>removeSkill(i)} className="text-slate-500 hover:text-red-400 text-base leading-none">×</button>
                </span>
              ))}
            </div>
            <button onClick={addSkill} className="btn-secondary text-sm">+ Add Skill</button>
            <p className="text-slate-600 text-xs mt-3">Examples: Java, Spring Boot, React, SQL, Selenium, Git, Jira...</p>
          </div>
        )}

        {tab === 'Projects' && (
          <div>
            {(resume.projects||[]).map((p,i) => (
              <div key={i} className="p-4 mb-3 bg-white/3 rounded-xl border border-white/5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <input value={p.name}        onChange={ev=>updateItem('projects',i,'name',ev.target.value)}        placeholder="Project Name"      className="input-field" />
                  <input value={p.tech}        onChange={ev=>updateItem('projects',i,'tech',ev.target.value)}        placeholder="Tech used (React, Node...)" className="input-field" />
                  <input value={p.link}        onChange={ev=>updateItem('projects',i,'link',ev.target.value)}        placeholder="GitHub / Live link" className="input-field col-span-2" />
                  <textarea value={p.description} onChange={ev=>updateItem('projects',i,'description',ev.target.value)} placeholder="What did you build? What problem does it solve?" rows={3} className="input-field resize-none col-span-2" />
                </div>
                <button onClick={()=>removeItem('projects',i)} className="text-red-400 text-xs hover:underline">Remove</button>
              </div>
            ))}
            <button onClick={()=>addItem('projects')} className="btn-secondary text-sm">+ Add Project</button>
          </div>
        )}

        {tab === 'Summary' && (
          <div>
            <label className="block text-slate-400 text-xs mb-2">Professional Summary</label>
            <textarea value={resume.summary||''} onChange={e=>setResume(r=>({...r,summary:e.target.value}))}
              rows={6} placeholder="Write 3-4 sentences summarizing your background, skills, and career goal..." className="input-field resize-none" />
            <p className="text-slate-600 text-xs mt-2">Tip: Keep it concise. Mention your strongest skill and what you're looking for.</p>
          </div>
        )}
      </div>

      {/* Preview hint */}
      <div className="mt-4 p-4 glass rounded-xl border border-white/5 text-center">
        <p className="text-slate-500 text-sm">📄 PDF export coming soon. For now, save your data and share the link with your trainer for review.</p>
      </div>
    </DashboardShell>
  )
}
