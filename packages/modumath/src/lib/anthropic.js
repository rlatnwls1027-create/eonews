const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || ''

export async function generateMaterial({ grade, unit, type, count, difficulty, concepts }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6-20250514',
      max_tokens: 4096,
      system: `당신은 한국 2022 개정 교육과정을 학습한 수학 교육 전문 AI입니다.
교육부 AI 윤리 가이드라인을 준수합니다.
학생의 개인정보를 수집하지 않으며, 교육적 목적으로만 자료를 생성합니다.
수학적 오류가 없도록 반드시 검증하세요.`,
      messages: [{
        role: 'user',
        content: `${grade} ${unit} 단원의 ${type} 자료를 만들어주세요.
문항 수: ${count}개
난이도: ${difficulty}
포함 개념: ${concepts}
JSON 형식으로 응답해주세요.`,
      }],
    }),
  })

  const data = await res.json()
  return data.content?.[0]?.text || ''
}

export async function chatWithTutor(messages) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6-20250514',
      max_tokens: 2048,
      system: `당신은 "모두의 수학" AI 튜터입니다.
한국 2022 개정 교육과정과 교육부 AI 윤리 가이드라인을 학습했습니다.
교사와 학생에게 AI 활용법, AI 윤리, 프롬프트 작성법을 친절하게 안내합니다.
단계별로 쉽게 설명하며, 항상 교육적 맥락을 유지합니다.`,
      messages,
    }),
  })

  const data = await res.json()
  return data.content?.[0]?.text || ''
}
