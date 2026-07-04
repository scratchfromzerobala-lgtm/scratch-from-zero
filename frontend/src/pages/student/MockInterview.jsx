import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, EmptyState, StatCard } from '@/components/ui'
import { useInterviewCategories, useInterviewQuestions, useInterviewSessions } from '@/hooks/useData'
import api from '@/utils/api'
import toast from 'react-hot-toast'
import { HiOutlineChevronRight, HiOutlineChevronLeft, HiOutlineLightBulb } from 'react-icons/hi'

const DIFF_COLORS = { easy: 'badge-green', medium: 'badge-orange', hard: 'text-red-300 bg-red-500/20 border border-red-500/30' }

export default function MockInterview() {
  const [tab, setTab] = useState('practice')
  const [category, setCategory] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [qIndex, setQIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [sessionDone, setSessionDone] = useState(false)
  const [saving, setSaving] = useState(false)

  const { data: catData, loading: catLoading } = useInterviewCategories()
  const { questions, loading: qLoading, reload } = useInterviewQuestions(category, difficulty)
  const { data: sessData, loading: sessLoading, refetch } = useInterviewSessions()

  const categories = catData?.categories || []
  const sessions   = sessData?.sessions  || []
  const current    = questions[qIndex]

  const startPractice = () => {
    if (!category) { toast.error('Select a category first'); return }
    setQIndex(0); setShowAnswer(false); setSessionDone(false); reload()
  }
  const next = () => { setShowAnswer(false); setQIndex(i => Math.min(i+1, questions.length-1)) }
  const prev = () => { setShowAnswer(false); setQIndex(i => Math.max(i-1, 0)) }

  const finishSession = async (score) => {
    setSaving(true)
    try {
      const { data } = await api.post('/interviews/sessions', { category, session_type: 'self' })
      await api.patch(`/interviews/sessions/${data.session.id}`, { score, feedback: `Self-practice: ${category}` })
      setSessionDone(true); toast.success('Session saved! 🎉'); refetch()
    } catch (_) {} finally { setSaving(false) }
  }

  const avgScore = sessions.filter(s=>s.score).length
    ? Math.round(sessions.filter(s=>s.score).reduce((a,s)=>a+s.score,0)/sessions.filter(s=>s.score).length) : 0

  return (
    <DashboardShell>
      <Helmet><title>Mock Interview | Student Portal</title></Helmet>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading font-bold text-white text-2xl">Mock Interview Practice</h1>
        <div className="flex gap-2">
          {['practice','history'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${tab===t?'bg-brand-500 text-white':'glass text-slate-400 hover:text-white border border-white/5'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'practice' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="card p-5">
            <h2 className="font-heading font-semibold text-white text-sm mb-4">Configure Session</h2>
            <div className="mb-4">
              <label className="block text-slate-400 text-xs mb-2">Category *</label>
              {catLoading ? <p className="text-slate-500 text-sm">Loading...</p> : (
                <div className="space-y-1.5">
                  {categories.map(c => (
                    <button key={c.category} onClick={() => setCategory(c.category)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${category===c.category?'bg-brand-500/20 border border-brand-500/40 text-brand-300':'text-slate-400 hover:bg-white/5 border border-transparent'}`}>
                      <span>{c.category}</span><span className="text-xs text-slate-600">{c.total}Q</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="mb-5">
              <label className="block text-slate-400 text-xs mb-2">Difficulty</label>
              <div className="flex gap-2">
                {['','easy','medium','hard'].map(d => (
                  <button key={d} onClick={() => setDifficulty(d)}
                    className={`flex-1 py-1.5 rounded-lg text-xs capitalize transition-all ${difficulty===d?'bg-brand-500 text-white':'glass text-slate-400 border border-white/5'}`}>
                    {d||'All'}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={startPractice} className="btn-primary w-full justify-center">Start Practice →</button>
          </div>

          <div className="lg:col-span-2">
            {sessionDone ? (
              <div className="card p-8 text-center">
                <p className="text-5xl mb-4">🏆</p>
                <h2 className="font-heading font-bold text-white text-2xl mb-2">Session Complete!</h2>
                <p className="text-slate-400 mb-6">Great work! Check your history to track progress.</p>
                <button onClick={() => { setSessionDone(false); setQIndex(0); setShowAnswer(false) }} className="btn-primary mx-auto">Practice Again</button>
              </div>
            ) : questions.length === 0 ? (
              <div className="card p-8 flex items-center justify-center min-h-64">
                {qLoading ? <PageLoader /> : <EmptyState icon="🎯" title="Ready to practice?" description="Select a category and click Start Practice to begin." />}
              </div>
            ) : current && (
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate-500 text-sm">Question {qIndex+1} of {questions.length}</span>
                  <span className={`badge ${DIFF_COLORS[current.difficulty]} capitalize`}>{current.difficulty}</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full mb-5 overflow-hidden">
                  <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${((qIndex+1)/questions.length)*100}%` }} />
                </div>
                <p className="text-slate-400 text-xs mb-1 uppercase tracking-wider">{current.category}</p>
                <p className="font-heading font-semibold text-white text-lg leading-snug mb-5">{current.question}</p>
                <button onClick={() => setShowAnswer(s=>!s)} className="flex items-center gap-2 text-brand-400 text-sm font-medium mb-4 hover:text-brand-300">
                  <HiOutlineLightBulb className="w-4 h-4" />{showAnswer ? 'Hide Answer' : 'Show Sample Answer'}
                </button>
                {showAnswer && (
                  <div className="space-y-3 mb-5">
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <p className="text-green-300 text-xs font-semibold mb-1">SAMPLE ANSWER</p>
                      <p className="text-slate-300 text-sm leading-relaxed">{current.sample_answer}</p>
                    </div>
                    {current.tips && (
                      <div className="p-4 rounded-xl bg-brand-500/10 border border-brand-500/20">
                        <p className="text-brand-300 text-xs font-semibold mb-1">💡 PRO TIP</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{current.tips}</p>
                      </div>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <button onClick={prev} disabled={qIndex===0} className="btn-secondary text-sm px-4 py-2 disabled:opacity-30">
                    <HiOutlineChevronLeft className="w-4 h-4" /> Prev
                  </button>
                  {qIndex === questions.length-1 ? (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500 text-xs">Score:</span>
                      {[60,70,80,90,100].map(s => (
                        <button key={s} onClick={() => finishSession(s)} disabled={saving}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-500/20 text-brand-300 hover:bg-brand-500/40 transition-all disabled:opacity-50">{s}</button>
                      ))}
                    </div>
                  ) : (
                    <button onClick={next} className="btn-primary text-sm px-4 py-2">Next <HiOutlineChevronRight className="w-4 h-4" /></button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'history' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <StatCard label="Total Sessions" value={sessions.length} icon="🎯" color="text-brand-400" />
            <StatCard label="Avg Score" value={avgScore ? `${avgScore}%` : '—'} icon="📊" color="text-green-400" />
            <StatCard label="Best Score" value={sessions.filter(s=>s.score).length ? `${Math.max(...sessions.filter(s=>s.score).map(s=>s.score))}%` : '—'} icon="🏆" color="text-yellow-400" />
          </div>
          {sessLoading ? <PageLoader /> : sessions.length === 0 ? (
            <EmptyState icon="🎯" title="No sessions yet" description="Complete a practice session to see your history." />
          ) : (
            <div className="space-y-3">
              {sessions.map(s => (
                <div key={s.id} className="card p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center shrink-0">
                    <span className="font-heading font-bold text-brand-300">{s.score ?? '—'}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-heading font-semibold text-white text-sm">{s.category} Practice</p>
                    <p className="text-slate-500 text-xs">{new Date(s.created_at).toLocaleDateString('en-IN')}</p>
                  </div>
                  <span className="badge badge-green capitalize">{s.status}</span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </DashboardShell>
  )
}
