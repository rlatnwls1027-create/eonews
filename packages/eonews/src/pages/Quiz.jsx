import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { articles, popularArticles } from '../data/articles'

const allArticles = [...articles, ...popularArticles]

const mockQuizzes = {
  vocab: [
    { q: 'agreement', options: ['합의', '반대', '취소', '연기'], answer: 0 },
    { q: 'emissions', options: ['수입', '배출', '전시', '증발'], answer: 1 },
    { q: 'landmark', options: ['땅표시', '건물', '획기적인', '기념비'], answer: 2 },
    { q: 'unprecedented', options: ['예측된', '전례 없는', '반복적인', '일반적인'], answer: 1 },
    { q: 'binding', options: ['묶는', '풀어주는', '구속력 있는', '자유로운'], answer: 2 },
    { q: 'transition', options: ['전통', '전환', '번역', '전송'], answer: 1 },
    { q: 'renewable', options: ['재생 가능한', '소비적인', '한정된', '고갈된'], answer: 0 },
    { q: 'climate', options: ['날씨', '기후', '온도', '습도'], answer: 1 },
  ],
  '5w1h': [
    { q: 'How many nations signed the agreement?', options: ['100', '150', '195', '200'], answer: 2 },
    { q: 'What is the main goal of the deal?', options: ['경제 성장', '탄소 배출 감소', '무역 협정', '군사 동맹'], answer: 1 },
    { q: 'Where did the summit take place?', options: ['WHO', 'NATO', 'UN', 'EU'], answer: 2 },
    { q: 'What temperature limit was agreed upon?', options: ['1.0°C', '1.5°C', '2.0°C', '2.5°C'], answer: 1 },
    { q: 'By when must developed nations cut emissions by 60%?', options: ['2030', '2035', '2040', '2050'], answer: 1 },
  ],
}

export default function Quiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const article = allArticles.find((a) => a.id === id) || allArticles[0]
  const [quizType, setQuizType] = useState(null)
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState([])

  const questions = quizType ? mockQuizzes[quizType] || [] : []
  const q = questions[current]

  const handleSelect = (idx) => {
    if (selected !== null) return
    setSelected(idx)
    const correct = idx === q.answer
    if (correct) setScore((s) => s + 1)
    setAnswers((a) => [...a, { idx, correct }])
    setShowResult(true)
    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent((c) => c + 1)
        setSelected(null)
        setShowResult(false)
      } else {
        setFinished(true)
      }
    }, 1200)
  }

  // Quiz type selection
  if (!quizType) {
    return (
      <div className="max-w-xl mx-auto px-6 pt-8 pb-24">
        <button onClick={() => navigate(-1)} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 mb-8 transition-colors">← 뒤로</button>
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">퀴즈 유형 선택</h2>
        <p className="text-[14px] text-gray-400 mb-8 leading-relaxed">"{article.title}" 기사에 대한 퀴즈입니다.</p>
        <div className="space-y-3">
          {[
            { type: 'vocab', icon: '🤝', label: '어휘 매칭', desc: '핵심 어휘의 뜻을 맞춰보세요', count: 8 },
            { type: '5w1h', icon: '✅', label: '5W1H 객관식', desc: '기사 내용을 정확히 이해했는지 확인', count: 5 },
            { type: 'curriculum', icon: '🧠', label: '교과 연계 서술형', desc: '교육과정과 연결한 심화 문제', count: 3, disabled: true },
          ].map((qt) => (
            <button
              key={qt.type}
              onClick={() => !qt.disabled && setQuizType(qt.type)}
              disabled={qt.disabled}
              className={`w-full flex items-center gap-4 p-5 rounded-2xl text-left transition-all ${
                qt.disabled
                  ? 'bg-gray-50 opacity-50 cursor-not-allowed'
                  : 'bg-white border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer'
              }`}
            >
              <span className="text-3xl">{qt.icon}</span>
              <div className="flex-1">
                <div className="text-[14px] font-extrabold text-gray-900">{qt.label}</div>
                <div className="text-[12px] text-gray-400 mt-0.5">{qt.desc}</div>
              </div>
              <span className="text-[12px] font-bold text-key">{qt.count}문항</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Finished
  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="max-w-md mx-auto px-6 pt-8 pb-24 text-center">
        <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-card">
          <div className="text-5xl mb-5">{pct >= 80 ? '🎉' : pct >= 50 ? '👏' : '💪'}</div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">퀴즈 완료!</h2>
          <div className="text-4xl font-extrabold text-key mb-1">{score}/{questions.length}</div>
          <div className="text-[14px] text-gray-400 mb-8">정답률 {pct}%</div>

          {answers.some((a) => !a.correct) && (
            <div className="text-left mb-8">
              <div className="text-[12px] font-bold text-gray-400 mb-2">오답 복습</div>
              {answers.map((a, i) =>
                !a.correct ? (
                  <div key={i} className="bg-red-50 rounded-xl p-3 mb-2 text-[13px]">
                    <span className="font-bold text-red-600">{questions[i].q}</span>
                    <span className="text-gray-500 ml-2">→ {questions[i].options[questions[i].answer]}</span>
                  </div>
                ) : null,
              )}
            </div>
          )}

          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate(`/article/${id}`)} className="text-[13px] font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 px-5 py-2.5 rounded-full transition-all">
              다시 읽기
            </button>
            <button onClick={() => navigate('/')} className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-5 py-2.5 rounded-full transition-all">
              홈으로
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Quiz in progress
  return (
    <div className="max-w-xl mx-auto px-6 pt-8 pb-24">
      <button onClick={() => navigate(-1)} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 mb-8 transition-colors">← 뒤로</button>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-key rounded-full transition-all duration-300" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>
        <span className="text-[12px] font-bold text-gray-400">{current + 1}/{questions.length}</span>
      </div>

      {/* Question */}
      <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-card">
        <div className="text-[11px] font-bold text-key mb-4">
          {quizType === 'vocab' ? '어휘 매칭' : '5W1H 객관식'}
        </div>
        <h3 className="text-xl font-extrabold text-gray-900 mb-8">
          {quizType === 'vocab' ? `"${q.q}" 의 뜻은?` : q.q}
        </h3>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            let cls = 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-transparent'
            if (showResult) {
              if (i === q.answer) cls = 'bg-green-50 text-green-700 border-green-200'
              else if (i === selected && i !== q.answer) cls = 'bg-red-50 text-red-600 border-red-200'
            }
            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`w-full p-4 rounded-xl border-2 text-left text-[14px] font-bold transition-all ${cls}`}
              >
                <span className="text-gray-400 mr-3">{String.fromCharCode(65 + i)}</span>
                {opt}
                {showResult && i === q.answer && <span className="float-right">✅</span>}
                {showResult && i === selected && i !== q.answer && <span className="float-right">❌</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
