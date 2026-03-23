import { create } from 'zustand'

export const useStore = create((set) => ({
  selectedLevel: 0,
  selectedSubject: '전체',
  selectedTimeline: '전체',
  setLevel: (level) => set({ selectedLevel: level }),
  setSubject: (subject) => set({ selectedSubject: subject }),
  setTimeline: (timeline) => set({ selectedTimeline: timeline }),

  // Quiz state
  currentQuiz: null,
  quizAnswers: {},
  setCurrentQuiz: (quiz) => set({ currentQuiz: quiz }),
  setQuizAnswer: (qId, answer) =>
    set((s) => ({ quizAnswers: { ...s.quizAnswers, [qId]: answer } })),
  resetQuiz: () => set({ currentQuiz: null, quizAnswers: {} }),

  // User
  user: null,
  setUser: (user) => set({ user }),
}))
