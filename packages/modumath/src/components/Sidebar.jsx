import { useStore } from '../store/useStore'
import { grades, materialTypes, units } from '../data/materials'

export default function Sidebar() {
  const { selectedGrade, setGrade, selectedType, setType, selectedUnit, setUnit } = useStore()

  return (
    <aside className="w-[220px] flex-shrink-0 p-5 border-r border-gray-100 sticky top-[110px] h-[calc(100vh-110px)] overflow-y-auto hidden lg:block">
      {/* Grade */}
      <div className="mb-7">
        <div className="text-[12px] font-bold text-gray-400 mb-3">학년</div>
        <div className="grid grid-cols-2 gap-1.5">
          {grades.map((g) => (
            <button
              key={g}
              onClick={() => setGrade(g)}
              className={`py-1.5 rounded-lg text-[12px] font-bold transition-all ${
                selectedGrade === g
                  ? 'bg-key text-white'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Type */}
      <div className="mb-7">
        <div className="text-[12px] font-bold text-gray-400 mb-3">유형</div>
        <div className="space-y-1">
          {materialTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.label)}
              className={`w-full flex items-center justify-between py-2 px-3 rounded-lg text-[12px] font-bold transition-all ${
                selectedType === t.label
                  ? 'bg-key-50 text-key'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{t.label}</span>
              <span className="text-gray-400 text-[11px]">{t.count.toLocaleString()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Unit */}
      <div>
        <div className="text-[12px] font-bold text-gray-400 mb-3">단원</div>
        <div className="space-y-1">
          {units.map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`w-full text-left py-2 px-3 rounded-lg text-[12px] font-bold transition-all ${
                selectedUnit === u
                  ? 'bg-key-50 text-key'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
