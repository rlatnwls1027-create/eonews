import { useRef, useState } from 'react'
import NewsCard from './NewsCard'

export default function ShelfTrack({ articles, title, badge, linkText }) {
  const trackRef = useRef(null)
  const [isDrag, setIsDrag] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollL, setScrollL] = useState(0)

  const onDown = (e) => {
    setIsDrag(true)
    setStartX(e.pageX - trackRef.current.offsetLeft)
    setScrollL(trackRef.current.scrollLeft)
  }
  const onUp = () => setIsDrag(false)
  const onMove = (e) => {
    if (!isDrag) return
    e.preventDefault()
    trackRef.current.scrollLeft = scrollL - (e.pageX - trackRef.current.offsetLeft - startX) * 1.3
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Section header */}
      <div className="px-6 pb-5 flex items-baseline justify-between">
        <div className="flex items-baseline gap-3">
          <h2 className="text-xl font-extrabold text-gray-900">{title}</h2>
          {badge && (
            <span className="text-[12px] font-bold text-key bg-key-50 px-2.5 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <button className="text-[13px] font-bold text-key hover:text-key-600 transition-colors">
          {linkText || '전체 보기 →'}
        </button>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        className="flex gap-4 px-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        onMouseDown={onDown}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        onMouseMove={onMove}
      >
        <style>{`.flex::-webkit-scrollbar { display: none; }`}</style>
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>

      {/* Subtle shelf line */}
      <div className="mx-6 mt-1">
        <div className="h-[3px] rounded-full bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100" />
      </div>
    </div>
  )
}
