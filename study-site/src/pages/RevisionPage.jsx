import { useState } from 'react'
import { modulesData } from '../data/modulesData'
import { exportModuleCheatSheet } from '../utils/exportCheatSheet'

export default function RevisionPage() {
  const [module, setModule] = useState(1)
  const m = modulesData.find((x) => x.id === module)
  return (
    <div className="mx-auto max-w-5xl p-4 pb-24 md:p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Revision Sheet</h2>
        <div className="flex gap-2">
          <button onClick={() => exportModuleCheatSheet(m)} className="rounded-lg bg-emerald-600 px-3 py-2 text-white">Export Cheat Sheet PDF</button>
          <button onClick={() => window.print()} className="rounded-lg bg-indigo-600 px-3 py-2 text-white">Download / Print</button>
        </div>
      </div>
      <div className="my-3 flex gap-2">{[1, 2, 3].map((id) => <button key={id} onClick={() => setModule(id)} className={`rounded px-3 py-1 ${module === id ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Module {id}</button>)}</div>
      <div className="rounded-2xl border bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="font-bold">{m.title}</h3>
        {m.topics.map((t) => <div key={t.id} className="mt-3 rounded-lg bg-slate-100 p-3 dark:bg-slate-700/40"><p className="font-semibold">{t.title}</p><p className="text-sm">{t.remember}</p><p className="text-sm">{t.points.join(' | ')}</p></div>)}
      </div>
    </div>
  )
}
