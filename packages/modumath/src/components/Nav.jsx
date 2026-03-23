import { Link, useNavigate, useLocation } from 'react-router-dom'

const menuItems = [
  { label: '자료 만들기', path: '/generate' },
  { label: '자료 탐색', path: '/explore' },
  { label: 'AI 튜터', path: '/tutor' },
  { label: '커뮤니티', path: '/community' },
  { label: '모니터링', path: '/monitor' },
]

export default function Nav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="text-lg font-extrabold no-underline">
            <span className="text-key">모두의</span><span className="text-gray-900">수학</span>
          </Link>

          <div className="hidden md:block flex-1 max-w-sm mx-8">
            <input
              className="w-full py-2 px-4 bg-gray-50 border border-gray-200 rounded-full text-[13px] outline-none focus:border-key focus:ring-1 focus:ring-key/20 transition-all placeholder:text-gray-400"
              placeholder="워크시트, 단원명 검색..."
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="text-[13px] font-bold text-gray-500 hover:text-gray-900 transition-colors">로그인</button>
            <button className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-4 py-2 rounded-full transition-all hover:shadow-lg hover:shadow-key/20">
              무료 시작
            </button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto pb-0" style={{ scrollbarWidth: 'none' }}>
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`flex-shrink-0 px-3.5 py-2.5 text-[13px] font-bold border-b-2 transition-all ${
                location.pathname === item.path
                  ? 'text-key border-key'
                  : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
