import { useNavigate } from 'react-router-dom'

const students = [
  { name: '김민준', grade: '초3', sessions: 12, materials: 8, ethicsRate: 100, shared: 3 },
  { name: '이서연', grade: '초3', sessions: 8, materials: 5, ethicsRate: 95, shared: 2 },
  { name: '박지호', grade: '초3', sessions: 15, materials: 11, ethicsRate: 92, shared: 5 },
  { name: '최수아', grade: '초3', sessions: 6, materials: 4, ethicsRate: 100, shared: 1 },
  { name: '정도윤', grade: '초3', sessions: 10, materials: 7, ethicsRate: 88, shared: 4 },
]

const logs = [
  { student: '박지호', time: '14:30', type: '워크시트', unit: '삼각형 넓이', ethics: true },
  { student: '김민준', time: '13:15', type: '퀴즈', unit: '곱셈', ethics: true },
  { student: '이서연', time: '11:40', type: '플래시카드', unit: '분수 개념', ethics: true },
  { student: '정도윤', time: '10:20', type: '워크시트', unit: '사칙연산', ethics: false },
  { student: '최수아', time: '09:50', type: '게임', unit: '구구단', ethics: true },
]

export default function Monitor() {
  const navigate = useNavigate()

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <h1 className="text-xl font-extrabold text-gray-900 mb-1">모니터링</h1>
      <p className="text-[13px] text-gray-400 mb-8">3학년 2반 · {students.length}명</p>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {[
          { num: 28, label: '활동 학생', color: 'text-key' },
          { num: 142, label: '이번 주 자료', color: 'text-green-600' },
          { num: '94%', label: '윤리 준수율', color: 'text-purple-600' },
          { num: 36, label: '커뮤니티 공유', color: 'text-orange-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card text-center">
            <div className={`text-2xl font-extrabold ${s.color}`}>{s.num}</div>
            <div className="text-[11px] text-gray-400 font-medium mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card mb-8 overflow-x-auto">
        <h3 className="text-[15px] font-extrabold text-gray-900 mb-4">학생별 현황</h3>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-gray-100">
              {['이름', '학년', '세션', '자료', '윤리율', '공유'].map((h) => (
                <th key={h} className="text-left py-3 px-3 text-[11px] font-bold text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.name} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-3 font-bold text-gray-900">{s.name}</td>
                <td className="py-3 px-3 text-gray-500">{s.grade}</td>
                <td className="py-3 px-3 font-bold">{s.sessions}</td>
                <td className="py-3 px-3 font-bold">{s.materials}</td>
                <td className="py-3 px-3">
                  <span className={`font-bold ${s.ethicsRate >= 95 ? 'text-green-600' : s.ethicsRate >= 90 ? 'text-key' : 'text-orange-500'}`}>{s.ethicsRate}%</span>
                </td>
                <td className="py-3 px-3 font-bold">{s.shared}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Logs */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card">
        <h3 className="text-[15px] font-extrabold text-gray-900 mb-4">세션 로그</h3>
        <div className="space-y-2">
          {logs.map((l, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
              <span className="text-[12px] text-gray-400 w-12">{l.time}</span>
              <span className="text-[13px] font-bold text-gray-900 w-16">{l.student}</span>
              <span className="text-[11px] font-bold text-key bg-key-50 px-2 py-0.5 rounded-full">{l.type}</span>
              <span className="text-[12px] text-gray-500 flex-1">{l.unit}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${l.ethics ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                {l.ethics ? '✓ 준수' : '⚠ 검토'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
