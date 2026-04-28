import { Link } from 'react-router-dom'
import ProgressRing from '../components/ProgressRing'
import { modulesData, quickActions } from '../data/modulesData'

export default function HomePage({ progress, moduleProgress }) {
  return (
    <div className="mx-auto max-w-6xl p-4 pb-20 md:p-8">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white shadow-lg">
        <p className="mb-2 text-lg font-semibold text-indigo-50">Hello Suyash!</p>
        <h1 className="text-3xl font-bold">DWM Interactive Study Dashboard</h1>
        <p className="mt-2 text-indigo-100">Focused on exam prep, viva clarity, and last-minute revision.</p>
        <div className="mt-4 h-3 w-full rounded-full bg-white/30"><div className="h-3 rounded-full bg-white transition-all duration-700" style={{ width: `${progress}%` }} /></div>
        <p className="mt-1 text-sm">Study Progress: {progress}%</p>
        <div className="mt-4 flex flex-wrap gap-2">{[...quickActions, { label: 'AI Reader', path: '/reader' }, { label: 'Analytics', path: '/analytics' }].map((a) => <Link key={a.path} to={a.path} className="rounded-xl bg-white/20 px-3 py-2 text-sm hover:bg-white/30">{a.label}</Link>)}</div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {modulesData.map((m) => (
          <Link key={m.id} to={`/module/${m.id}`} className="rounded-2xl border border-slate-200 bg-white p-4 shadow transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">{m.title}</h3>
              <ProgressRing value={moduleProgress[m.id] || 0} size={58} stroke={7} />
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{m.short}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
