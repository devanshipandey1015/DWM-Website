import { Moon, Search, Sun } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  { path: '/', label: 'Home' },
  { path: '/flashcards', label: 'Flashcards' },
  { path: '/quiz', label: 'Quiz' },
  { path: '/revision', label: 'Revision' },
  { path: '/bookmarks', label: 'Bookmarks' },
  { path: '/reader', label: 'Reader' },
  { path: '/analytics', label: 'Analytics' },
]

export default function Navbar({ darkMode, onToggleTheme, onOpenPalette }) {
  return (
    <nav className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link to="/" className="font-bold text-indigo-600 dark:text-indigo-300">DWM Study Hub</Link>
        <div className="hidden gap-4 text-sm md:flex">
          {links.map((r) => (
            <NavLink key={r.path} to={r.path} className={({ isActive }) => (isActive ? 'text-indigo-600 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300')}>
              {r.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onOpenPalette} className="rounded-lg border px-2 py-1 text-xs dark:border-slate-600">
            <span className="inline-flex items-center gap-1"><Search size={12} /> Ctrl+K</span>
          </button>
          <button onClick={onToggleTheme} className="rounded-lg border px-2 py-1 dark:border-slate-600">{darkMode ? <Sun size={16} /> : <Moon size={16} />}</button>
        </div>
      </div>
    </nav>
  )
}
