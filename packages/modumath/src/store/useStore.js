import { create } from 'zustand'

export const useStore = create((set) => ({
  // Sidebar filters
  selectedGrade: '초3',
  selectedType: '전체',
  selectedUnit: '전체',
  setGrade: (grade) => set({ selectedGrade: grade }),
  setType: (type) => set({ selectedType: type }),
  setUnit: (unit) => set({ selectedUnit: unit }),

  // Generate flow
  genStep: 1,
  genGrade: '',
  genUnit: '',
  genType: '',
  genOptions: { count: 10, difficulty: '보통', concepts: '' },
  setGenStep: (step) => set({ genStep: step }),
  setGenGrade: (grade) => set({ genGrade: grade }),
  setGenUnit: (unit) => set({ genUnit: unit }),
  setGenType: (type) => set({ genType: type }),
  setGenOptions: (opts) => set((s) => ({ genOptions: { ...s.genOptions, ...opts } })),
  resetGen: () => set({ genStep: 1, genGrade: '', genUnit: '', genType: '', genOptions: { count: 10, difficulty: '보통', concepts: '' } }),

  // Tutor chat
  tutorMessages: [],
  addTutorMessage: (msg) => set((s) => ({ tutorMessages: [...s.tutorMessages, msg] })),
  clearTutor: () => set({ tutorMessages: [] }),

  // User
  user: null,
  setUser: (user) => set({ user }),
}))
