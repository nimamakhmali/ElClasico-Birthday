import { useEffect, useMemo, useRef, useState } from 'react'

export type Mode = 'autumn' | 'snow'
export const fa = (n: number) => n.toLocaleString('fa-IR')

/* ---------- Typewriter ---------- */
export function Typewriter({ text, speed = 26, onDone }: { text: string; speed?: number; onDone?: () => void }) {
  const chars = useMemo(() => Array.from(text), [text])
  const [n, setN] = useState(0)
  useEffect(() => {
    setN(0)
    const id = setInterval(() => setN(v => (v >= chars.length ? v : v + 1)), speed)
    return () => clearInterval(id)
  }, [chars, speed])
  useEffect(() => { if (n > 0 && n === chars.length) onDone?.() }, [n])
  return <>{chars.slice(0, n).join('')}</>
}

/* ---------- Particles: برگ پاییزی و برف ---------- */
type P = { x: number; y: number; r: number; vy: number; ph: number; sw: number; rot: number; vr: number; type: 'leaf' | 'snow'; c: string }

function Particles({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(mode)
  modeRef.current = mode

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
    const cols = ['#f7c15a', '#f08a3c', '#e0a43a', '#c9622b', '#ffd98a']

    const spawn = (type: 'leaf' | 'snow', anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20,
      r: type === 'leaf' ? 7 + Math.random() * 7 : 1.5 + Math.random() * 2.6,
      vy: type === 'leaf' ? 0.5 + Math.random() * 0.7 : 0.4 + Math.random() * 0.9,
      ph: Math.random() * 6.28,
      sw: type === 'leaf' ? 1 + Math.random() : 0.4 + Math.random() * 0.6,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.04,
      type,
      c: cols[Math.floor(Math.random() * cols.length)],
    })

    const ps: P[] = Array.from({ length: 24 }, () => spawn('leaf', true))

    const loop = () => {
      ctx.clearRect(0, 0, w, h)
      const m = modeRef.current
      const type = m === 'snow' ? 'snow' : 'leaf'
      const cap = m === 'snow' ? 110 : 34
      if (ps.filter(p => p.type === type).length < cap && Math.random() < 0.25) ps.push(spawn(type, false))

      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        p.ph += 0.02; p.y += p.vy; p.x += Math.sin(p.ph) * p.sw; p.rot += p.vr
        if (p.y > h + 30) { ps.splice(i, 1); continue }
        ctx.save()
        ctx.translate(p.x, p.y)
        if (p.type === 'snow') {
          ctx.globalAlpha = 0.85
          ctx.fillStyle = '#fff'
          ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 6.28); ctx.fill()
        } else {
          ctx.rotate(p.rot)
          ctx.globalAlpha = 0.9
          ctx.fillStyle = p.c
          const r = p.r
          ctx.beginPath()
          ctx.moveTo(0, -r)
          ctx.quadraticCurveTo(r * 0.9, -r * 0.2, 0, r)
          ctx.quadraticCurveTo(-r * 0.9, -r * 0.2, 0, -r)
          ctx.fill()
          ctx.strokeStyle = 'rgba(0,0,0,.25)'
          ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke()
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} className="particles" />
}

/* ---------- Background: ماه، شفق، تپه، شهاب ---------- */
export function Background({ mode }: { mode: Mode }) {
  const stars = useMemo(
    () => Array.from({ length: 56 }, () => ({ x: Math.random() * 100, y: Math.random() * 70, s: Math.random() * 2 + 1, d: Math.random() * 4 })),
    []
  )
  return (
    <div className={`bg ${mode}`}>
      <div className="bg-layer a" />
      <div className="bg-layer s" />
      <div className="aurora" />
      <div className="moon" />
      {stars.map((s, i) => (
        <i key={i} className="star" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
      ))}
      <i className="shoot s1" />
      <i className="shoot s2" />
      <svg className="hills" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <path className="h1" d="M0 70 C60 40 120 80 200 60 C280 40 340 70 400 50 L400 120 L0 120Z" />
        <path className="h2" d="M0 95 C80 70 150 105 230 85 C310 65 360 95 400 80 L400 120 L0 120Z" />
      </svg>
      <Particles mode={mode} />
      <div className="vignette" />
    </div>
  )
}

/* ---------- Confetti ---------- */
export function Confetti() {
  const items = useMemo(
    () => Array.from({ length: 70 }, () => ({
      l: Math.random() * 100, d: Math.random() * 2.5, t: 3.5 + Math.random() * 3,
      c: ['#f7c15a', '#fff', '#8f9bff', '#f08a3c', '#cfd6ff'][Math.floor(Math.random() * 5)],
    })),
    []
  )
  return (
    <div className="confetti">
      {items.map((c, i) => (
        <i key={i} style={{ left: `${c.l}%`, background: c.c, animationDelay: `${c.d}s`, animationDuration: `${c.t}s` }} />
      ))}
    </div>
  )
}
