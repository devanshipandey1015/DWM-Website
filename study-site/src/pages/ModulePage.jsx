import { Bookmark, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import CompareCards from '../components/CompareCards'
import { modulesData } from '../data/modulesData'

export default function ModulePage({ state, setState, onStudyEvent }) {
  const { id } = useParams()
  const module = useMemo(() => modulesData.find((m) => String(m.id) === id), [id])
  const [search, setSearch] = useState('')
  const [active, setActive] = useState(module?.topics[0]?.id)
  const [donePulse, setDonePulse] = useState(false)

  if (!module) return <div className="p-8">Module not found.</div>
  const visible = module.topics.filter((t) => `${t.title} ${t.explanation}`.toLowerCase().includes(search.toLowerCase()))
  const topic = module.topics.find((t) => t.id === active) || visible[0]

  const markDone = (topicId) => {
    setState((s) => ({ ...s, completedTopics: [...new Set([...s.completedTopics, `${module.id}:${topicId}`])] }))
    setDonePulse(true)
    onStudyEvent(module.id, 'topic-complete')
    setTimeout(() => setDonePulse(false), 500)
  }

  const toggleBookmark = (topicId) => setState((s) => ({
    ...s,
    bookmarkedTopics: s.bookmarkedTopics.includes(`${module.id}:${topicId}`)
      ? s.bookmarkedTopics.filter((x) => x !== `${module.id}:${topicId}`)
      : [...s.bookmarkedTopics, `${module.id}:${topicId}`],
  }))

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4 pb-24 md:grid-cols-[280px_1fr] md:p-8">
      <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h2 className="font-semibold">{module.title}</h2>
        <div className="mt-3 flex items-center gap-2 rounded-lg border px-2 py-1 dark:border-slate-600"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Search topic..." /></div>
        <div className="mt-3 space-y-2">{visible.map((t) => <button key={t.id} onClick={() => setActive(t.id)} className={`w-full rounded-lg px-3 py-2 text-left text-sm ${active === t.id ? 'bg-indigo-100 dark:bg-indigo-900/40' : 'bg-slate-100 dark:bg-slate-700/30'}`}>{t.title}</button>)}</div>
      </aside>
      {topic && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-start justify-between gap-3"><h3 className="text-xl font-bold">{topic.title}</h3><button onClick={() => toggleBookmark(topic.id)} className="rounded-lg border p-2 dark:border-slate-600"><Bookmark size={16} /></button></div>
          {topic.important && <span className="mt-2 inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-200">Important for Exam</span>}
          <p className="mt-4">{topic.explanation}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">{topic.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="mt-4 rounded-xl bg-amber-100 p-3 text-sm dark:bg-amber-900/20"><strong>Remember This:</strong> {topic.remember}</div>
          <div className="mt-3 rounded-xl bg-emerald-100 p-3 text-sm dark:bg-emerald-900/20"><strong>Example:</strong> {topic.example}</div>
          {module.id === 1 && <CompareCards />}
          <button onClick={() => markDone(topic.id)} className={`mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-white transition ${donePulse ? 'animate-pulse' : ''}`}>Mark Topic Completed</button>
        </section>
      )}
    </div>
  )
}
