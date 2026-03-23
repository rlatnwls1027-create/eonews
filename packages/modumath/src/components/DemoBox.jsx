import { useState, useEffect, useRef } from 'react'
import { demoSequences } from '../data/materials'

export default function DemoBox() {
  const [seqIdx, setSeqIdx] = useState(0)
  const [phase, setPhase] = useState('typing')
  const [charIdx, setCharIdx] = useState(0)
  const [showTags, setShowTags] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const timerRef = useRef(null)
  const seq = demoSequences[seqIdx]

  useEffect(() => {
    const run = () => {
      if (phase === 'typing') {
        setShowTags(true)
        setActiveStep(1)
        if (charIdx <= seq.prompt.length) {
          timerRef.current = setTimeout(() => setCharIdx((c) => c + 1), 30)
        } else {
          setPhase('showing')
        }
      } else if (phase === 'showing') {
        setActiveStep(2)
        setShowResults(true)
        timerRef.current = setTimeout(() => setPhase('wait'), 3200)
      } else if (phase === 'wait') {
        setPhase('clear')
      } else if (phase === 'clear') {
        setShowTags(false)
        setShowResults(false)
        setCharIdx(0)
        setActiveStep(0)
        timerRef.current = setTimeout(() => {
          setSeqIdx((i) => (i + 1) % demoSequences.length)
          setPhase('typing')
        }, 700)
      }
    }
    if (phase === 'typing') run()
    else timerRef.current = setTimeout(run, phase === 'showing' ? 500 : 0)
    return () => clearTimeout(timerRef.current)
  }, [phase, charIdx, seq.prompt.length, seqIdx])

  const steps = ['학년·단원 선택', 'AI 생성 요청', '자료 완성']

  return (
    <div className="w-full max-w-[640px] mx-auto bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-card-hover">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 text-center text-[11px] text-gray-400 font-bold">모두의수학 AI 생성기</div>
      </div>

      {/* Steps */}
      <div className="flex border-b border-gray-100">
        {steps.map((s, i) => (
          <div key={s} className={`flex-1 py-2 text-center text-[10px] font-bold border-b-2 transition-all ${
            activeStep === i ? 'text-key border-key' : i < activeStep ? 'text-green-500 border-transparent' : 'text-gray-400 border-transparent'
          }`}>
            {i < activeStep ? '✓ ' : `${i + 1}. `}{s}
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="px-4 pt-3 flex gap-2 flex-wrap min-h-[36px]">
        {showTags && seq.tags.map((tag) => (
          <span key={tag} className="text-[11px] font-bold text-key bg-key-50 px-2.5 py-1 rounded-full animate-fade-in">
            {tag}
          </span>
        ))}
      </div>

      {/* Prompt */}
      <div className="px-4 py-2.5">
        <div className="border border-gray-200 rounded-xl bg-white p-3 min-h-[60px] text-[13px] text-gray-700 leading-relaxed text-left">
          {seq.prompt.slice(0, charIdx)}
          <span className="inline-block w-0.5 h-4 bg-key align-middle ml-0.5 animate-pulse" />
        </div>
      </div>

      {/* Results */}
      <div className="px-4 pb-4 flex gap-2 flex-wrap min-h-[20px]">
        {showResults && seq.results.map((r, i) => (
          <div key={r.name} className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-[12px] font-bold text-gray-700 animate-scale-in" style={{ animationDelay: `${i * 120}ms` }}>
            <span className="text-lg">{r.icon}</span>
            <div>
              <div>{r.name}</div>
              <div className="text-[10px] text-gray-400 font-medium">{r.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scale-in { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: scale(1); } }
        .animate-fade-in { animation: fade-in .25s forwards; }
        .animate-scale-in { animation: scale-in .25s forwards; }
      `}</style>
    </div>
  )
}
