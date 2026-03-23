import { useStore } from '../store/useStore'
import { levels, subjects } from '../data/articles'

export default function FilterBar() {
  const { selectedLevel, setLevel, selectedSubject, setSubject } = useStore()

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-3 mb-8">
      {/* Level */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[12px] font-bold text-gray-400 w-10">레벨</span>
        <div className="flex gap-1.5 flex-wrap">
          {levels.map((lv) => (
            <button
              key={lv.value}
              onClick={() => setLevel(lv.value)}
              className={`text-[12px] font-bold px-3.5 py-1.5 rounded-full transition-all ${
                selectedLevel === lv.value
                  ? 'bg-key text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {lv.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subject */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[12px] font-bold text-gray-400 w-10">교과</span>
        <div className="flex gap-1.5 flex-wrap">
          {subjects.map((s) => (
            <button
              key={s.label}
              onClick={() => setSubject(s.label)}
              className={`text-[12px] font-bold px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1 ${
                selectedSubject === s.label
                  ? 'bg-key text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {s.icon && <span className="text-[11px]">{s.icon}</span>}
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
