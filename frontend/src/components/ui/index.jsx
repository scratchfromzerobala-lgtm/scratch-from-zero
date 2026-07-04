// ── Spinner ───────────────────────────────────────────────────
export function Spinner({ size = 'md', className = '' }) {
  const s = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }[size]
  return (
    <div className={`${s} border-2 border-brand-500 border-t-transparent rounded-full animate-spin ${className}`} />
  )
}

// ── PageLoader ────────────────────────────────────────────────
export function PageLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
      <Spinner size="lg" />
      <p className="text-slate-500 text-sm">Loading...</p>
    </div>
  )
}

// ── EmptyState ────────────────────────────────────────────────
export function EmptyState({ icon = '📭', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-heading font-semibold text-white text-lg mb-2">{title}</h3>
      {description && <p className="text-slate-500 text-sm max-w-xs mb-6">{description}</p>}
      {action}
    </div>
  )
}

// ── StatCard ──────────────────────────────────────────────────
export function StatCard({ label, value, icon, color = 'text-brand-400', sub }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">{label}</p>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <p className={`font-heading font-extrabold text-3xl ${color} mb-1`}>{value}</p>
      {sub && <p className="text-slate-500 text-xs">{sub}</p>}
    </div>
  )
}

// ── ProgressBar ───────────────────────────────────────────────
export function ProgressBar({ value = 0, max = 100, showLabel = true, color = 'from-brand-500 to-brand-400' }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div>
      {showLabel && (
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-500">Progress</span>
          <span className="text-brand-400 font-semibold">{pct}%</span>
        </div>
      )}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, maxWidth = 'max-w-lg' }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative z-10 w-full ${maxWidth} glass border border-white/10 rounded-2xl shadow-2xl`}>
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <h2 className="font-heading font-semibold text-white text-lg">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl leading-none">×</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}

// ── Badge ─────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const map = {
    active:       'badge-blue',
    completed:    'badge-green',
    pending:      'badge-orange',
    submitted:    'badge-blue',
    reviewed:     'badge-green',
    scheduled:    'badge-purple',
    new:          'badge-orange',
    won:          'badge-green',
    lost:         'text-red-300 bg-red-500/20 border border-red-500/30',
    paused:       'badge-orange',
    cancelled:    'text-red-300 bg-red-500/20 border border-red-500/30',
  }
  return (
    <span className={`badge ${map[status] || 'badge-blue'} capitalize`}>{status}</span>
  )
}

// ── Table ─────────────────────────────────────────────────────
export function Table({ headers, children, empty }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/5">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/5 bg-white/2">
            {headers.map(h => (
              <th key={h} className="text-left px-4 py-3 text-slate-400 text-xs font-heading uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
        </tbody>
      </table>
      {empty}
    </div>
  )
}

export function Tr({ children, onClick }) {
  return (
    <tr
      onClick={onClick}
      className={`border-b border-white/5 last:border-0 hover:bg-white/2 transition-colors ${onClick ? 'cursor-pointer' : ''}`}
    >
      {children}
    </tr>
  )
}

export function Td({ children, className = '' }) {
  return <td className={`px-4 py-3 text-slate-300 ${className}`}>{children}</td>
}
