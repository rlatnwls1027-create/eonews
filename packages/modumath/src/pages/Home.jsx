import { useNavigate } from 'react-router-dom'
import DemoBox from '../components/DemoBox'
import Sidebar from '../components/Sidebar'
import { quickCreateItems, sampleMaterials, communityPosts } from '../data/materials'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gray-50 py-20 px-6">
        {/* Subtle background blobs */}
        <div className="absolute w-[500px] h-[400px] -top-32 -left-20 rounded-full opacity-30 pointer-events-none" style={{ filter: 'blur(100px)', background: 'radial-gradient(circle, #bae6fd 0%, transparent 70%)' }} />
        <div className="absolute w-[400px] h-[300px] -top-16 -right-16 rounded-full opacity-20 pointer-events-none" style={{ filter: 'blur(100px)', background: 'radial-gradient(circle, #fecdd3 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-[700px] mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 bg-key-50 text-key text-[12px] font-bold px-3 py-1 rounded-full mb-6">
            ✨ 버튼 한 번으로 AI 수학 자료 생성
          </div>
          <h1 className="text-[clamp(32px,5vw,56px)] font-extrabold tracking-tight leading-[1.1] text-gray-900 mb-4">
            수학 자료 제작,<br />이제 AI와 함께
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md mx-auto">
            단원을 고르면 AI가 만들어줍니다.<br />동료 선생님의 자료를 리믹스하고 함께 나눠요.
          </p>
          <div className="flex gap-3 justify-center mb-14">
            <button onClick={() => navigate('/generate')} className="text-[14px] font-bold text-white bg-gray-900 hover:bg-gray-800 px-6 py-3 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5">
              ✨ AI로 자료 만들기
            </button>
            <button onClick={() => navigate('/explore')} className="text-[14px] font-bold text-gray-600 bg-white hover:bg-gray-50 px-6 py-3 rounded-full transition-all border border-gray-200">
              자료 둘러보기
            </button>
          </div>
          <DemoBox />
        </div>
      </section>

      {/* MAIN LAYOUT */}
      <div className="flex max-w-6xl mx-auto">
        <Sidebar />
        <main className="flex-1 p-8 min-w-0">
          {/* Ethics notice */}
          <div className="flex items-center gap-2.5 bg-amber-50 rounded-xl px-4 py-3 mb-8 text-[12px] text-amber-800 font-medium">
            <span className="flex-shrink-0">🛡️</span>
            AI 생성 자료는 교육부 AI 윤리 가이드라인과 2022 개정 교육과정 범위 내에서만 제작됩니다.
          </div>

          {/* 4-Step */}
          <div className="mb-10">
            <h2 className="text-lg font-extrabold text-gray-900 mb-1">시작하기</h2>
            <p className="text-[13px] text-gray-400 mb-5">버튼 하나로 시작 → AI가 단계별로 안내합니다</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { step: '1', icon: '🖱️', title: '클릭으로 만들기', desc: '학년·단원 선택 후 버튼 한 번', color: 'text-key', bg: 'bg-key-50' },
                { step: '2', icon: '🤖', title: 'AI 튜터 코칭', desc: 'AI 윤리와 활용법을 대화로 학습', color: 'text-green-600', bg: 'bg-green-50' },
                { step: '3', icon: '📊', title: '모니터링', desc: '학생 AI 활용 현황 리포트', color: 'text-purple-600', bg: 'bg-purple-50' },
                { step: '4', icon: '🤝', title: '함께 나누기', desc: '자료 공유하고 리믹스하기', color: 'text-orange-600', bg: 'bg-orange-50' },
              ].map((s) => (
                <div key={s.step} onClick={() => s.step === '1' && navigate('/generate')} className="bg-white border border-gray-100 rounded-2xl p-5 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
                  <div className={`text-[10px] font-bold ${s.color} ${s.bg} px-2 py-0.5 rounded-full inline-block mb-3`}>STEP {s.step}</div>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <h3 className="text-[13px] font-extrabold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Create */}
          <div className="mb-10">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-lg font-extrabold text-gray-900">바로 만들기</h2>
              <button onClick={() => navigate('/generate')} className="text-[13px] font-bold text-key hover:text-key-600 transition-colors">전체 보기 →</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {quickCreateItems.map((item) => (
                <div key={item.name} onClick={() => navigate('/generate')} className="bg-white border border-gray-100 rounded-2xl p-5 text-center cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-card-hover hover:border-key relative">
                  {item.pop && <span className="absolute top-2.5 right-2.5 text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">인기</span>}
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <div className="text-[13px] font-extrabold text-gray-900 mb-0.5">{item.name}</div>
                  <div className="text-[11px] text-gray-400 mb-3">{item.desc}</div>
                  <button className="w-full py-2 rounded-full text-[11px] font-bold text-key bg-key-50 hover:bg-key hover:text-white transition-all">
                    만들기
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Tutor */}
          <div className="bg-gray-900 rounded-2xl p-7 mb-10 text-white relative overflow-hidden">
            <div className="absolute w-64 h-64 rounded-full -top-16 -right-12 opacity-20 pointer-events-none" style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <div className="text-[11px] font-bold text-indigo-300 bg-indigo-500/20 px-2.5 py-1 rounded-full inline-block mb-3">AI 튜터</div>
              <h3 className="text-lg font-extrabold mb-2">AI, 어렵지 않아요</h3>
              <p className="text-[13px] text-gray-400 mb-5 max-w-md">처음 AI를 접하는 선생님도 튜터가 대화로 이끌어드립니다.</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {[
                  { icon: '🧑‍🏫', title: 'AI 입문', desc: '10분이면 첫 자료 완성' },
                  { icon: '🦁', title: '학생과 함께', desc: '버튼 클릭으로 경험' },
                  { icon: '⚖️', title: 'AI 윤리 코칭', desc: '교육부 기준 학습' },
                  { icon: '✏️', title: '프롬프트 연습', desc: '단계별 실력 향상' },
                ].map((c) => (
                  <div key={c.title} onClick={() => navigate('/tutor')} className="bg-white/[.07] border border-white/10 rounded-xl p-3.5 cursor-pointer hover:bg-white/[.12] transition-all">
                    <div className="text-xl mb-1.5">{c.icon}</div>
                    <div className="text-[12px] font-bold mb-0.5">{c.title}</div>
                    <div className="text-[10px] text-gray-400">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Monitor stats */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-10">
            <h3 className="text-[15px] font-extrabold text-gray-900 mb-4">모니터링 대시보드</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { num: 28, label: '활동 학생', color: 'text-key' },
                { num: 142, label: '이번 주 자료', color: 'text-green-600' },
                { num: '94%', label: '윤리 준수율', color: 'text-purple-600' },
                { num: 36, label: '커뮤니티 공유', color: 'text-orange-600' },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className={`text-2xl font-extrabold ${s.color}`}>{s.num}</div>
                  <div className="text-[11px] text-gray-400 font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Material Grid */}
          <div className="mb-10">
            <div className="flex items-baseline justify-between mb-5">
              <div>
                <h2 className="text-lg font-extrabold text-gray-900">인기 자료</h2>
                <p className="text-[12px] text-gray-400 mt-0.5">12,400개 · 초3 선택됨</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => navigate('/generate')} className="text-[12px] font-bold text-white bg-key hover:bg-key-600 px-3.5 py-2 rounded-full transition-all">+ 자료 만들기</button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {sampleMaterials.map((m) => (
                <div key={m.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-card-hover hover:border-key">
                  <div className={`h-[110px] flex items-center justify-center text-4xl bg-gradient-to-br ${m.bg}`}>{m.emoji}</div>
                  <div className="p-4">
                    <div className="text-[10px] font-bold text-gray-400 mb-1">{m.badge}</div>
                    <div className="text-[13px] font-extrabold text-gray-900 leading-snug mb-2">{m.title}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-400">⬇ {m.downloads.toLocaleString()} · ♻ {m.remixes}</span>
                      <button className="text-[11px] font-bold text-key bg-key-50 hover:bg-key hover:text-white px-3 py-1 rounded-full transition-all">다운로드</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div className="mb-10">
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-lg font-extrabold text-gray-900">커뮤니티</h2>
              <button onClick={() => navigate('/community')} className="text-[13px] font-bold text-key hover:text-key-600 transition-colors">더 보기 →</button>
            </div>
            <div className="space-y-2">
              {communityPosts.map((p) => (
                <div key={p.id} onClick={() => navigate('/community')} className="bg-white border border-gray-100 rounded-xl px-4 py-3.5 flex items-center gap-3 cursor-pointer transition-all hover:border-key hover:shadow-card">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 bg-gradient-to-br ${p.bg}`}>{p.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-bold text-gray-900 truncate">{p.title}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{p.author} · {p.time}</div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[13px] font-bold text-key">{p.comments}</span>
                    {p.badge && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${p.badge === 'HOT' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>{p.badge}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
