import { quizItems } from '../data/articles'

export default function QuizStrip() {
  return (
    <div className="max-w-6xl mx-auto px-6 mb-10">
      <div className="bg-key-50 rounded-2xl p-5">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="text-lg">🎯</span>
          <div>
            <h3 className="text-[14px] font-extrabold text-gray-900">오늘 읽은 기사 퀴즈</h3>
            <p className="text-[12px] text-gray-500 font-medium">3종 자동 생성 · 교과 연계</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          {quizItems.map((q) => (
            <button
              key={q.id}
              className="flex items-center gap-2 bg-white text-gray-700 font-bold text-[12px] px-4 py-2.5 rounded-xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all"
            >
              <span>{q.icon}</span>
              {q.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
