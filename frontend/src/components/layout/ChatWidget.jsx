import { useState, useRef, useEffect } from 'react'
import api from '@/utils/api'
import { HiOutlineChatAlt2, HiX, HiOutlinePaperAirplane } from 'react-icons/hi'

const GREETING = {
  role: 'assistant',
  content: "Hi! I'm the Scratch From Zero assistant. Ask me about our courses, services, or the internship program — I'm happy to help.",
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, open])

  const send = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || sending) return

    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setSending(true)

    try {
      // Send recent history (client-side only — nothing is persisted server-side)
      // so the assistant has conversational context.
      const history = nextMessages.filter(m => m !== GREETING).slice(-8)
      const res = await api.post('/chat', { message: text, history })
      setMessages(m => [...m, { role: 'assistant', content: res.data.reply }])
    } catch (err) {
      const msg = err.response?.data?.message || "Sorry, something went wrong. Please try again or use the contact form."
      setMessages(m => [...m, { role: 'assistant', content: msg }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[92vw] max-w-sm h-[70vh] max-h-[520px] glass border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/5 bg-dark-800/80 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shrink-0">
                <HiOutlineChatAlt2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-heading font-semibold text-white text-sm leading-tight">Ask Us Anything</p>
                <p className="text-slate-500 text-[11px]">Usually replies instantly</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5" aria-label="Close chat">
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-br-sm'
                      : 'bg-white/5 border border-white/5 text-slate-300 rounded-bl-sm'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-sm px-3.5 py-2.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse-slow" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse-slow [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500 animate-pulse-slow [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={send} className="p-3 border-t border-white/5 flex items-center gap-2 shrink-0">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about a course, fees, internships..."
              maxLength={500}
              className="input-field flex-1 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white disabled:opacity-50 transition-opacity"
              aria-label="Send message"
            >
              <HiOutlinePaperAirplane className="w-5 h-5 rotate-90" />
            </button>
          </form>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow-blue flex items-center justify-center text-white hover:scale-105 transition-transform ml-auto"
        aria-label={open ? 'Close chat' : 'Open chat'}
      >
        {open ? <HiX className="w-6 h-6" /> : <HiOutlineChatAlt2 className="w-6 h-6" />}
      </button>
    </div>
  )
}