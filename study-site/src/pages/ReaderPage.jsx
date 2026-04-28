import { Pause, Play, Upload } from 'lucide-react'
import JSZip from 'jszip'
import * as pdfjsLib from 'pdfjs-dist'
import { useEffect, useMemo, useRef, useState } from 'react'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

const extractSlidesFromPptx = async (file) => {
  const zip = await JSZip.loadAsync(await file.arrayBuffer())
  const parser = new DOMParser()
  const slideFiles = Object.keys(zip.files).filter((name) => name.startsWith('ppt/slides/slide') && name.endsWith('.xml')).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  const slides = []
  for (const slidePath of slideFiles) {
    const xml = await zip.file(slidePath)?.async('text')
    if (!xml) continue
    const doc = parser.parseFromString(xml, 'text/xml')
    const textNodes = Array.from(doc.getElementsByTagName('a:t')).map((node) => node.textContent?.trim() || '')
    slides.push(textNodes.filter(Boolean).join('\n'))
  }
  return slides
}

const extractFromPdf = async (file) => {
  const loadingTask = pdfjsLib.getDocument({ data: await file.arrayBuffer() })
  const pdf = await loadingTask.promise
  const pages = []
  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
    const page = await pdf.getPage(pageNo)
    const text = await page.getTextContent()
    pages.push(text.items.map((item) => ('str' in item ? item.str : '')).join(' '))
  }
  return pages
}

const summarizeText = (text = '') => {
  const lines = text.split(/\n|\./).map((x) => x.trim()).filter(Boolean)
  return lines.slice(0, 3).join('. ') + (lines.length > 3 ? '.' : '')
}

const examStyleExplain = (text = '') => {
  const lines = text.split(/\n|\./).map((x) => x.trim()).filter(Boolean).slice(0, 4)
  return `Definition: ${lines[0] || 'N/A'}. Key points: ${lines.slice(1).join('; ')}. Conclusion: Use this in exam with one example.`
}

export default function ReaderPage() {
  const [pages, setPages] = useState([])
  const [fileType, setFileType] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [voices, setVoices] = useState([])
  const [voiceGender, setVoiceGender] = useState('female')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [highlightWordIndex, setHighlightWordIndex] = useState(-1)
  const [helperText, setHelperText] = useState('')
  const words = useMemo(() => (pages[currentIndex] || '').split(/\s+/).filter(Boolean), [pages, currentIndex])
  const utteranceRef = useRef(null)

  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices())
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.cancel()
      window.speechSynthesis.onvoiceschanged = null
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  const chooseVoice = () => {
    const keys = voiceGender === 'female' ? ['female', 'zira', 'samantha'] : ['male', 'david', 'mark']
    return voices.find((v) => keys.some((k) => v.name.toLowerCase().includes(k))) || voices[0]
  }

  const speakPage = (index) => {
    const text = pages[index]
    if (!text) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = speed
    utterance.voice = chooseVoice()
    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        const part = text.slice(0, event.charIndex)
        setHighlightWordIndex(part.split(/\s+/).filter(Boolean).length)
      }
    }
    utterance.onend = () => {
      setHighlightWordIndex(-1)
      if (index + 1 < pages.length && !isPaused) {
        setCurrentIndex(index + 1)
        speakPage(index + 1)
      } else {
        setIsPlaying(false)
      }
    }
    utteranceRef.current = utterance
    setCurrentIndex(index)
    setIsPlaying(true)
    setIsPaused(false)
    window.speechSynthesis.speak(utterance)
  }

  const handleUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(file))
    const ext = file.name.toLowerCase()
    if (ext.endsWith('.pdf')) {
      setFileType('pdf')
      setPages(await extractFromPdf(file))
    } else if (ext.endsWith('.pptx')) {
      setFileType('pptx')
      setPages(await extractSlidesFromPptx(file))
    } else if (ext.endsWith('.txt') || ext.endsWith('.md')) {
      setFileType('text')
      const content = await file.text()
      setPages(content.split('\n').filter(Boolean))
    } else {
      setFileType('ppt')
      setPages(['Legacy .ppt preview can work, but structured extraction is limited. Convert to .pptx for best results.'])
    }
    setCurrentIndex(0)
  }

  return (
    <div className="mx-auto max-w-6xl p-4 pb-24 md:p-8">
      <h2 className="text-2xl font-bold">AI Notes Reader</h2>
      <div className="mt-4 rounded-2xl border bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-white"><Upload size={16} /> Upload File<input type="file" accept=".txt,.md,.pdf,.ppt,.pptx" className="hidden" onChange={handleUpload} /></label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => speakPage(currentIndex)} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-white" disabled={!pages.length}><Play size={16} /> Play</button>
          <button onClick={() => { if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); setIsPaused(false) } else { window.speechSynthesis.pause(); setIsPaused(true) } }} className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-white" disabled={!isPlaying}><Pause size={16} /> {isPaused ? 'Resume' : 'Pause'}</button>
          <label className="text-sm">Speed <input type="range" min="0.5" max="2" step="0.1" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} /> {speed.toFixed(1)}x</label>
          <select value={voiceGender} onChange={(e) => setVoiceGender(e.target.value)} className="rounded border px-2 py-1 dark:border-slate-600 dark:bg-slate-900"><option value="female">Female</option><option value="male">Male</option></select>
          <select value={currentIndex} onChange={(e) => setCurrentIndex(Number(e.target.value))} className="rounded border px-2 py-1 dark:border-slate-600 dark:bg-slate-900">{pages.map((_, i) => <option key={i} value={i}>{fileType === 'pdf' ? `Page ${i + 1}` : `Slide/Line ${i + 1}`}</option>)}</select>
          <button onClick={() => setHelperText(summarizeText(pages[currentIndex] || ''))} className="rounded bg-sky-600 px-3 py-2 text-white text-sm">Summarize this page/slide</button>
          <button onClick={() => setHelperText(examStyleExplain(pages[currentIndex] || ''))} className="rounded bg-violet-600 px-3 py-2 text-white text-sm">Explain like exam answer</button>
        </div>
        {helperText && <div className="mt-3 rounded-lg bg-indigo-50 p-3 text-sm dark:bg-indigo-900/30">{helperText}</div>}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border bg-slate-50 p-2 dark:border-slate-600 dark:bg-slate-900">
            <p className="px-2 py-1 text-xs font-semibold text-slate-500">Original Document View</p>
            {previewUrl ? <iframe title="Document preview" src={previewUrl} className="h-[420px] w-full rounded-lg border-0" /> : <p className="p-3 text-sm text-slate-500">Upload a file to preview.</p>}
          </div>
          <div className="max-h-[420px] overflow-y-auto rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-900">
            <p className="mb-2 text-xs font-semibold text-slate-500">Karaoke Reader (word highlight)</p>
            {words.length ? (
              <p className="leading-7">
                {words.map((word, idx) => <span key={`${word}-${idx}`} className={idx === highlightWordIndex ? 'rounded bg-yellow-200 px-1 text-black transition dark:bg-yellow-300' : ''}>{word} </span>)}
              </p>
            ) : <p className="text-slate-500">No text extracted yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
