import { useStore } from '../store/useStore'
import { timelineItems } from '../data/articles'

export default function BottomTimeline() {
  const { selectedTimeline, setTimeline } = useStore()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-gray-100">
      <div className="max-w-6xl mx-auto flex justify-center overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {timelineItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setTimeline(item.name)}
            className={`flex-shrink-0 px-4 py-2.5 text-center transition-all border-b-2 ${
              selectedTimeline === item.name
                ? 'border-key'
                : 'border-transparent hover:border-gray-200'
            }`}
          >
            <div className="text-[9px] font-bold text-gray-400 tracking-wider mb-0.5">{item.sub}</div>
            <div className={`text-[12px] font-bold ${
              selectedTimeline === item.name ? 'text-key' : 'text-gray-500'
            }`}>
              {item.name}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
