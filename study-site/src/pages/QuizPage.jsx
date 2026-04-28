import { useEffect, useState } from 'react'
import { quizData } from '../data/quizData'

export default function QuizPage({ state, setState, onStudyEvent }) {
  const [module, setModule] = useState(1)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [scorePulse, setScorePulse] = useState(false)
  const data = quizData.find((q) => q.module === module).questions
  const q = data[index]
  const finished = index >= data.length
  const score = answers.filter((a, i) => a === data[i].answer).length

  const submit = (opt) => {
    setAnswers((a) => [...a, opt])
    setIndex((i) => i + 1)
  }

  const retry = () => {
    setIndex(0)
    setAnswers([])
  }

  useEffect(() => {
    if (finished) {
      setState((s) => ({ ...s, quizScores: { ...s.quizScores, [`module${module}`]: score } }))
      setScorePulse(true)
      onStudyEvent(module, 'quiz-complete')
      setTimeout(() => setScorePulse(false), 700)
    }
  }, [finished, module, onStudyEvent, score, setState])

  return (
    <div className="mx-auto max-w-4xl p-4 pb-24 md:p-8">
      <h2 className="text-2xl font-bold">Quiz</h2>
      <div className="my-3 flex gap-2">{[1, 2, 3].map((m) => <button key={m} onClick={() => { setModule(m); retry() }} className={`rounded px-3 py-1 ${module === m ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Module {m}</button>)}</div>
      {!finished ? (
        <div className="rounded-2xl border bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-sm text-slate-500">Q{index + 1}/{data.length}</p>
          <h3 className="mt-2 font-semibold">{q.q}</h3>
          <div className="mt-3 space-y-2">{q.options.map((o, i) => <button key={o} onClick={() => submit(i)} className="block w-full rounded-lg border px-3 py-2 text-left dark:border-slate-600">{o}</button>)}</div>
        </div>
      ) : (
        <div className={`rounded-2xl border bg-white p-5 dark:border-slate-700 dark:bg-slate-800 ${scorePulse ? 'animate-pulse' : ''}`}>
          <h3 className="text-xl font-bold">Score: {score}/{data.length}</h3>
          <div className="mt-4 space-y-3">{data.map((item, i) => <div key={item.q} className="rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-700/40"><p className="font-semibold">{item.q}</p><p>Your answer: {item.options[answers[i]] || 'Not answered'}</p><p>Correct: {item.options[item.answer]}</p><p className="text-slate-600 dark:text-slate-300">{item.exp}</p></div>)}</div>
          <button onClick={retry} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-white">Retry</button>
        </div>
      )}
    </div>
  )
}
