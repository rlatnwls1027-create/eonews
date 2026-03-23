import { useState } from 'react'
import { communityPosts, sampleMaterials } from '../data/materials'

const allPosts = [
  ...communityPosts,
  { id: 'c4', emoji: '🎮', bg: 'from-pink-100 to-pink-200', title: '곱셈 빙고 게임 만들었어요! 아이들이 좋아합니다', author: '정다은 선생님', category: '초등', time: '2일 전', comments: 18, badge: null },
  { id: 'c5', emoji: '📊', bg: 'from-teal-100 to-teal-200', title: '그래프 활동지 AI로 만들어봤는데 퀄리티 대박', author: '윤준혁 선생님', category: '중학교', time: '3일 전', comments: 31, badge: 'HOT' },
]

export default function Community() {
  const [sort, setSort] = useState('인기순')
  const [liked, setLiked] = useState({})

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900 mb-1">커뮤니티</h1>
          <p className="text-[13px] text-gray-400">자료 공유와 리믹스</p>
        </div>
        <div className="flex gap-1.5">
          {['인기순', '최신순', '추천순'].map((s) => (
            <button key={s} onClick={() => setSort(s)} className={`text-[12px] font-bold px-3 py-1.5 rounded-full transition-all ${
              sort === s ? 'bg-key text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="space-y-2 mb-10">
        {allPosts.map((p) => (
          <div key={p.id} className="bg-white border border-gray-100 rounded-xl px-5 py-4 flex items-center gap-3 cursor-pointer transition-all hover:border-key hover:shadow-card">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 bg-gradient-to-br ${p.bg}`}>{p.emoji}</div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold text-gray-900 mb-0.5">{p.title}</div>
              <div className="text-[11px] text-gray-400">{p.author} · {p.time}</div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <button onClick={(e) => { e.stopPropagation(); setLiked((l) => ({ ...l, [p.id]: !l[p.id] })) }} className="text-[12px]">
                {liked[p.id] ? '❤️' : '🤍'}
              </button>
              <span className="text-[13px] font-bold text-key">{p.comments}</span>
              {p.badge && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.badge === 'HOT' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>{p.badge}</span>}
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-[16px] font-extrabold text-gray-900 mb-3">리믹스 가능 자료</h2>
      <p className="text-[13px] text-gray-400 mb-4">다른 선생님 자료를 수정해서 새로 저장하세요.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {sampleMaterials.slice(0, 3).map((m) => (
          <div key={m.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all hover:border-key hover:shadow-card">
            <div className={`h-[90px] flex items-center justify-center text-3xl bg-gradient-to-br ${m.bg}`}>{m.emoji}</div>
            <div className="p-4">
              <div className="text-[10px] font-bold text-gray-400 mb-1">{m.badge}</div>
              <div className="text-[13px] font-bold text-gray-900 leading-snug mb-3">{m.title}</div>
              <div className="flex gap-2">
                <button className="flex-1 py-1.5 rounded-full text-[11px] font-bold text-key bg-key-50 hover:bg-key hover:text-white transition-all">♻️ 리믹스</button>
                <button className="flex-1 py-1.5 rounded-full text-[11px] font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all">다운로드</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
