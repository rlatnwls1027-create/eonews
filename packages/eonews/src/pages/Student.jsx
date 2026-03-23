import { useNavigate } from 'react-router-dom'

const history = [
  { title: 'UN Climate Summit Reaches Historic Agreement', date: '오늘', level: 4, score: 88 },
  { title: 'New AI Model Predicts Weather Two Weeks in Advance', date: '오늘', level: 3, score: 100 },
  { title: 'K-Pop Group Wins Grammy for Best Global Music Album', date: '어제', level: 2, score: 75 },
  { title: 'Scientists Discover 5 New Species in Deep Pacific Ocean', date: '2일 전', level: 3, score: 80 },
  { title: 'City Plants One Million Trees in Urban Green Initiative', date: '3일 전', level: 1, score: 100 },
]

const badges = [
  { emoji: '🌟', label: '첫 퀴즈 완료', date: '2026.03.20' },
  { emoji: '📚', label: '10개 기사 읽기', date: '2026.03.22' },
  { emoji: '🔥', label: '3일 연속 학습', date: '2026.03.23' },
  { emoji: '🎯', label: '만점 달성', date: '2026.03.23' },
  { emoji: '🏆', label: 'Lv.3 승급', date: '2026.03.21' },
  { emoji: '🌈', label: '5개 교과 완주', locked: true },
]

export default function Student() {
  const navigate = useNavigate()

  return (
    <div className="max-w-3xl mx-auto px-6 pt-8 pb-24">
      <button onClick={() => navigate('/')} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 mb-8 transition-colors">← 홈으로</button>

      {/* Profile */}
      <div className="flex items-center gap-5 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-key to-purple-500 flex items-center justify-center text-2xl text-white font-extrabold">
          M
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">김민준</h2>
          <p className="text-[13px] text-gray-400 font-medium">중학교 2학년 · Lv.3</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { num: 12, label: '읽은 기사', color: 'text-key' },
          { num: '85%', label: '평균 정답률', color: 'text-green-600' },
          { num: 'Lv.3', label: '현재 레벨', color: 'text-purple-600' },
          { num: 5, label: '획득 배지', color: 'text-orange-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card">
            <div className={`text-2xl font-extrabold ${s.color}`}>{s.num}</div>
            <div className="text-[12px] text-gray-400 font-medium mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Level diagnosis */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-8">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-5">레벨 진단</h3>
        <div className="space-y-4">
          {[
            { label: '어휘력', value: 72, color: 'bg-key' },
            { label: '독해력', value: 85, color: 'bg-green-500' },
            { label: '문법', value: 65, color: 'bg-purple-500' },
            { label: '듣기', value: 58, color: 'bg-orange-500' },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-4">
              <span className="w-12 text-[13px] font-bold text-gray-500">{s.label}</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.value}%`, transition: 'width 0.8s ease' }} />
              </div>
              <span className="text-[13px] font-extrabold text-gray-700 w-10 text-right">{s.value}%</span>
            </div>
          ))}
        </div>
        <p className="text-[13px] text-gray-400 mt-4">💡 Lv.3 과학·기술 기사를 더 읽어보세요.</p>
      </div>

      {/* Badges */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-8">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-5">배지 컬렉션</h3>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div key={b.label} className={`text-center p-4 rounded-2xl border ${b.locked ? 'border-gray-100 opacity-40' : 'border-key-100 bg-key-50'}`}>
              <div className="text-2xl mb-1.5">{b.emoji}</div>
              <div className="text-[12px] font-extrabold text-gray-900">{b.label}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{b.locked ? '🔒' : b.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-5">학습 히스토리</h3>
        <div className="space-y-1">
          {history.map((h, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
              <span className="text-[12px] text-gray-400 w-14 flex-shrink-0">{h.date}</span>
              <span className="text-[13px] font-bold text-gray-800 flex-1 truncate">{h.title}</span>
              <span className="text-[11px] font-bold text-key bg-key-50 px-2 py-0.5 rounded-full flex-shrink-0">Lv.{h.level}</span>
              <span className={`text-[13px] font-extrabold flex-shrink-0 ${h.score >= 90 ? 'text-green-600' : h.score >= 80 ? 'text-key' : 'text-orange-500'}`}>
                {h.score}점
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
