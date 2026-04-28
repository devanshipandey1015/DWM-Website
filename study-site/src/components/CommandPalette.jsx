import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CommandPalette({ open, onClose, moduleCommands }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const baseCommands = useMemo(
    () => [
      { label: 'Go to Home', path: '/' },
      { label: 'Go to Flashcards', path: '/flashcards' },
      { label: 'Go to Quiz', path: '/quiz' },
      { label: 'Go to Revision', path: '/revision' },
      { label: 'Go to Reader', path: '/reader' },
      { label: 'Go to Analytics', path: '/analytics' },
    ],
    [],
  )

  const commands = useMemo(() => [...baseCommands, ...moduleCommands], [baseCommands, moduleCommands])
  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 bg-black/40 p-4" onClick={onClose}>
      <div className="mx-auto mt-20 max-w-2xl rounded-2xl bg-white p-4 shadow-2xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search pages/topics..." className="w-full rounded-lg border p-2 dark:border-slate-600 dark:bg-slate-800" />
        <div className="mt-3 max-h-80 overflow-y-auto">
          {filtered.map((item) => (
            <button
              key={`${item.label}-${item.path}`}
              onClick={() => {
                navigate(item.path)
                onClose()
              }}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
