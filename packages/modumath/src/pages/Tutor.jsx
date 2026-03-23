import { useState, useRef, useEffect } from 'react'

const menuItems = [
  { icon: '🧑‍🏫', label: 'AI 입문', desc: '선생님을 위한 첫걸음' },
  { icon: '⚖️', label: 'AI 윤리', desc: '교육부 가이드라인' },
  { icon: '✏️', label: '프롬프트', desc: '효과적인 요청법' },
]

const starterMessages = {
  'AI 입문': '안녕하세요! AI 입문 코칭을 시작합니다.\n\nAI를 처음 사용하시는 선생님도 걱정 마세요. 10분이면 첫 수학 자료를 만들 수 있어요.\n\n먼저, AI가 수학 교육에서 어떤 도움을 줄 수 있는지 알아볼까요?',
  'AI 윤리': '🛡️ AI 윤리 코칭을 시작합니다.\n\n교육부 AI 윤리 가이드라인의 핵심:\n\n1. 학습자 보호 — 개인정보 최우선\n2. 교육적 목적 — AI는 보조 도구\n3. 투명성 — AI 생성 자료 명시\n4. 공정성 — 편향 없는 콘텐츠\n\n어떤 부분이 궁금하신가요?',
  '프롬프트': '✏️ 프롬프트 작성을 연습합니다.\n\n좋은 프롬프트 4요소:\n\n1. 학년/수준 (예: 초등 3학년)\n2. 단원/개념 (예: 삼각형 넓이)\n3. 자료 유형 (예: 워크시트)\n4. 세부 조건 (예: 10문항, 중급)\n\n연습해볼까요?',
}

const responses = {
  'AI 입문': '좋은 질문이에요!\n\n모두의 수학에서 AI 사용법은 간단합니다:\n\n1. 학년과 단원을 선택하세요\n2. 자료 유형을 고르세요\n3. 만들기 버튼을 누르면 끝!\n\n프롬프트 없이도 버튼만으로 좋은 자료를 만들 수 있어요.',
  'AI 윤리': '학생 개인정보 보호 원칙입니다:\n\n• AI에 학생 이름이나 개인 정보를 입력하지 않습니다\n• 생성 자료에 학생 식별 정보를 포함하지 않습니다\n• 학습 데이터는 교육 목적으로만 사용됩니다',
  '프롬프트': '함께 연습해볼까요?\n\n좋은 예시:\n"초등 4학년 삼각형 넓이 워크시트, 기본 8개 + 심화 2개"\n\n아쉬운 예시:\n"수학 문제 만들어줘"\n\n구체적일수록 좋은 결과를 얻을 수 있어요.',
}

export default function Tutor() {
  const [activeMenu, setActiveMenu] = useState('AI 입문')
  const [messages, setMessages] = useState([{ role: 'assistant', content: starterMessages['AI 입문'] }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages])

  const switchMenu = (label) => {
    setActiveMenu(label)
    setMessages([{ role: 'assistant', content: starterMessages[label] }])
  }

  const sendMessage = () => {
    if (!input.trim() || loading) return
    setMessages((m) => [...m, { role: 'user', content: input }])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', content: responses[activeMenu] || '네, 더 자세히 안내드리겠습니다.' }])
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="flex max-w-5xl mx-auto h-[calc(100vh-120px)]">
      {/* Menu */}
      <div className="w-[220px] flex-shrink-0 border-r border-gray-100 p-5 hidden md:block">
        <h2 className="text-[14px] font-extrabold text-gray-900 mb-4">AI 튜터</h2>
        <div className="space-y-1">
          {menuItems.map((m) => (
            <button key={m.label} onClick={() => switchMenu(m.label)} className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
              activeMenu === m.label ? 'bg-key-50' : 'hover:bg-gray-50'
            }`}>
              <span className="text-lg">{m.icon}</span>
              <div>
                <div className={`text-[12px] font-bold ${activeMenu === m.label ? 'text-key' : 'text-gray-900'}`}>{m.label}</div>
                <div className="text-[10px] text-gray-400">{m.desc}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-6 bg-amber-50 rounded-xl p-3">
          <div className="text-[10px] font-bold text-amber-800 mb-0.5">🛡️ AI 윤리 가이드</div>
          <p className="text-[10px] text-amber-700">모든 대화는 교육부 가이드라인을 준수합니다.</p>
        </div>
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
          <span className="text-lg">{menuItems.find((m) => m.label === activeMenu)?.icon}</span>
          <div className="text-[13px] font-extrabold text-gray-900">{activeMenu}</div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] p-4 rounded-2xl text-[13px] leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user' ? 'bg-key text-white rounded-br-md' : 'bg-gray-50 text-gray-700 rounded-bl-md'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-50 rounded-2xl rounded-bl-md p-4 flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} className="flex-1 py-2.5 px-4 bg-gray-50 border border-gray-200 rounded-full text-[13px] outline-none focus:border-key" placeholder="메시지 입력..." />
            <button onClick={sendMessage} disabled={!input.trim() || loading} className="text-[13px] font-bold text-white bg-key hover:bg-key-600 px-5 py-2.5 rounded-full disabled:opacity-30 transition-all">전송</button>
          </div>
        </div>
      </div>
    </div>
  )
}
