import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { grades, units, quickCreateItems } from '../data/materials'

export default function Generate() {
  const navigate = useNavigate()
  const { genStep, setGenStep, genGrade, setGenGrade, genUnit, setGenUnit, genType, setGenType, genOptions, setGenOptions, resetGen } = useStore()
  const [generating, setGenerating] = useState(false)
  const [result, setResult] = useState(null)

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setResult({
        type: genType || '워크시트',
        grade: genGrade || '초3',
        unit: genUnit || '사칙 연산',
        items: genOptions.count,
        preview: [
          '1. 삼각형의 넓이를 구하세요. 밑변 = 6cm, 높이 = 4cm',
          '2. 사각형의 넓이를 구하세요. 가로 = 5cm, 세로 = 3cm',
          '3. 넓이가 24cm²인 직사각형의 가로가 8cm일 때 세로는?',
          '4. 삼각형과 직사각형 중 넓이가 더 큰 것을 고르세요.',
          '5. 평행사변형의 넓이를 구하는 공식을 쓰세요.',
        ],
      })
      setGenStep(4)
    }, 2000)
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      {/* Ethics */}
      <div className="flex items-center gap-2.5 bg-amber-50 rounded-xl px-4 py-3 mb-6 text-[12px] text-amber-800 font-medium">
        <span className="flex-shrink-0">🛡️</span>
        AI 생성 자료는 교육부 AI 윤리 가이드라인 범위 내에서만 제작됩니다.
      </div>

      {/* Steps */}
      <div className="flex gap-1.5 mb-8">
        {['학년·단원', '자료 종류', '세부 옵션', '미리보기'].map((s, i) => (
          <div key={s} className={`flex-1 text-center py-2 rounded-full text-[11px] font-bold transition-all ${
            genStep === i + 1 ? 'bg-key text-white' : i + 1 < genStep ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'
          }`}>
            {i + 1 < genStep ? '✓ ' : ''}{s}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {genStep === 1 && (
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">학년과 단원을 선택하세요</h2>
          <div className="mb-6">
            <div className="text-[12px] font-bold text-gray-400 mb-3">학년</div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
              {grades.map((g) => (
                <button key={g} onClick={() => setGenGrade(g)} className={`py-2.5 rounded-xl text-[12px] font-bold transition-all ${
                  genGrade === g ? 'bg-key text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}>{g}</button>
              ))}
            </div>
          </div>
          <div className="mb-8">
            <div className="text-[12px] font-bold text-gray-400 mb-3">단원</div>
            <div className="flex flex-wrap gap-1.5">
              {units.filter((u) => u !== '전체').map((u) => (
                <button key={u} onClick={() => setGenUnit(u)} className={`px-5 py-2.5 rounded-xl text-[12px] font-bold transition-all ${
                  genUnit === u ? 'bg-key text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}>{u}</button>
              ))}
            </div>
          </div>
          <button disabled={!genGrade || !genUnit} onClick={() => setGenStep(2)} className="w-full py-3 rounded-full bg-gray-900 text-white text-[14px] font-bold disabled:opacity-30 hover:bg-gray-800 transition-all">
            다음 →
          </button>
        </div>
      )}

      {/* Step 2 */}
      {genStep === 2 && (
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">자료 종류를 선택하세요</h2>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {quickCreateItems.map((item) => (
              <div key={item.name} onClick={() => setGenType(item.name)} className={`p-5 text-center rounded-2xl border-2 cursor-pointer transition-all ${
                genType === item.name ? 'border-key bg-key-50' : 'border-gray-100 hover:border-key'
              }`}>
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-[13px] font-extrabold text-gray-900">{item.name}</div>
                <div className="text-[11px] text-gray-400">{item.desc}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => setGenStep(1)} className="flex-1 py-3 rounded-full bg-gray-100 text-gray-600 text-[14px] font-bold">← 이전</button>
            <button disabled={!genType} onClick={() => setGenStep(3)} className="flex-1 py-3 rounded-full bg-gray-900 text-white text-[14px] font-bold disabled:opacity-30">다음 →</button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {genStep === 3 && (
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 mb-6">세부 옵션</h2>
          <div className="space-y-6 mb-8">
            <div>
              <div className="text-[12px] font-bold text-gray-400 mb-3">문항 수</div>
              <div className="flex gap-1.5">
                {[5, 10, 15, 20].map((n) => (
                  <button key={n} onClick={() => setGenOptions({ count: n })} className={`flex-1 py-2.5 rounded-xl text-[12px] font-bold transition-all ${
                    genOptions.count === n ? 'bg-key text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}>{n}개</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[12px] font-bold text-gray-400 mb-3">난이도</div>
              <div className="flex gap-1.5">
                {['쉬움', '보통', '어려움'].map((d) => (
                  <button key={d} onClick={() => setGenOptions({ difficulty: d })} className={`flex-1 py-2.5 rounded-xl text-[12px] font-bold transition-all ${
                    genOptions.difficulty === d ? 'bg-key text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[12px] font-bold text-gray-400 mb-3">포함 개념 (선택)</div>
              <input value={genOptions.concepts} onChange={(e) => setGenOptions({ concepts: e.target.value })} className="w-full py-2.5 px-4 bg-gray-50 border border-gray-200 rounded-xl text-[13px] outline-none focus:border-key" placeholder="예: 삼각형 넓이, 평행사변형..." />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setGenStep(2)} className="flex-1 py-3 rounded-full bg-gray-100 text-gray-600 text-[14px] font-bold">← 이전</button>
            <button onClick={handleGenerate} className="flex-1 py-3 rounded-full bg-key text-white text-[14px] font-bold hover:bg-key-600 transition-all">
              {generating ? '생성 중...' : '✨ AI로 만들기'}
            </button>
          </div>
          {generating && (
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-key border-t-transparent rounded-full animate-spin" />
              <span className="text-[13px] text-gray-400">AI가 자료를 생성하고 있습니다</span>
            </div>
          )}
        </div>
      )}

      {/* Step 4 */}
      {genStep === 4 && result && (
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 mb-2">자료가 완성되었습니다!</h2>
          <p className="text-[13px] text-gray-400 mb-6">{result.grade} · {result.unit} · {result.type} · {result.items}문항</p>
          <div className="bg-gray-50 rounded-2xl p-6 mb-6 border border-gray-100">
            <div className="text-[14px] text-gray-700 leading-[2] space-y-1.5">
              {result.preview.map((line, i) => <div key={i}>{line}</div>)}
              <div className="text-gray-400 italic mt-2">... {result.items - result.preview.length}개 문항 더</div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-5 py-2.5 rounded-full transition-all">💾 저장</button>
            <button className="text-[13px] font-bold text-white bg-gray-900 hover:bg-gray-800 px-5 py-2.5 rounded-full transition-all">📤 공유</button>
            <button onClick={() => setGenStep(3)} className="text-[13px] font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full transition-all">수정</button>
            <button className="text-[13px] font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full transition-all">📥 PDF</button>
          </div>
          <button onClick={() => { resetGen(); setResult(null) }} className="mt-4 text-[12px] font-bold text-key hover:underline">
            새 자료 만들기 →
          </button>
        </div>
      )}
    </div>
  )
}
