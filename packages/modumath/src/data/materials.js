export const grades = [
  'Pre-K', '유치', '초1', '초2', '초3', '초4', '초5', '초6',
  '중1', '중2', '중3', '고1',
]

export const materialTypes = [
  { id: 'all', label: '전체', count: 12400 },
  { id: 'worksheet', label: '워크시트', count: 3240 },
  { id: 'quiz', label: '수학 게임', count: 2180 },
  { id: 'quiz2', label: '퀴즈', count: 1840 },
  { id: 'flashcard', label: '플래시카드', count: 1540 },
  { id: 'lesson', label: '수업 계획', count: 980 },
  { id: 'puzzle', label: '퍼즐', count: 760 },
]

export const units = [
  '전체', '사칙 연산', '도형과 측정', '규칙성', '자료와 가능성',
]

export const quickCreateItems = [
  { icon: '📝', name: '워크시트', desc: '연산·도형 연습지', pop: true },
  { icon: '✅', name: '객관식 퀴즈', desc: '4지선다 자동 생성' },
  { icon: '🃏', name: '플래시카드', desc: '개념 암기 카드' },
  { icon: '🔎', name: '워드서치', desc: '수학 용어 찾기' },
  { icon: '🧩', name: '크로스워드', desc: '십자말퍼즐' },
  { icon: '📊', name: '그래프 활동', desc: '데이터 시각화' },
  { icon: '🎮', name: '수학 게임', desc: '연산 빙고·릴레이' },
  { icon: '📐', name: '도형 활동지', desc: '자르기·접기 포함' },
]

export const sampleMaterials = [
  {
    id: 'm1', emoji: '📐', bg: 'from-sky-100 to-sky-200',
    badge: '📝 워크시트 · 초3', title: '사각형과 삼각형의 넓이 워크시트',
    downloads: 1240, remixes: 32,
  },
  {
    id: 'm2', emoji: '✏️', bg: 'from-green-100 to-green-200',
    badge: '✅ 퀴즈 · 초3', title: '자연수 곱셈 연습 퀴즈 20문항',
    downloads: 876, remixes: 14,
  },
  {
    id: 'm3', emoji: '⚡', bg: 'from-purple-100 to-purple-200',
    badge: '🃏 풀이 카드 · 초5', title: '분수 덧셈·뺄셈 단계별 풀이 카드',
    downloads: 2050, remixes: 61,
  },
  {
    id: 'm4', emoji: '🔢', bg: 'from-orange-100 to-orange-200',
    badge: '🃏 플래시카드 · 중1', title: '정수의 정리와 개념 플래시카드',
    downloads: 680, remixes: 8,
  },
  {
    id: 'm5', emoji: '🎮', bg: 'from-pink-100 to-pink-200',
    badge: '🎮 게임 · 초3', title: '곱셈 빙고 게임 · 3×3 보드',
    downloads: 540, remixes: 20,
  },
  {
    id: 'm6', emoji: '🔍', bg: 'from-teal-100 to-teal-200',
    badge: '🔎 워드서치 · 초4', title: '도형 수학 용어 단어 찾기 퍼즐',
    downloads: 430, remixes: 12,
  },
]

export const communityPosts = [
  {
    id: 'c1', emoji: '📝', bg: 'from-sky-100 to-sky-200',
    title: '버튼 클릭으로 AI 자료 만드는 꿀팁 🎯 (고령 선생님도 5분이면 완성!)',
    author: '김선희 선생님', category: '초등', time: '2시간 전',
    comments: 84, badge: 'HOT',
  },
  {
    id: 'c2', emoji: '📄', bg: 'from-green-100 to-green-200',
    title: '분수 워크시트 리믹스해서 심화 버전 만들었어요 ✨ 자유롭게 가져가세요',
    author: '이영지 선생님', category: '초등', time: '5시간 전',
    comments: 42, badge: 'NEW',
  },
  {
    id: 'c3', emoji: '✅', bg: 'from-purple-100 to-purple-200',
    title: 'AI 튜터 코칭 후 학생들 반응 달라졌어요 ✨ AI 윤리 수업 사례 공유',
    author: '박철수 선생님', category: '중학교', time: '1일 전',
    comments: 29, badge: null,
  },
]

export const demoSequences = [
  {
    tags: ['📚 초등 4학년', '📐 도형 단원'],
    prompt: '초등 4학년 사각형과 삼각형의 넓이를 배우는 워크시트 만들어줘. 문제 10개, 심화 2개 포함해줘.',
    results: [
      { icon: '📝', name: '워크시트', sub: '12문항 · PDF' },
      { icon: '✅', name: '퀴즈', sub: '5문항 · 객관식' },
      { icon: '🃏', name: '플래시카드', sub: '8장 · 개념' },
    ],
  },
  {
    tags: ['📚 중학교 1학년', '🔢 정수 단원'],
    prompt: '정수의 정리와 개념 정리 플래시카드랑 연습 문제 같이 만들어줘.',
    results: [
      { icon: '🃏', name: '플래시카드', sub: '16장' },
      { icon: '📝', name: '서술형', sub: '4문항' },
      { icon: '🔢', name: '연산 드릴', sub: '20문항' },
    ],
  },
  {
    tags: ['📚 초등 5학년', '➗ 분수 단원'],
    prompt: '분수의 덧셈과 뺄셈 단계별 풀이 카드 만들어줘. 학생들이 혼자 보면서 따라할 수 있게.',
    results: [
      { icon: '🃏', name: '풀이 카드', sub: '15장' },
      { icon: '💡', name: '수학 이야기', sub: '실생활 연계' },
      { icon: '🎯', name: '확인 퀴즈', sub: '8문항' },
    ],
  },
]
