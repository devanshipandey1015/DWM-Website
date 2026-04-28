import { useState } from 'react'
import { flashcardsData } from '../data/flashcardsData'

export default function FlashcardsPage({ onStudyEvent }) {
  const [module, setModule] = useState(1)
  const [flip, setFlip] = useState({})
  return (
    <div className="mx-auto max-w-6xl p-4 pb-24 md:p-8">
      <h2 className="text-2xl font-bold">Flashcards</h2>
      <div className="my-3 flex gap-2">{[1, 2, 3].map((m) => <button key={m} onClick={() => setModule(m)} className={`rounded px-3 py-1 ${module === m ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Module {m}</button>)}</div>
      <div className="grid gap-3 md:grid-cols-2">
        {flashcardsData[module].map((f, i) => (
          <button
            key={f.q}
            onClick={() => {
              setFlip((s) => ({ ...s, [i]: !s[i] }))
              onStudyEvent(module, 'flashcard-flip')
            }}
            className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 p-4 text-left shadow transition hover:scale-[1.01] dark:border-slate-700 dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900"
          >
            <p className="text-xs text-indigo-600 dark:text-indigo-300">Click to flip</p>
            <p className="mt-2 font-semibold">{flip[i] ? f.a : f.q}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
