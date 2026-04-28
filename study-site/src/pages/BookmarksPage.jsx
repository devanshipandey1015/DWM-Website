import { modulesData } from '../data/modulesData'

export default function BookmarksPage({ state }) {
  const items = state.bookmarkedTopics.map((key) => {
    const [mid, tid] = key.split(':')
    const mod = modulesData.find((m) => String(m.id) === mid)
    const topic = mod?.topics.find((t) => t.id === tid)
    return { key, mod, topic }
  }).filter((x) => x.topic)

  return (
    <div className="mx-auto max-w-5xl p-4 pb-24 md:p-8">
      <h2 className="text-2xl font-bold">Bookmarked Topics</h2>
      <div className="mt-4 space-y-3">
        {items.length ? items.map((i) => <div key={i.key} className="rounded-xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800"><p className="font-semibold">{i.mod.title}</p><p>{i.topic.title}</p><p className="text-sm text-slate-600 dark:text-slate-300">{i.topic.remember}</p></div>) : <p>No bookmarks yet.</p>}
      </div>
    </div>
  )
}
