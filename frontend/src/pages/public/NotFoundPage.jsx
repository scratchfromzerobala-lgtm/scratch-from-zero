import { Link } from 'react-router-dom'
export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-900 text-center px-4">
      <div>
        <p className="font-heading font-black text-8xl gradient-text mb-4">404</p>
        <h1 className="font-heading font-bold text-white text-2xl mb-3">Page Not Found</h1>
        <p className="text-slate-400 text-sm mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">← Go Home</Link>
      </div>
    </div>
  )
}
