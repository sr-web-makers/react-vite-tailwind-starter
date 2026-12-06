import { NavLink, Outlet } from 'react-router-dom'

const link = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? 'bg-brand-50 text-brand-900' : 'text-slate-600 hover:text-slate-900'
  }`

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <NavLink to="/" className="text-lg font-semibold text-slate-900">
            Starter
          </NavLink>
          <div className="flex gap-1">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/about" className={link}>About</NavLink>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Built by <a className="underline" href="https://srwebmakers.com">SR Web Makers</a>
      </footer>
    </div>
  )
}
