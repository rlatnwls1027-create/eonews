import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { sampleMaterials } from '../data/materials'

export default function Explore() {
  const [checked, setChecked] = useState({})
  const toggle = (id) => setChecked((c) => ({ ...c, [id]: !c[id] }))
  const checkedCount = Object.values(checked).filter(Boolean).length

  return (
    <div className="flex max-w-6xl mx-auto">
      <Sidebar />
      <main className="flex-1 p-8 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 mb-1">자료 탐색</h1>
            <p className="text-[13px] text-gray-400">12,400개 · 필터로 원하는 자료를 찾아보세요</p>
          </div>
          {checkedCount > 0 && (
            <button className="text-[12px] font-bold text-white bg-key px-4 py-2 rounded-full">
              📥 다운로드 ({checkedCount})
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[...sampleMaterials, ...sampleMaterials].map((m, idx) => (
            <div key={`${m.id}-${idx}`} className="bg-white border border-gray-100 rounded-2xl overflow-hidden cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-card-hover hover:border-key">
              <div className={`h-[110px] relative flex items-center justify-center text-4xl bg-gradient-to-br ${m.bg}`}>
                {m.emoji}
                <button
                  onClick={(e) => { e.stopPropagation(); toggle(`${m.id}-${idx}`) }}
                  className={`absolute bottom-2 right-2 w-5 h-5 rounded flex items-center justify-center text-[10px] ${
                    checked[`${m.id}-${idx}`] ? 'bg-key text-white' : 'bg-white/80 border border-gray-300'
                  }`}
                >
                  {checked[`${m.id}-${idx}`] ? '✓' : ''}
                </button>
              </div>
              <div className="p-4">
                <div className="text-[10px] font-bold text-gray-400 mb-1">{m.badge}</div>
                <div className="text-[13px] font-extrabold text-gray-900 leading-snug mb-2">{m.title}</div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">⬇ {m.downloads.toLocaleString()}</span>
                  <button className="text-[11px] font-bold text-key bg-key-50 hover:bg-key hover:text-white px-3 py-1 rounded-full transition-all">다운로드</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
