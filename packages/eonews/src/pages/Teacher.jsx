import { useNavigate } from 'react-router-dom'

const students = [
  { name: '김민준', level: 3, articles: 12, score: 85, weakWords: ['unprecedented', 'infrastructure', 'emissions'] },
  { name: '이서연', level: 2, articles: 8, score: 92, weakWords: ['binding', 'transition'] },
  { name: '박지호', level: 4, articles: 15, score: 78, weakWords: ['multilateral', 'differentiated', 'decarbonization', 'mandate'] },
  { name: '최수아', level: 2, articles: 6, score: 88, weakWords: ['renewable', 'landmark'] },
  { name: '정도윤', level: 3, articles: 10, score: 95, weakWords: ['accord'] },
  { name: '한예은', level: 1, articles: 4, score: 70, weakWords: ['agreement', 'climate', 'emissions', 'reduce', 'planet'] },
]

const heatmapData = [
  [3, 2, 4, 1, 3, 0, 2],
  [2, 3, 3, 4, 2, 1, 0],
  [4, 4, 3, 3, 4, 2, 3],
  [1, 2, 1, 2, 1, 0, 0],
  [3, 3, 4, 4, 3, 2, 1],
  [1, 0, 1, 1, 2, 0, 0],
]

const heatColor = (v) => ['bg-gray-50', 'bg-key-50', 'bg-key-100', 'bg-key-200', 'bg-key-300'][v] || 'bg-gray-50'

export default function Teacher() {
  const navigate = useNavigate()

  return (
    <div className="max-w-5xl mx-auto px-6 pt-8 pb-24">
      <button onClick={() => navigate('/')} className="text-[13px] font-bold text-gray-400 hover:text-gray-600 mb-8 transition-colors">← 홈으로</button>

      <h1 className="text-3xl font-extrabold text-gray-900 mb-1">교사 대시보드</h1>
      <p className="text-[14px] text-gray-400 mb-8">3학년 2반 · 학생 {students.length}명</p>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { num: students.length, label: '참여 학생', color: 'text-key' },
          { num: '82%', label: '평균 정답률', color: 'text-green-600' },
          { num: 55, label: '이번 주 학습 기사', color: 'text-purple-600' },
          { num: 12, label: '배정 과제', color: 'text-orange-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card">
            <div className={`text-3xl font-extrabold ${s.color}`}>{s.num}</div>
            <div className="text-[12px] text-gray-400 font-medium mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Heatmap */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-8">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-5">진도율 히트맵</h3>
        <div className="overflow-x-auto">
          <div className="text-[10px] font-bold text-gray-400 flex gap-1.5 mb-1.5 pl-20">
            {['월', '화', '수', '목', '금', '토', '일'].map((d) => (
              <div key={d} className="w-9 text-center">{d}</div>
            ))}
          </div>
          {students.map((s, i) => (
            <div key={s.name} className="flex items-center gap-1.5 mb-1.5">
              <div className="w-16 text-[12px] font-bold text-gray-600 truncate">{s.name}</div>
              {heatmapData[i].map((v, j) => (
                <div key={j} className={`w-9 h-7 rounded-md ${heatColor(v)}`} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Student list */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-8">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-5">학생별 현황</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-3 text-[11px] font-bold text-gray-400">이름</th>
                <th className="text-center py-3 px-3 text-[11px] font-bold text-gray-400">레벨</th>
                <th className="text-center py-3 px-3 text-[11px] font-bold text-gray-400">읽은 기사</th>
                <th className="text-center py-3 px-3 text-[11px] font-bold text-gray-400">정답률</th>
                <th className="text-left py-3 px-3 text-[11px] font-bold text-gray-400">약점 어휘</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3 font-bold text-gray-900">{s.name}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="text-[11px] font-bold text-key bg-key-50 px-2 py-0.5 rounded-full">Lv.{s.level}</span>
                  </td>
                  <td className="py-3 px-3 text-center font-bold text-gray-700">{s.articles}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`font-extrabold ${s.score >= 90 ? 'text-green-600' : s.score >= 80 ? 'text-key' : 'text-orange-500'}`}>
                      {s.score}%
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex gap-1 flex-wrap">
                      {s.weakWords.slice(0, 3).map((w) => (
                        <span key={w} className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full">{w}</span>
                      ))}
                      {s.weakWords.length > 3 && <span className="text-[10px] text-gray-400">+{s.weakWords.length - 3}</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment CTA */}
      <div className="bg-key-50 rounded-2xl p-6">
        <h3 className="text-[16px] font-extrabold text-gray-900 mb-4">기사 배정</h3>
        <div className="flex gap-3">
          <button className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-5 py-2.5 rounded-full transition-all">
            + 새 과제 발행
          </button>
          <button className="text-[13px] font-bold text-gray-600 bg-white hover:bg-gray-50 px-5 py-2.5 rounded-full transition-all border border-gray-200">
            기사 목록에서 선택
          </button>
        </div>
      </div>
    </div>
  )
}
