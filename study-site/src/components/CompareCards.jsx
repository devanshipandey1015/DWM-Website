import { useState } from 'react'

const compareData = {
  'oltp-olap': {
    title: 'OLTP vs OLAP',
    left: { heading: 'OLTP', points: ['Day-to-day transactions', 'Short simple queries', 'Current operational data', 'High concurrency and updates'] },
    right: { heading: 'OLAP', points: ['Analytical decision support', 'Complex multidimensional queries', 'Historical consolidated data', 'Aggregation and drill-down operations'] },
  },
  'star-snowflake': {
    title: 'Star vs Snowflake',
    left: { heading: 'Star Schema', points: ['Denormalized dimensions', 'Simple joins, fast queries', 'Easy to understand', 'More redundant data'] },
    right: { heading: 'Snowflake Schema', points: ['Normalized dimensions', 'More joins, less redundancy', 'Better data integrity', 'Slightly complex structure'] },
  },
}

export default function CompareCards() {
  const [selected, setSelected] = useState('oltp-olap')
  const view = compareData[selected]

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-3 flex gap-2">
        <button onClick={() => setSelected('oltp-olap')} className={`rounded px-3 py-1 text-sm ${selected === 'oltp-olap' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>OLTP vs OLAP</button>
        <button onClick={() => setSelected('star-snowflake')} className={`rounded px-3 py-1 text-sm ${selected === 'star-snowflake' ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Star vs Snowflake</button>
      </div>
      <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-300">{view.title}</h4>
      <div className="mt-2 grid gap-3 md:grid-cols-2">
        {[view.left, view.right].map((card) => (
          <div key={card.heading} className="rounded-xl border border-dashed p-3 dark:border-slate-600">
            <p className="font-semibold">{card.heading}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {card.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
