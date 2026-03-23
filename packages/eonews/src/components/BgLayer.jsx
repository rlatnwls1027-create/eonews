export default function BgLayer() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" style={{
      background: `
        radial-gradient(ellipse 900px 600px at 10% 8%, rgba(180,190,255,.4) 0%, transparent 60%),
        radial-gradient(ellipse 700px 500px at 88% 6%, rgba(220,195,255,.32) 0%, transparent 55%),
        radial-gradient(ellipse 600px 700px at 80% 88%, rgba(190,220,255,.28) 0%, transparent 55%),
        radial-gradient(ellipse 500px 400px at 5% 92%, rgba(255,200,230,.22) 0%, transparent 50%),
        linear-gradient(155deg, #e8eaff 0%, #f2eeff 40%, #e8f4ff 70%, #f6eaff 100%)
      `,
    }}>
      <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.028'/%3E%3C/svg%3E")`,
      }} />
    </div>
  )
}
