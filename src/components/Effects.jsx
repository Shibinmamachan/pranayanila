import { useEffect, useRef } from 'react'

// One canvas draws stars, petals, hearts and the pointer glow, which keeps scrolling smooth.
export default function Effects() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, g = c.getContext('2d')
    let w, h, raf, trail = [], burst = []
    const resize = () => {
      const d = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight
      c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0)
    }
    resize()
    const rnd = Math.random
    const n = innerWidth < 700 ? 0.5 : 1
    const make = (count, f) => Array.from({ length: Math.round(count * n) }, f)
    const stars = make(110, () => ({ x: rnd(), y: rnd(), p: rnd() * 6 }))
    const fall = make(28, (_, i) => ({ x: rnd(), y: rnd(), s: 5 + rnd() * 7, v: 0.3 + rnd() * 0.6, p: rnd() * 6, heart: i % 3 === 0 }))
    const move = e => { trail.push({ x: e.clientX, y: e.clientY, a: 1 }); if (trail.length > 30) trail.shift() }
    const tap = e => {
      for (let i = 0; i < 12; i++) burst.push({ x: e.clientX, y: e.clientY, dx: Math.cos(i / 12 * 6.28) * 3, dy: Math.sin(i / 12 * 6.28) * 3, a: 1 })
    }
    const draw = t => {
      g.clearRect(0, 0, w, h)
      g.fillStyle = '#fff'
      for (const s of stars) {
        g.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t / 900 + s.p))
        g.fillRect(s.x * w, s.y * h, 1.6, 1.6)
      }
      for (const f of fall) {
        f.y += (f.heart ? -f.v : f.v) / h
        if (f.y > 1.05) f.y = -0.05
        if (f.y < -0.05) f.y = 1.05
        g.save()
        g.translate(f.x * w + Math.sin(t / 1200 + f.p) * 30, f.y * h)
        g.globalAlpha = 0.6
        if (f.heart) {
          g.fillStyle = '#ff6f9c'; g.font = `${f.s * 2}px serif`; g.fillText('♥', 0, 0)
        } else {
          g.rotate(t / 1500 + f.p); g.fillStyle = '#e8486f'
          g.beginPath(); g.ellipse(0, 0, f.s, f.s * 0.55, 0, 0, 7); g.fill()
        }
        g.restore()
      }
      g.fillStyle = '#ff9fc0'
      for (const p of trail) {
        g.globalAlpha = p.a * 0.7
        g.beginPath(); g.arc(p.x, p.y, 6 * p.a, 0, 7); g.fill()
        p.a = Math.max(0, p.a - 0.04)
      }
      g.fillStyle = '#ff6f9c'; g.font = '18px serif'
      for (const b of burst) {
        g.globalAlpha = Math.max(0, b.a); g.fillText('♥', b.x, b.y)
        b.x += b.dx; b.y += b.dy; b.dy += 0.05; b.a -= 0.018
      }
      burst = burst.filter(b => b.a > 0)
      trail = trail.filter(p => p.a > 0)
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    addEventListener('resize', resize); addEventListener('pointermove', move); addEventListener('click', tap)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move); removeEventListener('click', tap) }
  }, [])
  return <canvas ref={ref} className="fx" aria-hidden="true" />
}
