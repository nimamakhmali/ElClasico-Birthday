import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
//import { CONFIG } from './config'

export type Mode = 'autumn' | 'snow'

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

/* ---------- Background ---------- */
export function Background({ mode }: { mode: Mode }) {
  const stars = useMemo(
    () => Array.from({ length: 48 }, () => ({ x: Math.random() * 100, y: Math.random() * 75, s: Math.random() * 2 + 1, d: Math.random() * 4 })),
    []
  )
  return (
    <div className="bg">
      <div className={`bg-layer autumn ${mode === 'autumn' ? 'on' : ''}`} />
      <div className={`bg-layer snow ${mode === 'snow' ? 'on' : ''}`} />
      {stars.map((s, i) => (
        <i key={i} className="star" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
      ))}
      <Particles mode={mode} />
    </div>
  )
}

/* ---------- Gecko + Speech bubble ---------- */
/*const pokes = [
  'قلقلکم میاد! 😂',
  'بسه دیگه، حواسم پرت میشه 🦎',
  'می‌دونی مارمولکا دمشون رو جا میذارن؟ من تو رو جا نمی‌ذارم 🥹 (چقدر لوس شد)',
  'باشه، تسلیم. ازت خوشم میاد؛ همین. 🤍',
]

export function Gecko({ say }: { say: string }) {
  const [taps, setTaps] = useState(0)
  const [over, setOver] = useState<string | null>(null)
  const timer = useRef<number>()

  const poke = () => {
    const t = taps + 1
    setTaps(t)
    setOver(pokes[(t - 1) % pokes.length])
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOver(null), 3000)
  }
  const text = over ?? say

  return (
    <div className="dock">
      <motion.img
        src={CONFIG.gecko}
        alt="گکو"
        className="gecko-img"
        onClick={poke}
        animate={{ y: [0, -6, 0], rotate: [0, 1.5, 0, -1.5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.92 }}
      />
      <div className="bubble">
        <Typewriter key={text} text={text} speed={18} />
      </div>
    </div>
  )
}
*/

/* ---------- Music (اختیاری) ---------- */

/*export function MusicButton() {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [ok, setOk] = useState(true)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const a = new Audio(CONFIG.music)
    a.loop = true; a.volume = 0.5; a.preload = 'auto'
    a.onerror = () => setOk(false)
    ref.current = a
    return () => a.pause()
  }, [])
  const toggle = () => {
    const a = ref.current
    if (!a) return
    if (on) { a.pause(); setOn(false) }
    else a.play().then(() => setOn(true)).catch(() => setOk(false))
  }
  if (!ok) return null
  return <button className="icon-btn" onClick={toggle} aria-label="music">{on ? '🔊' : '🔇'}</button>
}
*/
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