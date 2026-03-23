import { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { articles, popularArticles } from '../data/articles'

const allArticles = [...articles, ...popularArticles]

const vocabData = {
  'agreement': '합의, 협정',
  'emissions': '배출(량)',
  'landmark': '획기적인',
  'unprecedented': '전례 없는',
  'binding': '구속력 있는',
  'transition': '전환',
  'renewable': '재생 가능한',
  'infrastructure': '기반 시설',
}

export default function Article() {
  const { id } = useParams()
  const navigate = useNavigate()
  const article = allArticles.find((a) => a.id === id) || allArticles[0]
  const [level, setLevel] = useState(article.level || 3)
  const [showVocab, setShowVocab] = useState(null)
  const [isSpeaking, setIsSpeaking] = useState(false)

  const content = article[`content_lv${level}`] || article.content_lv3 || ''

  const handleTTS = useCallback(() => {
    if (isSpeaking) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }
    const u = new SpeechSynthesisUtterance(content)
    u.lang = 'en-US'
    u.rate = level <= 2 ? 0.8 : level <= 3 ? 0.9 : 1
    u.onend = () => setIsSpeaking(false)
    speechSynthesis.speak(u)
    setIsSpeaking(true)
  }, [content, isSpeaking, level])

  const highlightVocab = (text) => {
    let result = text
    Object.keys(vocabData).forEach((word) => {
      const regex = new RegExp(`\\b(${word})\\b`, 'gi')
      result = result.replace(regex, `<span class="vocab-hl" data-word="${word}">$1</span>`)
    })
    return result
  }

  return (
    <div className="max-w-2xl mx-auto px-6 pt-8 pb-24">
      <button onClick={() => navigate(-1)} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 mb-8 transition-colors">
        ← 뒤로
      </button>

      {/* Tags */}
      <div className="flex gap-1.5 mb-3">
        {article.tags.map((t, i) => (
          <span key={i} className="text-[11px] font-bold text-key bg-key-50 px-2.5 py-1 rounded-full">
            {t.label}
          </span>
        ))}
      </div>

      <h1 className="font-serif text-[clamp(24px,4vw,36px)] font-bold leading-tight tracking-tight text-gray-900 mb-4">
        {article.title}
      </h1>

      <div className="flex items-center gap-4 text-[12px] text-gray-400 font-medium mb-8">
        <span>{article.date}</span>
        <span>{article.readTime}분 읽기</span>
        <span>퀴즈 {article.quizCount}문항</span>
      </div>

      {/* Level switcher */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-6">
        <div className="text-[12px] font-bold text-gray-400 mb-2.5">난이도 전환</div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((lv) => (
            <button
              key={lv}
              onClick={() => setLevel(lv)}
              className={`flex-1 py-2.5 rounded-xl text-[12px] font-bold transition-all ${
                level === lv
                  ? 'bg-key text-white shadow-sm'
                  : 'bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
            >
              Lv.{lv}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={handleTTS}
          className={`text-[13px] font-bold px-5 py-2.5 rounded-full transition-all ${
            isSpeaking
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {isSpeaking ? '⏹ 중지' : '🔊 듣기'}
        </button>
        <button
          onClick={() => navigate(`/quiz/${article.id}`)}
          className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-key/20"
        >
          퀴즈 시작 →
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <div
          className="text-[16px] leading-[2] text-gray-700"
          onClick={(e) => {
            const word = e.target.dataset?.word
            if (word) setShowVocab(showVocab === word ? null : word)
          }}
          dangerouslySetInnerHTML={{ __html: highlightVocab(content) }}
        />
        {showVocab && vocabData[showVocab] && (
          <div className="mt-6 p-4 bg-key-50 rounded-xl border border-key-100">
            <span className="text-[14px] font-extrabold text-key">{showVocab}</span>
            <span className="text-[14px] text-gray-600 ml-3">{vocabData[showVocab]}</span>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-10">
        <button
          onClick={() => navigate(`/quiz/${article.id}`)}
          className="text-[15px] font-bold text-white bg-key hover:bg-key-600 px-8 py-3.5 rounded-full transition-all hover:shadow-lg hover:shadow-key/25 hover:-translate-y-0.5"
        >
          🎯 퀴즈 풀러 가기
        </button>
      </div>

      <style>{`
        .vocab-hl {
          background: linear-gradient(to bottom, transparent 60%, rgba(79,70,229,0.15) 60%);
          cursor: pointer;
          transition: background 0.15s;
        }
        .vocab-hl:hover {
          background: linear-gradient(to bottom, transparent 40%, rgba(79,70,229,0.25) 40%);
        }
      `}</style>
    </div>
  )
}
