import { BarChart3, BookOpen, Home, Library, ScanLine } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const items = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/module/1', label: 'Modules', icon: BookOpen },
  { path: '/flashcards', label: 'Cards', icon: Library },
  { path: '/quiz', label: 'Quiz', icon: BarChart3 },
  { path: '/reader', label: 'Reader', icon: ScanLine },
]

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 p-2 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 md:hidden">
      <div className="grid grid-cols-5 gap-1">
        {items.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `flex flex-col items-center rounded-lg py-1 text-[11px] ${isActive ? 'text-indigo-600' : 'text-slate-500 dark:text-slate-300'}`}>
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  )
}
