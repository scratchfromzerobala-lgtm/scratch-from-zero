import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import DashboardShell from '@/components/dashboard/DashboardShell'
import { PageLoader, ProgressBar } from '@/components/ui'
import { HiCheckCircle, HiOutlineCheckCircle, HiArrowLeft, HiArrowRight } from 'react-icons/hi'
import api from '@/utils/api'
import toast from 'react-hot-toast'

export default function Learning() {
  const { id: courseId } = useParams()
  const [course,   setCourse]   = useState(null)
  const [modules,  setModules]  = useState([])
  const [progress, setProgress] = useState(null)
  const [active,   setActive]   = useState(null)
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    Promise.all([
      api.get(`/courses/id/${courseId}`),
      api.get(`/progress/course/${courseId}`),
    ]).then(([cRes, pRes]) => {
      setCourse(cRes.data.course)
      setModules(cRes.data.modules || [])
      setProgress(pRes.data.progress)
      // Auto-select first incomplete lesson
      const allLessons = (cRes.data.modules || []).flatMap(m => m.lessons || [])
      const progressMap = {}
      ;(pRes.data.progress?.lessons || []).forEach(l => { progressMap[l.lesson_id] = l.completed })
      const firstIncomplete = allLessons.find(l => !progressMap[l.id]) || allLessons[0]
      if (firstIncomplete) setActive({ ...firstIncomplete, lesson_id: firstIncomplete.id })
    }).catch(() => {
      toast.error('Failed to load course')
    }).finally(() => setLoading(false))
  }, [courseId])

  const isCompleted = (lessonId) => {
    return progress?.lessons?.find(l => l.lesson_id === lessonId)?.completed || false
  }

  const markComplete = async () => {
    if (!active) return
    try {
      await api.post(`/progress/lesson/${active.id || active.lesson_id}`, { watch_time: 300 })
      // Refresh progress
      const pRes = await api.get(`/progress/course/${courseId}`)
      setProgress(pRes.data.progress)
      toast.success('Lesson marked complete! ✅')
    } catch (_) {}
  }

  // Get flat list of all lessons for navigation
  const allLessons = modules.flatMap(m =>
    (m.lessons || []).map(l => ({ ...l, module_title: m.title }))
  )
  const activeIndex = allLessons.findIndex(l => l.id === (active?.id || active?.lesson_id))

  const goNext = () => {
    if (activeIndex < allLessons.length - 1) {
      const next = allLessons[activeIndex + 1]
      setActive(next)
    }
  }
  const goPrev = () => {
    if (activeIndex > 0) {
      const prev = allLessons[activeIndex - 1]
      setActive(prev)
    }
  }

  if (loading) return <DashboardShell><PageLoader /></DashboardShell>
  if (!course)  return (
    <DashboardShell>
      <div className="text-center py-16">
        <p className="text-slate-400 mb-4">Course not found or not enrolled.</p>
        <Link to="/student/courses" className="btn-primary">← My Courses</Link>
      </div>
    </DashboardShell>
  )

  const completedCount = progress?.completed_lessons ?? 0
  const totalCount     = progress?.total_lessons     ?? allLessons.length
  const percentage     = progress?.percentage        ?? 0

  return (
    <DashboardShell>
      <Helmet><title>{course.title} | Learning</title></Helmet>

      <div className="flex flex-col lg:flex-row gap-5 h-full min-h-[80vh]">

        {/* ── Sidebar ── */}
        <div className="lg:w-72 shrink-0 flex flex-col gap-4">
          {/* Course header */}
          <div className="card p-4">
            <Link to="/student/courses" className="flex items-center gap-1 text-slate-500 hover:text-white text-xs mb-3 transition-colors">
              <HiArrowLeft className="w-3.5 h-3.5" /> Back to Courses
            </Link>
            <h2 className="font-heading font-semibold text-white text-sm mb-3 leading-snug">{course.title}</h2>
            <ProgressBar value={percentage} />
            <p className="text-slate-500 text-xs mt-2">{completedCount} / {totalCount} lessons</p>
          </div>

          {/* Module + Lessons */}
          <div className="card p-2 flex-1 overflow-y-auto max-h-[60vh] lg:max-h-none">
            {modules.map(mod => (
              <div key={mod.id} className="mb-2">
                <p className="text-slate-500 text-[10px] uppercase tracking-wider px-3 py-2 font-semibold">{mod.title}</p>
                {(mod.lessons || []).map(lesson => {
                  const done = isCompleted(lesson.id)
                  const isActive = active?.id === lesson.id || active?.lesson_id === lesson.id
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setActive(lesson)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all mb-0.5 ${
                        isActive ? 'bg-brand-500/15 border border-brand-500/25' : 'hover:bg-white/5'
                      }`}
                    >
                      {done
                        ? <HiCheckCircle    className="w-4 h-4 text-green-400 shrink-0" />
                        : <HiOutlineCheckCircle className="w-4 h-4 text-slate-600 shrink-0" />
                      }
                      <span className={`text-xs leading-snug ${done ? 'text-slate-500 line-through' : isActive ? 'text-white' : 'text-slate-300'}`}>
                        {lesson.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
            {modules.length === 0 && (
              <p className="text-slate-600 text-xs text-center py-6">Course content will be added by your trainer.</p>
            )}
          </div>
        </div>

        {/* ── Main Content ── */}
        <div className="flex-1 card p-6 flex flex-col">
          {active ? (
            <>
              {/* Breadcrumb */}
              <p className="text-slate-500 text-xs mb-1">{active.module_title}</p>
              <h2 className="font-heading font-bold text-white text-xl mb-5">{active.title}</h2>

              {/* Video / Content */}
              {active.content_url ? (
                <div className="aspect-video bg-black rounded-xl overflow-hidden mb-5 shadow-2xl">
                  {active.content_url.includes('youtube') || active.content_url.includes('youtu.be') ? (
                    <iframe
                      src={active.content_url.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')}
                      className="w-full h-full"
                      allowFullScreen
                      title={active.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  ) : (
                    <video src={active.content_url} controls className="w-full h-full" />
                  )}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-white/3 rounded-xl mb-5 min-h-48 border border-white/5">
                  <div className="text-center">
                    <p className="text-5xl mb-3">🎬</p>
                    <p className="font-heading font-semibold text-white mb-1">Content Coming Soon</p>
                    <p className="text-slate-500 text-sm">Your trainer will upload the lesson content shortly.</p>
                  </div>
                </div>
              )}

              {/* Action Row */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <button onClick={goPrev} disabled={activeIndex <= 0}
                  className="btn-secondary text-sm px-4 py-2 gap-1.5 disabled:opacity-30">
                  <HiArrowLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex items-center gap-3">
                  {!isCompleted(active.id || active.lesson_id) ? (
                    <button onClick={markComplete} className="btn-primary text-sm px-5 py-2">
                      ✓ Mark Complete
                    </button>
                  ) : (
                    <span className="flex items-center gap-1.5 text-green-400 text-sm font-semibold">
                      <HiCheckCircle className="w-5 h-5" /> Completed
                    </span>
                  )}
                </div>

                <button onClick={goNext} disabled={activeIndex >= allLessons.length - 1}
                  className="btn-primary text-sm px-4 py-2 gap-1.5 disabled:opacity-30">
                  Next <HiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <p className="text-5xl mb-4">👈</p>
              <p className="font-heading font-semibold text-white mb-2">Select a lesson to begin</p>
              <p className="text-slate-500 text-sm">Choose a lesson from the sidebar to start learning.</p>
            </div>
          )}
        </div>

      </div>
    </DashboardShell>
  )
}
