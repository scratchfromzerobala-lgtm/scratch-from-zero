import { useState, useEffect, useRef } from 'react'
import { HiOutlineBell, HiX } from 'react-icons/hi'
import api from '@/utils/api'
import { useAuth } from '@/context/AuthContext'

export default function NotificationBell() {
  const { user } = useAuth()
  const [open, setOpen]       = useState(false)
  const [data, setData]       = useState({ notifications: [], unread: 0 })
  const ref = useRef(null)

  useEffect(() => {
    if (!user) return
    api.get('/notifications').then(r => setData(r.data)).catch(() => {})
  }, [user])

  // Close on outside click
  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAll = async () => {
    await api.patch('/notifications/read-all').catch(() => {})
    setData(d => ({ ...d, unread: 0, notifications: d.notifications.map(n => ({ ...n, is_read: true })) }))
  }

  const typeIcon = type => ({ info: 'ℹ️', success: '✅', warning: '⚠️', error: '❌' }[type] || 'ℹ️')

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
      >
        <HiOutlineBell className="w-5 h-5" />
        {data.unread > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-brand-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
            {data.unread > 9 ? '9+' : data.unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 glass border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <p className="font-heading font-semibold text-white text-sm">Notifications</p>
            <div className="flex items-center gap-2">
              {data.unread > 0 && (
                <button onClick={markAll} className="text-brand-400 text-xs hover:underline">
                  Mark all read
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-white">
                <HiX className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {data.notifications.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-3xl mb-2">🔔</p>
                <p className="text-slate-500 text-sm">No notifications yet</p>
              </div>
            ) : (
              data.notifications.map(n => (
                <div
                  key={n.id}
                  className={`px-4 py-3 border-b border-white/5 last:border-0 transition-colors ${
                    !n.is_read ? 'bg-brand-500/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="text-base mt-0.5">{typeIcon(n.type)}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm leading-snug ${n.is_read ? 'text-slate-400' : 'text-white font-medium'}`}>
                        {n.title}
                      </p>
                      {n.message && <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{n.message}</p>}
                      <p className="text-slate-600 text-[10px] mt-1">
                        {new Date(n.created_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' })}
                      </p>
                    </div>
                    {!n.is_read && <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0 mt-1.5" />}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
