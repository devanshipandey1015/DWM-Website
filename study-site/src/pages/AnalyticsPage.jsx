import { modulesData } from '../data/modulesData'

export default function AnalyticsPage({ analytics, state }) {
  const totalTopics = modulesData.reduce((acc, m) => acc + m.topics.length, 0)
  const completionVelocity = ((state.completedTopics.length / Math.max(1, analytics.totalSessions)) * 100).toFixed(1)
  return (
    <div className="mx-auto max-w-6xl p-4 pb-24 md:p-8">
      <h2 className="text-2xl font-bold">Study Analytics Dashboard</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-500">Time per Module (events)</p>{[1, 2, 3].map((id) => <p key={id}>Module {id}: {analytics.timePerModule[id] || 0}</p>)}</div>
        <div className="rounded-xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-500">Accuracy Trends</p>{[1, 2, 3].map((id) => <p key={id}>Module {id}: {(analytics.accuracy[id] ?? state.quizScores[`module${id}`] ?? 0)}%</p>)}</div>
        <div className="rounded-xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800"><p className="text-sm text-slate-500">Completion Velocity</p><p>{completionVelocity}% topics/session</p><p className="text-xs text-slate-500">Completed {state.completedTopics.length}/{totalTopics}</p></div>
      </div>
    </div>
  )
}
