import { useNavigate } from 'react-router-dom'

export default function NewsCard({ article }) {
  const navigate = useNavigate()
  const isWide = article.wide

  return (
    <div
      onClick={() => navigate(`/article/${article.id}`)}
      className={`group flex-shrink-0 cursor-pointer ${isWide ? 'w-[340px]' : 'w-[220px]'}`}
    >
      <div
        className={`relative rounded-2xl overflow-hidden bg-gradient-to-br ${article.gradient} transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-card-hover`}
        style={{ height: isWide ? 300 : 280 }}
      >
        {/* Emoji */}
        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-40 transition-transform duration-300 group-hover:scale-110">
          {article.emoji}
        </div>

        {/* Level badge */}
        <div className="absolute top-3 right-3 text-[11px] font-bold bg-white/90 backdrop-blur-sm text-gray-700 px-2.5 py-1 rounded-full">
          {article.levelLabel}
        </div>

        {/* Date */}
        <div className="absolute top-3 left-3 text-[11px] font-bold bg-black/30 backdrop-blur-sm text-white/90 px-2.5 py-1 rounded-full">
          {article.date}
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
          <div className="flex gap-1.5 mb-2">
            {article.tags.slice(0, 2).map((tag, i) => (
              <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-sm">
                {tag.label}
              </span>
            ))}
          </div>
          <h3 className={`font-bold text-white leading-snug line-clamp-2 ${isWide ? 'text-[15px]' : 'text-[13px]'}`}>
            {article.title}
          </h3>
          <p className="text-[11px] text-white/60 mt-1.5 font-medium">
            {article.readTime}분 읽기 · 퀴즈 {article.quizCount}문항
          </p>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-key/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/article/${article.id}`) }}
            className="bg-white text-key font-bold text-[13px] px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors"
          >
            읽기 시작
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/quiz/${article.id}`) }}
            className="text-white/90 font-bold text-[12px] hover:text-white transition-colors"
          >
            퀴즈 바로 풀기 →
          </button>
        </div>
      </div>
    </div>
  )
}
