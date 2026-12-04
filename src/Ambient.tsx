import { useEffect, useRef } from 'react'

export type Mood = 'leaves' | 'snow' | 'blizzard'

const TARGET: Record<Mood, { leaf: number; snow: number }> = {
  leaves: { leaf: 20, snow: 0 },
  snow: { leaf: 0, snow: 90 },
  blizzard: { leaf: 0, snow: 170 },
}

type P = {
  x: number; y: number; r: number; vy: number; vx: number
  rot: number; vr: number; ph: number; hue: number
  kind: 'leaf' | 'snow'; a: number; f: number
}

export function Ambient({ mood }: { mood: Mood }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const moodRef = useRef(mood)
  useEffect(() => { moodRef.current = mood }, [mood])

  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      cv.width = w * dpr; cv.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const ps: P[] = []
    const spawn = (kind: 'leaf' | 'snow', anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20,
      r: kind === 'leaf' ? 6 + Math.random() * 8 : 1.4 + Math.random() * 3,
      vy: kind === 'leaf' ? 0.5 + Math.random() * 0.8 : 0.4 + Math.random() * 1.1,
      vx: (Math.random() - 0.5) * 0.4,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.04,
      ph: Math.random() * 6.28, hue: 18 + Math.random() * 30,
      kind, a: 0.35 + Math.random() * 0.5, f: 1,
    })

    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      const t = TARGET[moodRef.current]
      const count = { leaf: 0, snow: 0 }
      ps.forEach(p => { if (p.f > 0) count[p.kind]++ })

      ;(['leaf', 'snow'] as const).forEach(k => {
        if (count[k] < t[k] && Math.random() < 0.35) ps.push(spawn(k, ps.length < 5))
      })

      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        if (count[p.kind] > t[p.kind] && TARGET[moodRef.current][p.kind] === 0) p.f -= 0.012
        if (p.f <= 0 || p.y > h + 20) { ps.splice(i, 1); continue }
        p.ph += 0.02
        p.y += p.vy
        p.x += p.vx + Math.sin(p.ph) * 0.45
        p.rot += p.vr
        ctx.globalAlpha = p.a * p.f
        if (p.kind === 'snow') {
          ctx.fillStyle = '#fff'
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill()
        } else {
          ctx.save()
          ctx.translate(p.x, p.y); ctx.rotate(p.rot)
          ctx.scale(1, Math.abs(Math.cos(p.ph)) * 0.7 + 0.3)
          ctx.fillStyle = `hsl(${p.hue} 85% 58%)`
          ctx.beginPath()
          ctx.moveTo(0, -p.r)
          ctx.quadraticCurveTo(p.r * 0.9, -p.r * 0.2, 0, p.r)
          ctx.quadraticCurveTo(-p.r * 0.9, -p.r * 0.2, 0, -p.r)
          ctx.fill(); ctx.restore()
        }
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="ambient" />
}