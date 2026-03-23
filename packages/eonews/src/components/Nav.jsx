import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

const navLinks = [
  { label: '오늘의 뉴스', path: '/' },
  { label: '교과 연계', path: '/' },
  { label: '내 학습', path: '/student' },
  { label: '클래스', path: '/teacher' },
]

export default function Nav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <span className="font-serif text-xl font-bold text-gray-900">어뉴스</span>
          <span className="text-[10px] font-bold tracking-widest text-key bg-key-50 px-2 py-0.5 rounded-full">AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => navigate(link.path)}
              className={`text-[13px] font-bold px-3.5 py-1.5 rounded-full transition-colors ${
                location.pathname === link.path
                  ? 'text-key bg-key-50'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="text-[13px] font-bold text-gray-500 hover:text-gray-900 transition-colors">
            검색
          </button>
          <button className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-4 py-2 rounded-full transition-all hover:shadow-lg hover:shadow-key/20">
            시작하기
          </button>
        </div>
      </div>
    </nav>
  )
}
