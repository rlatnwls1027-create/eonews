const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || ''

export async function generateQuiz(articleContent, type = 'vocab') {
  const prompts = {
    vocab: '다음 영어 기사에서 핵심 어휘 8개를 추출하고, 각 어휘의 한국어 뜻과 함께 매칭 퀴즈를 JSON으로 만들어줘.',
    '5w1h': '다음 영어 기사를 읽고 5W1H(Who, What, When, Where, Why, How) 기반 객관식 5문항을 JSON으로 만들어줘.',
    curriculum: '다음 영어 기사를 한국 2022 개정 교육과정과 연계하여 교과 연계 서술형 문제 3문항을 JSON으로 만들어줘.',
  }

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
      messages: [{ role: 'user', content: `${prompts[type]}\n\n기사 내용:\n${articleContent}` }],
    }),
  })

  const data = await res.json()
  return data.content?.[0]?.text || ''
}

export async function convertArticleLevel(content, targetLevel) {
  const levelDesc = {
    1: '초등 3~4학년 수준, 매우 간단한 문장, 기초 어휘만 사용',
    2: '초등 5~6학년 수준, 짧은 문장, 일상 어휘',
    3: '중등 수준, 복합문 허용, 중급 어휘',
    4: '고등 수준, 다양한 문법 구조, 고급 어휘',
    5: '심화 수준, 원문에 가까운 복잡한 문장과 전문 어휘',
  }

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
      messages: [{
        role: 'user',
        content: `다음 영어 뉴스 기사를 ${levelDesc[targetLevel]} 으로 다시 작성해줘. 원문의 핵심 내용은 유지하되, 어휘와 문장 구조만 조절해줘. 결과는 영어로 작성해.\n\n${content}`,
      }],
    }),
  })

  const data = await res.json()
  return data.content?.[0]?.text || content
}
