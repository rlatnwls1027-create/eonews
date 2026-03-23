import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    const move = (e) => {
      const { clientX: x, clientY: y } = e
      if (dot.current) { dot.current.style.left = x + 'px'; dot.current.style.top = y + 'px' }
      if (ring.current) { ring.current.style.left = x + 'px'; ring.current.style.top = y + 'px' }
      if (glow.current) { glow.current.style.left = x + 'px'; glow.current.style.top = y + 'px' }
    }

    const grow = () => {
      if (ring.current) {
        ring.current.style.width = '56px'
        ring.current.style.height = '56px'
        ring.current.style.borderColor = 'rgba(67,97,238,0.7)'
      }
    }
    const shrink = () => {
      if (ring.current) {
        ring.current.style.width = '36px'
        ring.current.style.height = '36px'
        ring.current.style.borderColor = 'rgba(67,97,238,0.45)'
      }
    }

    document.addEventListener('mousemove', move)

    const observer = new MutationObserver(() => {
      document.querySelectorAll('button,a,[role="button"],.cursor-grow').forEach((el) => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
        el.addEventListener('mouseenter', grow)
        el.addEventListener('mouseleave', shrink)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dot} className="fixed w-2 h-2 rounded-full bg-primary pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75" />
      <div ref={ring} className="fixed w-9 h-9 rounded-full border-[1.5px] border-primary/45 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2" style={{ transition: 'left .12s ease, top .12s ease, width .2s, height .2s, border-color .2s' }} />
      <div ref={glow} className="fixed w-[500px] h-[500px] rounded-full pointer-events-none z-0 -translate-x-1/2 -translate-y-1/2" style={{ background: 'radial-gradient(circle, rgba(100,120,255,0.11) 0%, transparent 70%)', transition: 'left .18s ease, top .18s ease' }} />
    </>
  )
}
