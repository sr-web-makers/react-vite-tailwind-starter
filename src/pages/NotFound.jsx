import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="text-slate-600">The page you asked for does not exist.</p>
      <Link className="font-medium text-brand-600 underline" to="/">Back to home</Link>
    </section>
  )
}
