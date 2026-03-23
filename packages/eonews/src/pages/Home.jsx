import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { articles, popularArticles } from '../data/articles'
import FilterBar from '../components/FilterBar'
import QuizStrip from '../components/QuizStrip'
import ShelfTrack from '../components/ShelfTrack'

export default function Home() {
  const { selectedLevel, selectedSubject } = useStore()
  const navigate = useNavigate()

  const filterArticles = (list) =>
    list.filter((a) => {
      if (selectedLevel > 0 && a.level !== selectedLevel) return false
      if (selectedSubject !== '전체') {
        const subjectMap = {
          '영어': ['영어'],
          '사회·역사': ['사회', '역사'],
          '과학·기술': ['과학', '기술'],
          '수학': ['수학'],
          '문화·예술': ['문화', '예술'],
        }
        const targets = subjectMap[selectedSubject] || []
        if (!a.subjects?.some((s) => targets.includes(s))) return false
      }
      return true
    })

  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-[12px] font-bold px-3 py-1 rounded-full mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            오늘 32건 업데이트
          </div>
          <h1 className="font-serif text-[clamp(36px,5vw,56px)] font-bold leading-[1.1] tracking-tight text-gray-900 mb-4">
            세상의 이야기를<br /><span className="text-key">영어로</span> 읽다
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">
            AI가 매일 영어 뉴스를 내 수준에 맞게 변환합니다.<br />교과 연계 퀴즈로 실력을 키워보세요.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/article/1')}
              className="text-[14px] font-bold text-white bg-key hover:bg-key-600 px-6 py-3 rounded-full transition-all hover:shadow-lg hover:shadow-key/25 hover:-translate-y-0.5"
            >
              오늘 기사 읽기
            </button>
            <button
              onClick={() => navigate('/teacher')}
              className="text-[14px] font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-full transition-all"
            >
              교사로 시작하기
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-8 mt-12">
          {[
            { num: '32', label: '오늘 기사' },
            { num: '5단계', label: '난이도' },
            { num: '1,200+', label: '참여 클래스' },
            { num: '2022', label: '교육과정 연계' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl font-extrabold text-gray-900">{s.num}</div>
              <div className="text-[12px] text-gray-400 font-medium mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Quiz Strip */}
      <QuizStrip />

      {/* Shelf 1 */}
      <div className="mb-12">
        <ShelfTrack articles={filterArticles(articles)} title="오늘의 뉴스" badge="32건" />
      </div>

      {/* Shelf 2 */}
      <div className="mb-12">
        <ShelfTrack articles={filterArticles(popularArticles)} title="이번 주 인기" linkText="더 보기 →" />
      </div>
    </div>
  )
}
