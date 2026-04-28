import { useEffect, useMemo, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import BottomNav from './components/BottomNav'
import CommandPalette from './components/CommandPalette'
import Navbar from './components/Navbar'
import { modulesData } from './data/modulesData'
import AnalyticsPage from './pages/AnalyticsPage'
import BookmarksPage from './pages/BookmarksPage'
import FlashcardsPage from './pages/FlashcardsPage'
import HomePage from './pages/HomePage'
import ModulePage from './pages/ModulePage'
import QuizPage from './pages/QuizPage'
import ReaderPage from './pages/ReaderPage'
import RevisionPage from './pages/RevisionPage'

const STORAGE = 'dwm-study-app-v2'
const initialState = {
  completedTopics: [],
  bookmarkedTopics: [],
  quizScores: {},
  darkMode: false,
  themePreset: 'classic',
  analytics: { timePerModule: {}, accuracy: {}, totalSessions: 1 },
}

const useAppState = () => {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(STORAGE)
    return raw ? JSON.parse(raw) : initialState
  })
  useEffect(() => localStorage.setItem(STORAGE, JSON.stringify(state)), [state])
  return [state, setState]
}

const applyThemePreset = (preset) => {
  const root = document.documentElement
  root.classList.remove('theme-neon', 'theme-calm', 'theme-contrast')
  if (preset === 'neon') root.classList.add('theme-neon')
  if (preset === 'calm') root.classList.add('theme-calm')
  if (preset === 'contrast') root.classList.add('theme-contrast')
}

export default function App() {
  const [state, setState] = useAppState()
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode)
    applyThemePreset(state.themePreset || 'classic')
  }, [state.darkMode, state.themePreset])

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const totalTopics = useMemo(() => modulesData.reduce((sum, m) => sum + m.topics.length, 0), [])
  const progress = Math.round((state.completedTopics.length / totalTopics) * 100)
  const moduleProgress = useMemo(() => {
    const out = {}
    modulesData.forEach((m) => {
      const done = state.completedTopics.filter((x) => x.startsWith(`${m.id}:`)).length
      out[m.id] = Math.round((done / m.topics.length) * 100)
    })
    return out
  }, [state.completedTopics])

  const moduleCommands = modulesData.flatMap((m) => m.topics.map((t) => ({ label: `${m.title}: ${t.title}`, path: `/module/${m.id}` })))

  const onStudyEvent = (moduleId, type) => {
    setState((s) => ({
      ...s,
      analytics: {
        ...s.analytics,
        totalSessions: (s.analytics.totalSessions || 1) + 1,
        timePerModule: { ...s.analytics.timePerModule, [moduleId]: (s.analytics.timePerModule[moduleId] || 0) + 1 },
      },
    }))
    if (type === 'quiz-complete') {
      setState((s) => ({
        ...s,
        analytics: {
          ...s.analytics,
          accuracy: {
            ...s.analytics.accuracy,
            [moduleId]: s.quizScores[`module${moduleId}`] || s.analytics.accuracy[moduleId] || 0,
          },
        },
      }))
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <Navbar darkMode={state.darkMode} onToggleTheme={() => setState((s) => ({ ...s, darkMode: !s.darkMode }))} onOpenPalette={() => setPaletteOpen(true)} />
      <div className="mx-auto max-w-6xl px-4 pt-2">
        <label className="text-xs text-slate-500">Theme Preset:
          <select value={state.themePreset} onChange={(e) => setState((s) => ({ ...s, themePreset: e.target.value }))} className="ml-2 rounded border px-2 py-1 dark:border-slate-600 dark:bg-slate-800">
            <option value="classic">Classic</option>
            <option value="neon">Neon</option>
            <option value="calm">Calm</option>
            <option value="contrast">High-Contrast</option>
          </select>
        </label>
      </div>
      <Routes>
        <Route path="/" element={<HomePage progress={progress} moduleProgress={moduleProgress} />} />
        <Route path="/module/:id" element={<ModulePage state={state} setState={setState} onStudyEvent={onStudyEvent} />} />
        <Route path="/flashcards" element={<FlashcardsPage onStudyEvent={onStudyEvent} />} />
        <Route path="/quiz" element={<QuizPage state={state} setState={setState} onStudyEvent={onStudyEvent} />} />
        <Route path="/revision" element={<RevisionPage />} />
        <Route path="/bookmarks" element={<BookmarksPage state={state} />} />
        <Route path="/reader" element={<ReaderPage />} />
        <Route path="/analytics" element={<AnalyticsPage analytics={state.analytics} state={state} />} />
      </Routes>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} moduleCommands={moduleCommands} />
      <BottomNav />
    </div>
  )
}
