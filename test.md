# گکو و شبِ نیلیِ ۲۲ 🦎❄️

## چه چیزی را عوض کردم

سه تغییر اصلی دادم:

1. **جمله‌های مستقیم حذف شدند.** به‌جای «تو آدم خاصی هستی»، همان حرف را در قالب شوخی یا کشف می‌گذارم: گزارش هواشناسی، صورت فلکی کشف‌شده، نیمکت دونفره و صندلی‌های خالیِ برنابئو.
2. **هر صحنه یک حس بصری و لمسیِ مخصوص دارد.** پس‌زمینه هم ماه، شفق، تپه‌ها و شهاب دارد و با اولین برف از پاییز به زمستان تغییر می‌کند.
3. **پایان با ویدیوی خودت:** جعبه‌ی هدیه باز می‌شود و ویدیو در یک سینمای تمام‌صفحه پخش می‌شود.

| # | صحنه | تعامل | ایده‌ی پشتش |
|---|---|---|---|
| ۱ | **درخت خزان** | برگ‌های درخشان را می‌چینی و هر کدام یک یادداشت دارد. با چیدن آخری برف شروع می‌شود و روی شاخه‌های لخت می‌نشیند | پاییز تبدیل به زمستان می‌شود |
| ۲ | **گوی برفی** | تکانش می‌دهی و برف بالا می‌رود. بعد از ۴ تکان، چراغ روشن می‌شود و روی پایه‌اش حک شده: «نیمکت دونفره، حرف زدن اختیاریه» | یک نیمکت با مارمولک ریزی که کنارش جای خالی است |
| ۳ | **صورت فلکی** | ستاره‌ها را به‌ترتیب وصل می‌کنی تا یک تاج پیدا شود. اسمش «تاجِ بی‌ادعا» است | کشف علمی (غیررسمی) |
| ۴ | **برنابئوی خالی** | پنالتی می‌زنی. بعد از گل، سکوتِ کامل است و فقط یک نفر دست می‌زند (گکو) | شوخیِ آدم‌های درونگرا و رئال |
| ۵ | **شمع و فانوس** | فوت می‌کنی، با میکروفونِ واقعی یا با دکمه. اتاق تاریک می‌شود، آرزویت را می‌نویسی و فانوس آن را به آسمان می‌برد | آرزو جایی ذخیره نمی‌شود |
| ۶ | **نامه و هدیه** | نامه‌ی تایپ‌شونده، بعد جعبه‌ی هدیه و ویدیو | اوج احساسی داستان |

---

## فایل‌ها

**جایگزین کامل:** `config.ts`، `audio.ts`، `components.tsx`، `scenes.tsx`، `App.tsx`، `styles.css`
**بدون تغییر:** `gecko.tsx`، `prologue.tsx`، `main.tsx`، `index.html`، `vite.config.ts`

---

### `src/config.ts`
```ts
const name = 'مهدیس'

export const asset = (p: string) => import.meta.env.BASE_URL + p

export const CONFIG = {
  name,
  age: 22,
  gecko: asset('assets/gecko-original.webp'),
  music: asset('assets/music.mp3'),     // اختیاری
  video: asset('assets/birthday.mp4'),  // ← ویدیوی تو

  // ۶ برگ روی درخت. حتماً چندتاش را با خاطره‌ی واقعی خودتان عوض کن
  leaves: [
    {
      tag: 'گزارش هواشناسی',
      text: 'امروز هوا: ابری، با احتمال بارش برف در دلِ بعضی آدم‌ها. احتمال خنده‌ی بلند: کم. احتمال لبخند کوچیکِ واقعی: ۹۹٪.',
    },
    {
      tag: 'از دفترچه‌ی مارمولک‌ها',
      text: 'قانون شماره‌ی ۷: از سرما دوری کن. استثنا: جایی که برف باشه و آدمِ درستی کنارت وایستاده باشه.',
    },
    {
      tag: 'تحلیل کارشناس فوتبال',
      text: 'بهترین بازیکن‌ها همیشه بلندترین داد رو نمی‌زنن. بعضیاشون فقط پاسِ آخر رو میدن. سر و صدا ندارن؛ گل دارن.',
    },
    {
      tag: 'حقیقت علمی (تأییدنشده)',
      text: 'برگ‌ها درست قبل از افتادن، زردترین رنگِ عمرشون رو نشون میدن. هر کی تو پاییز به دنیا میاد، لابد از اون رنگ خوشش اومده.',
    },
    {
      tag: 'درباره‌ی رنگ نیلی',
      text: 'نیلی رنگیه که وقتی روز تموم میشه و همه ساکت میشن میاد. کسی که این رنگ رو دوست داره، معمولاً تو سکوت هم حرف واسه گفتن داره.',
    },
    {
      tag: 'پاورقی',
      text: 'اگه یه روز دنیا زیادی شلوغ شد، یه گوشه‌ی ساکت و یه مارمولکِ رئالی همیشه همین‌جاست. (به شرطی که سرد نباشه.)',
    },
  ],

  letter: [
    `${name}،`,
    'نمی‌دونم ۲۲ سالگی چه شکلیه؛ من فقط یه مارمولکم. ولی می‌دونم بعضی آدم‌ها مثل اولین برفن: بی‌صدا میان، و بدون اینکه چیزی بگن همه‌چی رو یه‌جوری قشنگ‌تر می‌کنن.',
    'امیدوارم امسال روزهای آروم بیشتر از روزهای شلوغ باشه، برف زودتر از هر سال بباره، و رئال... خب، اون دیگه دست خودش نیست 😅',
    'یه چیز کوچیک هم برات گذاشتم. آخرین چیزِ امشب.',
    '— گکو (و کسی که منو فرستاد)',
  ],
}
```

### `src/audio.ts`
```ts
import { CONFIG } from './config'

let ctx: AudioContext | null = null
let enabled = true
let ducked = false
let bgm: HTMLAudioElement | null = null
let started = false

const ac = () => {
  if (!ctx) {
    const C = window.AudioContext || (window as any).webkitAudioContext
    if (C) ctx = new C()
  }
  if (ctx && ctx.state === 'suspended') ctx.resume()
  return ctx
}

type ToneOpts = { type?: OscillatorType; gain?: number; delay?: number; slide?: number }

function tone(freq: number, dur: number, { type = 'sine', gain = 0.12, delay = 0, slide = 0 }: ToneOpts = {}) {
  if (!enabled) return
  const c = ac()
  if (!c) return
  const t = c.currentTime + delay
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq * slide), t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g)
  g.connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

function noise(dur: number, { gain = 0.2, delay = 0, freq = 1800, q = 0.8 } = {}) {
  if (!enabled) return
  const c = ac()
  if (!c) return
  const t = c.currentTime + delay
  const len = Math.floor(c.sampleRate * dur)
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len)
  const src = c.createBufferSource()
  src.buffer = buf
  const f = c.createBiquadFilter()
  f.type = 'bandpass'
  f.frequency.value = freq
  f.Q.value = q
  const g = c.createGain()
  g.gain.setValueAtTime(gain, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(f)
  f.connect(g)
  g.connect(c.destination)
  src.start(t)
}

const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319]

export const sfx = {
  pop: () => tone(520, 0.12, { type: 'triangle', slide: 1.6 }),
  tick: () => tone(1000, 0.04, { type: 'square', gain: 0.025 }),
  dodge: () => tone(700, 0.09, { type: 'sine', gain: 0.09, slide: 1.9 }),
  nope: () => tone(300, 0.16, { type: 'sawtooth', gain: 0.045, slide: 0.6 }),
  yes: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, { type: 'triangle', delay: i * 0.07 })),
  note: (i: number) => {
    const f = SCALE[i % SCALE.length]
    tone(f, 0.7, { gain: 0.1 })
    tone(f * 2, 0.5, { gain: 0.03, delay: 0.02 })
  },
  bell: () => {
    tone(880, 1.4, { gain: 0.08 })
    tone(1320, 1.1, { gain: 0.04, delay: 0.03 })
    tone(1760, 0.8, { gain: 0.02, delay: 0.06 })
  },
  shake: () => {
    noise(0.25, { gain: 0.08, freq: 5200, q: 2 })
    tone(2400 + Math.random() * 800, 0.25, { gain: 0.03 })
  },
  shoot: () => {
    tone(140, 0.18, { gain: 0.3, slide: 0.45 })
    noise(0.12, { gain: 0.12, freq: 400 })
  },
  clap: () => {
    noise(0.09, { gain: 0.45, freq: 1500, q: 0.7 })
    noise(0.4, { gain: 0.08, delay: 0.05, freq: 900, q: 0.5 })
  },
  blow: () => noise(0.7, { gain: 0.14, freq: 700, q: 0.3 }),
}

export const audio = {
  setEnabled(v: boolean) {
    enabled = v
    if (!bgm) return
    if (v && !ducked) bgm.play().catch(() => {})
    else bgm.pause()
  },
  // موقع پخش ویدیو، آهنگ پس‌زمینه ساکت می‌شود
  duck(on: boolean) {
    ducked = on
    if (!bgm) return
    if (on) bgm.pause()
    else if (enabled) bgm.play().catch(() => {})
  },
  // باید داخل یک کلیک صدا زده شود
  startMusic() {
    if (started) return
    started = true
    const a = new Audio(CONFIG.music)
    a.loop = true
    a.volume = 0.45
    a.onerror = () => { bgm = null }
    bgm = a
    if (enabled) a.play().catch(() => {})
  },
}
```

### `src/components.tsx`
```tsx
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
```

### `src/scenes.tsx`
```tsx
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import { CONFIG } from './config'
import { Confetti, Typewriter, fa, type Mode } from './components'
import { audio, sfx } from './audio'

export type SceneProps = {
  next: () => void
  restart: () => void
  say: (s: string) => void
  setMode: (m: Mode) => void
}

const TOTAL = 6

/* ---------- ابزارهای مشترک ---------- */
function useLater() {
  const ids = useRef<number[]>([])
  useEffect(() => () => ids.current.forEach(clearTimeout), [])
  return useCallback((fn: () => void, ms: number) => {
    ids.current.push(window.setTimeout(fn, ms))
  }, [])
}

const Stage = ({ children }: { children: ReactNode }) => (
  <motion.div
    className="scene"
    initial={{ opacity: 0, y: 22 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -14, transition: { duration: 0.3 } }}
    transition={{ duration: 0.55 }}
  >
    {children}
  </motion.div>
)

const Head = ({ n, title, sub }: { n: number; title: string; sub?: string }) => (
  <header className="head">
    <span className="kicker">{fa(n)} / {fa(TOTAL)}</span>
    <h1>{title}</h1>
    {sub && <p className="sub">{sub}</p>}
  </header>
)

const NextBtn = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <motion.button className="btn" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} onClick={onClick}>
    {children}
  </motion.button>
)

/* =====================================================
   ۱) درخت خزان
===================================================== */
const LEAF_SPOTS = [
  { x: 12, y: 35, r: -25 }, { x: 33, y: 21, r: 15 }, { x: 50, y: 11, r: -8 },
  { x: 68, y: 19, r: 30 }, { x: 85, y: 39, r: -20 }, { x: 23, y: 53, r: 40 },
]
const LEAF_COLS = ['#f7c15a', '#f08a3c', '#e0a43a', '#ffd98a', '#e8833a', '#f5b04a']
const BRANCHES = [
  { d: 'M50 100 C50 86 49 72 50 52', w: 5 },
  { d: 'M50 72 C42 66 32 62 22 52', w: 2.8 },
  { d: 'M50 68 C58 62 70 58 84 42', w: 2.8 },
  { d: 'M50 58 C46 46 40 34 33 22', w: 2.4 },
  { d: 'M50 56 C54 44 62 32 68 19', w: 2.4 },
  { d: 'M50 52 C50 40 50 26 50 11', w: 2.2 },
  { d: 'M22 52 C16 46 13 40 12 35', w: 1.6 },
]

function LeafSvg({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 64 64">
      <path d="M32 4C50 14 58 34 32 60 6 34 14 14 32 4Z" fill={c} />
      <path d="M32 12V58M32 30L44 22M32 40L20 32" stroke="rgba(0,0,0,.28)" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function TreeArt({ snow, pile }: { snow: boolean; pile: number[] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <ellipse cx="50" cy="99" rx="46" ry="5" fill="rgba(0,0,0,.35)" />
      <g fill="none" strokeLinecap="round" stroke="#2b2575">
        {BRANCHES.map((b, i) => <path key={i} d={b.d} strokeWidth={b.w} />)}
      </g>
      <g fill="none" strokeLinecap="round" stroke="#5547b8" opacity=".55" transform="translate(-.5 0)">
        {BRANCHES.map((b, i) => <path key={i} d={b.d} strokeWidth={b.w * 0.25} />)}
      </g>
      <g fill="none" strokeLinecap="round" stroke="#fff" transform="translate(0 -.8)"
         style={{ opacity: snow ? 0.95 : 0, transition: 'opacity 3s' }}>
        {BRANCHES.map((b, i) => <path key={i} d={b.d} strokeWidth={b.w * 0.55} strokeDasharray="1.4 2.2" />)}
      </g>
      {pile.map((li, i) => (
        <ellipse key={i} cx={28 + i * 9} cy={97.5 - (i % 2) * 1.2} rx="3.4" ry="1.5" fill={LEAF_COLS[li]}
                 transform={`rotate(${(i % 3 - 1) * 18} ${28 + i * 9} 97)`} />
      ))}
    </svg>
  )
}

export function Leaves({ next, say, setMode }: SceneProps) {
  const [got, setGot] = useState<number[]>([])
  const [open, setOpen] = useState<number | null>(null)
  const [snowing, setSnowing] = useState(false)
  const [ready, setReady] = useState(false)
  const later = useLater()
  const total = CONFIG.leaves.length

  useEffect(() => { say('پاییز همه‌ی رازهاش رو روی شاخه‌ها جا گذاشته. بچینشون 🍂') }, [])

  const take = () => {
    if (open === null) return
    sfx.pop()
    const g = [...got, open]
    setGot(g); setOpen(null)
    if (g.length === total) {
      later(() => { setMode('snow'); setSnowing(true); sfx.bell(); say('صبر کن... این چیه؟ ❄️') }, 1500)
      later(() => say('من یه مارمولکم و از برف متنفرم. ولی امشب مهمونشم 🥶'), 4200)
      later(() => setReady(true), 5200)
    }
  }

  return (
    <Stage>
      <Head n={1} title={snowing ? 'اولین برف' : 'درخت خزان'} sub={snowing ? undefined : 'برگی که برق می‌زنه رو بچین'} />
      <div className="tree">
        <TreeArt snow={snowing} pile={got} />
        <AnimatePresence>
          {LEAF_SPOTS.map((s, i) =>
            got.includes(i) ? null : (
              <motion.button
                key={i}
                className="leaf-btn"
                style={{ left: `${s.x}%`, top: `${s.y}%`, x: '-50%', y: '-50%' }}
                initial={{ scale: 0, opacity: 0, rotate: s.r }}
                animate={{ scale: 1, opacity: 1, rotate: [s.r - 7, s.r + 7, s.r - 7] }}
                exit={{ top: '93%', rotate: s.r + 220, opacity: 0, transition: { duration: 1.3, ease: 'easeIn' } }}
                transition={{
                  rotate: { duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' },
                  scale: { delay: 0.3 + i * 0.12 },
                  opacity: { delay: 0.3 + i * 0.12 },
                }}
                whileTap={{ scale: 0.85 }}
                onClick={() => { sfx.pop(); setOpen(i) }}
                aria-label="برگ"
              >
                <LeafSvg c={LEAF_COLS[i]} />
              </motion.button>
            )
          )}
        </AnimatePresence>
      </div>
      {!snowing && <div className="count">🍂 {fa(got.length)} / {fa(total)}</div>}
      {ready && <NextBtn onClick={next}>یه چیز کوچیک پیدا کردم 🔮</NextBtn>}

      {createPortal(
        <AnimatePresence>
          {open !== null && (
            <motion.div className="note-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="note" initial={{ scale: 0.8, rotate: -4, y: 30 }} animate={{ scale: 1, rotate: 0, y: 0 }} exit={{ scale: 0.8, opacity: 0 }}>
                <div className="note-leaf"><LeafSvg c={LEAF_COLS[open]} /></div>
                <span className="note-tag">{CONFIG.leaves[open].tag}</span>
                <p>{CONFIG.leaves[open].text}</p>
                <button className="btn" onClick={take}>برش دارم 🍂</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </Stage>
  )
}

/* =====================================================
   ۲) گوی برفی
===================================================== */
const Pine = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-1" y="0" width="2" height="5" fill="#2a1d4d" />
    <polygon points="0,-18 -8,-6 8,-6" fill="#17408a" />
    <polygon points="0,-12 -10,2 10,2" fill="#1b4a9c" />
    <polygon points="0,-18 -3.2,-13 3.2,-13" fill="#fff" />
    <polygon points="0,-12 -4,-6.5 4,-6.5" fill="#fff" opacity=".9" />
  </g>
)

function GlobeArt({ lit }: { lit: boolean }) {
  return (
    <svg className="globe-art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#25318f" /><stop offset="1" stopColor="#0b1040" />
        </linearGradient>
        <radialGradient id="glamp">
          <stop offset="0" stopColor="#ffd98a" stopOpacity=".9" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="url(#gsky)" />
      {[[14, 14], [30, 8], [52, 16], [72, 10], [86, 22], [40, 26]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r=".7" fill="#fff" opacity=".7" />
      ))}
      <ellipse cx="50" cy="108" rx="78" ry="34" fill="#e6ecff" />
      <ellipse cx="14" cy="98" rx="38" ry="14" fill="#cdd7ff" />
      <Pine x={16} y={77} />
      <Pine x={29} y={79} s={0.75} />
      <Pine x={86} y={77} s={1.1} />
      {/* لامپ */}
      <circle cx="70" cy="51" r="11" fill="url(#glamp)" opacity=".55" />
      <circle className={`glow ${lit ? 'on' : ''}`} cx="70" cy="51" r="26" fill="url(#glamp)" />
      <ellipse className={`glow ${lit ? 'on' : ''}`} cx="62" cy="76" rx="18" ry="3" fill="#ffd98a" opacity=".35" />
      <rect x="69.5" y="52" width="1" height="23" fill="#2a1d4d" />
      <circle cx="70" cy="51" r="2.2" fill="#ffe7a8" />
      {/* نیمکت */}
      <rect x="40" y="65" width="22" height="1.6" rx=".8" fill="#4b2f6e" />
      <rect x="40" y="70" width="22" height="2" rx=".8" fill="#5a3a82" />
      <rect x="42" y="72" width="1.4" height="4" fill="#3a2458" />
      <rect x="58.6" y="72" width="1.4" height="4" fill="#3a2458" />
      {/* مارمولک کوچولو روی نیمکت */}
      <ellipse cx="45" cy="67.8" rx="3.4" ry="2.1" fill="#5ecb6a" />
      <path d="M41.8 68.6 C38 69 38 66 40 66" stroke="#5ecb6a" strokeWidth="1" fill="none" strokeLinecap="round" />
      <circle cx="46.4" cy="66.6" r=".8" fill="#fff" /><circle cx="46.6" cy="66.6" r=".35" fill="#111" />
    </svg>
  )
}

export function Globe({ next, say }: SceneProps) {
  const cv = useRef<HTMLCanvasElement>(null)
  const kick = useRef<() => void>(() => {})
  const count = useRef(0)
  const acc = useRef(0)
  const lastP = useRef<{ x: number; y: number } | null>(null)
  const ctrl = useAnimationControls()
  const later = useLater()
  const [shakes, setShakes] = useState(0)
  const [lit, setLit] = useState(false)
  const need = 4

  useEffect(() => { say('اینو از یه ویترین برداشتم. (پولشو بعداً میدم.) تکونش بده 🤫') }, [])

  useEffect(() => {
    const c = cv.current!
    const ctx = c.getContext('2d')!
    const S = 260
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    c.width = S * dpr; c.height = S * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const fl = Array.from({ length: 110 }, () => {
      const base = 0.25 + Math.random() * 0.45
      return { x: Math.random() * S, y: Math.random() * S, vx: 0, vy: base, base, r: 1 + Math.random() * 2.2, ph: Math.random() * 6 }
    })
    kick.current = () => fl.forEach(f => { f.vx += (Math.random() - 0.5) * 14; f.vy -= 4 + Math.random() * 9 })
    let raf = 0
    const loop = () => {
      ctx.clearRect(0, 0, S, S)
      ctx.fillStyle = '#fff'
      for (const f of fl) {
        f.ph += 0.03
        f.vx *= 0.95
        f.vy += (f.base - f.vy) * 0.035
        f.x += f.vx + Math.sin(f.ph) * 0.25
        f.y += f.vy
        if (f.y > S + 4) { f.y = -4; f.x = Math.random() * S }
        if (f.x < -4) f.x = S + 4
        if (f.x > S + 4) f.x = -4
        ctx.globalAlpha = 0.9
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.28); ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])

  const doShake = () => {
    kick.current()
    sfx.shake()
    ctrl.start({ rotate: [0, -7, 7, -5, 5, 0], x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.55 } })
    if (count.current >= need) return
    count.current += 1
    setShakes(count.current)
    if (count.current === 2) say('ببین چقدر همه‌چی آروم میشه... وقتی ولش می‌کنی.')
    if (count.current === need) {
      later(() => { setLit(true); sfx.bell(); say('اینو روی پایه‌ش حک کرده بودن. ربطی به من نداره 😇') }, 2400)
    }
  }

  return (
    <Stage>
      <Head n={2} title="گوی برفی" sub={lit ? undefined : 'تکونش بده؛ آروم ولی با اعتماد به نفس'} />
      <div className="globe-wrap">
        <motion.div
          className="globe"
          animate={ctrl}
          onPointerDown={e => { lastP.current = { x: e.clientX, y: e.clientY }; acc.current = 0; doShake() }}
          onPointerMove={e => {
            const lp = lastP.current
            if (!lp) return
            acc.current += Math.hypot(e.clientX - lp.x, e.clientY - lp.y)
            lastP.current = { x: e.clientX, y: e.clientY }
            if (acc.current > 220) { acc.current = 0; doShake() }
          }}
          onPointerUp={() => { lastP.current = null }}
          onPointerLeave={() => { lastP.current = null }}
        >
          <GlobeArt lit={lit} />
          <canvas ref={cv} className="globe-snow" />
          <div className="globe-shine" />
        </motion.div>
        <div className="globe-base"><span className={lit ? 'on' : ''}>{lit ? 'نیمکت دونفره — حرف زدن اختیاریه' : '· · ·'}</span></div>
      </div>
      <div className="flakes">
        {Array.from({ length: need }).map((_, i) => <i key={i} className={i < shakes ? 'on' : ''}>❄</i>)}
      </div>
      {lit && <NextBtn onClick={next}>پیش به سوی ستاره‌ها ✨</NextBtn>}
    </Stage>
  )
}

/* =====================================================
   ۳) صورت فلکی
===================================================== */
const STAR_PTS = [
  { x: 20, y: 72 }, { x: 20, y: 36 }, { x: 35, y: 54 }, { x: 50, y: 26 },
  { x: 65, y: 54 }, { x: 80, y: 36 }, { x: 80, y: 72 }, { x: 50, y: 72 },
]

export function Stars({ next, say }: SceneProps) {
  const [linked, setLinked] = useState(0)
  const [bad, setBad] = useState(-1)
  const [done, setDone] = useState(false)
  const later = useLater()
  const total = STAR_PTS.length
  const decoys = useMemo(
    () => Array.from({ length: 34 }, () => ({ x: Math.random() * 100, y: Math.random() * 100, s: 1 + Math.random() * 2, d: Math.random() * 3 })),
    []
  )

  useEffect(() => { say('یه الگو بین این ستاره‌ها قایم شده. اونی که حلقه داره رو بزن 👀') }, [])

  const tap = (i: number) => {
    if (done || i < linked) return
    if (i === linked) {
      sfx.note(i)
      const n = linked + 1
      setLinked(n)
      if (n === 4) say('داره شکل می‌گیره...')
      if (n === total) later(() => { setDone(true); sfx.bell(); say('این که... نه. من چیزی نگفتم 🤐') }, 1100)
    } else {
      sfx.nope(); setBad(i); later(() => setBad(-1), 400)
    }
  }

  const P = STAR_PTS
  const poly = P.map(p => `${p.x},${p.y}`).join(' ')

  return (
    <Stage>
      <Head n={3} title="آسمونِ امشب" sub={done ? undefined : 'ستاره‌ها رو به ترتیب وصل کن'} />
      <div className="sky">
        {decoys.map((d, i) => (
          <i key={i} className="decoy star" style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDelay: `${d.d}s` }} />
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {done && <motion.polygon points={poly} fill="rgba(247,193,90,.2)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} />}
          {Array.from({ length: Math.max(0, linked - 1) }).map((_, i) => (
            <motion.path key={i} d={`M${P[i].x} ${P[i].y} L${P[i + 1].x} ${P[i + 1].y}`}
              stroke="#ffe19a" strokeWidth=".9" strokeLinecap="round" fill="none"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
          ))}
          {linked === total && (
            <motion.path d={`M${P[total - 1].x} ${P[total - 1].y} L${P[0].x} ${P[0].y}`}
              stroke="#ffe19a" strokeWidth=".9" strokeLinecap="round" fill="none"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
          )}
        </svg>
        {P.map((p, i) => (
          <button key={i} className={`star-btn ${i < linked ? 'on' : ''} ${i === linked ? 'next' : ''} ${bad === i ? 'bad' : ''}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={() => tap(i)} aria-label="ستاره" />
        ))}
      </div>

      {done && (
        <motion.div className="astro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <small>اتحادیه‌ی بین‌المللی ستاره‌شناسی (غیررسمی)</small>
          <b>صورت فلکیِ تازه‌کشف‌شده</b>
          <h2>«تاجِ بی‌ادعا»</h2>
          <p>برای اولین بار {fa(CONFIG.age)} سال پیش، یه شب پاییزی مشاهده شد.</p>
        </motion.div>
      )}
      {done && <NextBtn onClick={next}>بریم زمین ⚽</NextBtn>}
    </Stage>
  )
}

/* =====================================================
   ۴) پنالتی در برنابئوی خالی
===================================================== */
export function Penalty({ next, say }: SceneProps) {
  const [phase, setPhase] = useState<'aim' | 'fly' | 'goal'>('aim')
  const [shotX, setShotX] = useState(50)
  const [cheer, setCheer] = useState(false)
  const [ready, setReady] = useState(false)
  const xRef = useRef(50)
  const mark = useRef<HTMLDivElement>(null)
  const later = useLater()

  useEffect(() => { say('فقط تو و یه توپ. تماشاچی‌ها رو بیرون کردم 😌 وقتی نشانگر رسید به سبز، بزن.') }, [])

  useEffect(() => {
    if (phase !== 'aim') return
    let raf = 0
    const t0 = performance.now()
    const loop = (t: number) => {
      const v = 50 + 50 * Math.sin(((t - t0) / 1000) * 2.6)
      xRef.current = v
      if (mark.current) mark.current.style.left = `${v}%`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  const shoot = () => {
    if (phase !== 'aim') return
    const sx = xRef.current
    const perfect = Math.abs(sx - 50) < 18
    setShotX(sx); setPhase('fly'); sfx.shoot()
    later(() => {
      setPhase('goal')
      say(perfect
        ? 'گوووول. تمیز، دقیق، بی‌سروصدا.'
        : 'کنار تیر بود... VAR میگه: «گل». (داور یه گکوئه، نظری نداریم) 😎')
    }, 850)
    later(() => { sfx.clap(); setCheer(true); say('هشتاد هزار صندلی خالی، و یه نفر دست زد 👏 (من بودم)') }, 2400)
    later(() => setReady(true), 3400)
  }

  return (
    <Stage>
      <Head n={4} title="برنابئوی خالی" sub="فقط تو، یه توپ، و هیچ‌کس" />
      <div className="arena">
        <div className="stands" />
        <i className={`lone ${cheer ? 'cheer' : ''}`} />
        <i className="flood l" /><i className="flood r" />
        <i className="beam l" /><i className="beam r" />
        <div className="turf" />
        <div className="box" /><div className="box b2" />
        <motion.div className="goal" animate={phase === 'goal' ? { scaleY: [1, 1.1, 0.97, 1], scaleX: [1, 1.04, 1] } : {}} transition={{ duration: 0.6 }} />
        <i className="spot" />
        <motion.div
          className="ball"
          style={{ x: '-50%', y: '-50%' }}
          initial={{ left: '50%', top: '80%', scale: 1 }}
          animate={phase === 'aim'
            ? { left: '50%', top: '80%', scale: 1, rotate: 0 }
            : { left: `${14 + shotX * 0.72}%`, top: ['80%', '46%', '28%'], scale: [1, 0.78, 0.52], rotate: [0, 360, 720] }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >⚽</motion.div>
      </div>

      {phase !== 'goal' ? (
        <>
          <div className="aim"><div className="zone" /><div className="marker" ref={mark} /></div>
          <button className="btn" disabled={phase !== 'aim'} onClick={shoot}>شووووت! ⚽</button>
        </>
      ) : (
        <>
          <motion.div className="board" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <div><small>فصل جدید</small><span>{fa(CONFIG.age)}</span></div>
            <b>{fa(1)}</b><b>:</b><b>{fa(0)}</b>
            <div><small>فصل قبل</small><span>{fa(CONFIG.age - 1)}</span></div>
          </motion.div>
          {ready && <NextBtn onClick={next}>بریم سراغ شمع‌ها 🕯️</NextBtn>}
        </>
      )}
    </Stage>
  )
}

/* =====================================================
   ۵) شمع و آرزو و فانوس
===================================================== */
export function Cake({ next, say }: SceneProps) {
  const [phase, setPhase] = useState<'blow' | 'wish' | 'sent'>('blow')
  const [text, setText] = useState('')
  const [mic, setMic] = useState(false)
  const [ready, setReady] = useState(false)
  const blown = useRef(false)
  const stopMic = useRef<() => void>(() => {})
  const later = useLater()
  const canMic = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

  useEffect(() => {
    say('یه آرزو توی ذهنت بساز. شمع‌ها منتظرن.')
    return () => stopMic.current()
  }, [])

  const blow = () => {
    if (blown.current) return
    blown.current = true
    stopMic.current()
    sfx.blow()
    setPhase('wish')
    say('آرزوت رو برای هیچ‌کس نخون. فقط برای آسمون بنویس. من چشمام بسته‌ست 🙈')
  }

  const listen = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const AC = window.AudioContext || (window as any).webkitAudioContext
      const actx: AudioContext = new AC()
      const src = actx.createMediaStreamSource(stream)
      const an = actx.createAnalyser()
      an.fftSize = 512
      src.connect(an)
      const buf = new Uint8Array(an.fftSize)
      let hits = 0, raf = 0
      setMic(true)
      say('حالا فوت کن! ولی آروم... همسایه‌ها خوابن 🤫')
      stopMic.current = () => {
        cancelAnimationFrame(raf)
        stream.getTracks().forEach(t => t.stop())
        actx.close().catch(() => {})
        setMic(false)
      }
      const tick = () => {
        an.getByteTimeDomainData(buf)
        let s = 0
        for (const v of buf) { const d = (v - 128) / 128; s += d * d }
        const rms = Math.sqrt(s / buf.length)
        hits = rms > 0.25 ? hits + 1 : Math.max(0, hits - 1)
        if (hits > 6) { blow(); return }
        raf = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      say('میکروفون قهر کرده 😅 با دکمه فوت کن.')
    }
  }

  const send = () => {
    if (phase !== 'wish') return
    sfx.bell()
    setPhase('sent')
    say('رفت. دیگه مال آسمونه ✨')
    later(() => setReady(true), 5200)
  }

  const out = phase !== 'blow'

  return (
    <Stage>
      <Head n={5} title="وقتِ شمع‌ها" sub={phase === 'blow' ? 'فوت کن، یا فقط بزن روی کیک' : phase === 'wish' ? 'حالا بنویس' : undefined} />

      <div className="cake3d" onClick={blow}>
        <div className="num-candles">
          {['۲', '۲'].map((d, i) => (
            <span key={i} className="numcandle">
              {d}
              {!out && <i className="flame" />}
              {out && <i className="smoke" style={{ animationDelay: `${i * 0.2}s` }} />}
            </span>
          ))}
        </div>
        <div className="tier top"><b>HALA MADRID</b></div>
        <div className="tier bot" />
        <div className="plate" />
      </div>

      {phase === 'blow' && (
        <div className="row">
          <button className="btn" onClick={blow}>فوت کن 💨</button>
          {canMic && !mic && <button className="btn ghost" onClick={listen}>با میکروفون 🎤</button>}
          {mic && <span className="mic-live">● گوش می‌دم...</span>}
        </div>
      )}

      {phase === 'wish' && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <textarea className="wish" rows={2} maxLength={70} value={text} onChange={e => setText(e.target.value)}
            placeholder="آرزوت... (اختیاریه؛ فقط آسمون می‌خونه)" />
          <button className="btn" onClick={send}>بفرستش بالا 🏮</button>
        </motion.div>
      )}

      {ready && <NextBtn onClick={next}>یه نامه رسیده ✉️</NextBtn>}

      {createPortal(
        <>
          <motion.div className="dim" initial={{ opacity: 0 }} animate={{ opacity: out ? 1 : 0 }} transition={{ duration: 1.4 }} />
          {phase === 'sent' && (
            <div className="lantern-layer">
              <motion.div
                className="lantern"
                initial={{ y: 0, scale: 1, opacity: 0 }}
                animate={{ y: '-80vh', scale: 0.3, opacity: [0, 1, 1, 0.9, 0] }}
                transition={{ duration: 7, ease: 'easeOut', times: [0, 0.08, 0.6, 0.85, 1] }}
              >
                <div className="lantern-body" />
                <p>{text}</p>
              </motion.div>
            </div>
          )}
        </>,
        document.body
      )}
    </Stage>
  )
}

/* =====================================================
   ۶) نامه + هدیه + ویدیو
===================================================== */
function Gift({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button className={`gift ${open ? 'open' : ''}`} onClick={onClick} aria-label={open ? 'پخش' : 'باز کردن هدیه'}>
      <span className="rays" />
      <span className="g-box" />
      <span className="g-lid"><i className="bow" /></span>
      <span className="g-play" />
    </button>
  )
}

function Cinema({ onClose, onEnded }: { onClose: () => void; onEnded: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [needTap, setNeedTap] = useState(false)
  const [err, setErr] = useState(false)
  const [ended, setEnded] = useState(false)

  useEffect(() => {
    audio.duck(true)
    ref.current?.play().catch(() => setNeedTap(true))
    return () => audio.duck(false)
  }, [])

  const replay = () => {
    const v = ref.current
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => setNeedTap(true))
    setEnded(false)
  }

  return createPortal(
    <motion.div className="cinema" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="x" onClick={onClose} aria-label="بستن">✕</button>
      {err ? (
        <p className="vid-err">ویدیو هنوز آماده نیست 🤍<br /><small>(فایل را در public/assets/birthday.mp4 بگذار)</small></p>
      ) : (
        <motion.div className="screen" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 120, damping: 16 }}>
          <video
            ref={ref}
            src={CONFIG.video + '#t=0.1'}
            playsInline
            controls
            controlsList="nodownload"
            preload="auto"
            onError={() => setErr(true)}
            onPlay={() => setNeedTap(false)}
            onEnded={() => { setEnded(true); onEnded() }}
          />
          {needTap && <button className="big-play" onClick={() => ref.current?.play()} aria-label="پخش" />}
        </motion.div>
      )}
      {ended && (
        <motion.div className="after" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <button className="btn ghost" onClick={replay}>دوباره ببین ↺</button>
          <button className="btn" onClick={onClose}>🤍</button>
        </motion.div>
      )}
    </motion.div>,
    document.body
  )
}

export function Finale({ restart, say }: SceneProps) {
  const [st, setSt] = useState<'env' | 'opening' | 'letter'>('env')
  const [idx, setIdx] = useState(0)
  const [skip, setSkip] = useState(false)
  const [gift, setGift] = useState(false)
  const [vid, setVid] = useState(false)
  const [watched, setWatched] = useState(false)
  const later = useLater()
  const paras = CONFIG.letter
  const done = skip || idx >= paras.length

  useEffect(() => { say('یه نامه دارم. نه، من ننوشتمش؛ اونی که منو فرستاده نوشته 📮') }, [])
  useEffect(() => { if (done && st === 'letter') say('خب... یه چیز دیگه هم هست 🎁') }, [done, st])

  const openEnv = () => {
    if (st !== 'env') return
    sfx.yes(); setSt('opening')
    later(() => setSt('letter'), 900)
  }
  const giftClick = () => {
    if (!gift) {
      sfx.bell(); setGift(true)
      say('برای دیدنش یه جای ساکت پیدا کن. هدفون هم بد نیست 🎧')
    } else {
      setVid(true)
    }
  }

  return (
    <Stage>
      {watched && !vid && <Confetti />}

      {st !== 'letter' ? (
        <>
          <Head n={6} title="یه نامه" />
          <div className={`env ${st === 'opening' ? 'open' : ''}`} onClick={openEnv}>
            <div className="env-body" />
            <div className="env-flap" />
            <div className="seal">🦎</div>
          </div>
          <p className="sub">{st === 'env' ? 'روش بزن' : '...'}</p>
        </>
      ) : (
        <>
          <div className="paper">
            {paras.slice(0, skip ? paras.length : idx + 1).map((p, i) => (
              <p key={i}>{skip || i < idx ? p : <Typewriter text={p} speed={24} onDone={() => setIdx(v => v + 1)} />}</p>
            ))}
          </div>
          {!done && <button className="btn ghost" onClick={() => setSkip(true)}>نمایش کامل ⏩</button>}
          {done && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <Gift open={gift} onClick={giftClick} />
              <p className="gift-hint">{gift ? 'بزن تا پخش بشه' : 'بازش کن'}</p>
              {watched && (
                <div className="row">
                  <button className="btn ghost" onClick={() => setVid(true)}>دوباره تماشا ▶</button>
                  <button className="btn ghost" onClick={restart}>از اول ↺</button>
                </div>
              )}
            </motion.div>
          )}
        </>
      )}

      <AnimatePresence>
        {vid && (
          <Cinema
            key="cinema"
            onClose={() => setVid(false)}
            onEnded={() => { setWatched(true); say(`تولدت مبارک ${CONFIG.name} 🤍🦎`) }}
          />
        )}
      </AnimatePresence>
    </Stage>
  )
}
```

### `src/App.tsx`
```tsx
import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Background, type Mode } from './components'
import { Dock, SoundButton } from './gecko'
import { Prologue } from './prologue'
import { Cake, Finale, Globe, Leaves, Penalty, Stars, type SceneProps } from './scenes'
import { audio } from './audio'

const scenes = [Leaves, Globe, Stars, Penalty, Cake, Finale]
const battery = [22, 40, 58, 76, 92, 100]

// برای تست سریع: آدرس را با ?s=5 باز کن تا مستقیم بپری به صحنه‌ی ششم
const q = new URLSearchParams(window.location.search).get('s')
const qs = q === null ? null : Math.min(Math.max(parseInt(q, 10) || 0, 0), scenes.length - 1)

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'story'>(qs === null ? 'intro' : 'story')
  const [run, setRun] = useState(0)
  const [step, setStep] = useState(qs ?? 0)
  const [mode, setMode] = useState<Mode>(qs && qs > 0 ? 'snow' : 'autumn')
  const [line, setLine] = useState('')
  const [pro, setPro] = useState(3)
  const [sound, setSound] = useState(true)

  useEffect(() => { audio.setEnabled(sound) }, [sound])

  const say = useCallback((s: string) => setLine(s), [])
  const next = useCallback(() => setStep(s => Math.min(s + 1, scenes.length - 1)), [])
  const startStory = useCallback(() => setPhase('story'), [])
  const restart = useCallback(() => {
    setStep(0); setMode('autumn'); setLine(''); setPro(3)
    setRun(r => r + 1); setPhase('intro')
  }, [])

  const props: SceneProps = { next, restart, say, setMode }
  const Scene = scenes[step]
  const b = phase === 'intro' ? pro : battery[step]

  return (
    <>
      <Background mode={mode} />
      <div className="app">
        <header className="top">
          <div className="battery">
            <span>🔋 باتری اجتماعی</span>
            <div className="bar"><i style={{ width: `${b}%` }} /></div>
            <b dir="ltr">{b}%</b>
          </div>
          <SoundButton on={sound} toggle={() => setSound(v => !v)} />
        </header>

        {phase === 'story' && (
          <div className="dots">
            {scenes.map((_, i) => <i key={i} className={i === step ? 'on' : i < step ? 'past' : ''} />)}
          </div>
        )}

        {phase === 'intro' ? (
          <Prologue key={run} onDone={startStory} setBattery={setPro} />
        ) : (
          <>
            <main className="stage">
              <AnimatePresence mode="wait">
                <Scene key={step} {...props} />
              </AnimatePresence>
            </main>
            <Dock say={line} />
          </>
        )}
      </div>
    </>
  )
}
```

### `src/styles.css` (جایگزین کامل)
```css
:root{--ink:#070a24;--gold:#f7c15a;--amber:#f08a3c;--line:rgba(255,255,255,.16);--soft:#c6cdf5}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body,#root{height:100%}
body{margin:0;background:var(--ink);color:#f4f6ff;font-family:'Vazirmatn',system-ui,sans-serif;overflow:hidden}
button{font:inherit;cursor:pointer}

/* ================= Background ================= */
.bg{position:fixed;inset:0;z-index:0;overflow:hidden;background:var(--ink)}
.bg-layer{position:absolute;inset:0;transition:opacity 3s ease}
.bg-layer.a{background:
  radial-gradient(ellipse at 50% 115%,rgba(240,138,60,.5),transparent 55%),
  radial-gradient(ellipse at 15% 0%,#2a3190 0,transparent 55%),
  linear-gradient(#0b1040,#12186a 60%,#1b1f6e)}
.bg-layer.s{opacity:0;background:
  radial-gradient(ellipse at 50% 115%,rgba(160,200,255,.42),transparent 55%),
  radial-gradient(ellipse at 85% 0%,#3a47b5 0,transparent 55%),
  linear-gradient(#070a2c,#10165e 60%,#1a2a80)}
.bg.snow .bg-layer.s{opacity:1}
.aurora{position:absolute;left:-20%;right:-20%;top:-5%;height:55%;opacity:0;transition:opacity 4s;filter:blur(38px);
  background:linear-gradient(100deg,transparent 10%,rgba(90,220,200,.35) 30%,rgba(120,140,255,.4) 50%,rgba(190,110,255,.3) 70%,transparent 90%);
  animation:aur 14s ease-in-out infinite alternate}
.bg.snow .aurora{opacity:.7}
@keyframes aur{from{transform:translateX(-6%) skewX(-8deg)}to{transform:translateX(6%) skewX(8deg)}}
.moon{position:absolute;top:8%;right:12%;width:70px;height:70px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%,#fff4d0,#f3c978 70%);
  box-shadow:0 0 60px 18px rgba(247,193,90,.32);transition:box-shadow 3s}
.moon::before{content:'';position:absolute;inset:0;border-radius:50%;opacity:0;transition:opacity 3s;
  background:radial-gradient(circle at 35% 35%,#fff,#cfdcff 70%)}
.bg.snow .moon{box-shadow:0 0 70px 20px rgba(160,190,255,.4)}
.bg.snow .moon::before{opacity:1}
.star{position:absolute;border-radius:50%;background:#fff;opacity:.55;animation:tw 3s infinite alternate}
@keyframes tw{to{opacity:.1;transform:scale(.55)}}
.shoot{position:absolute;top:14%;left:72%;width:90px;height:1.5px;opacity:0;
  background:linear-gradient(90deg,#fff,transparent);animation:shoot 9s linear infinite}
.shoot.s2{top:32%;left:34%;animation-delay:4.5s;animation-duration:13s}
@keyframes shoot{
  0%{opacity:0;transform:rotate(-30deg) translateX(0)}
  2%{opacity:1}
  9%{opacity:0;transform:rotate(-30deg) translateX(-280px)}
  100%{opacity:0}}
.hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:22%}
.hills path{transition:fill 3s}
.hills .h1{fill:#17155a}.hills .h2{fill:#0e0d44}
.bg.snow .hills .h1{fill:#5365c4}.bg.snow .hills .h2{fill:#8fa2ea}
.particles{position:absolute;inset:0;width:100%;height:100%}
.vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(2,3,20,.55))}

/* ================= Layout ================= */
.app{position:relative;z-index:1;height:100dvh;max-width:560px;margin:0 auto;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px 6px}
.battery{flex:1;display:flex;align-items:center;gap:8px;font-size:11px;color:#cfd6ff}
.bar{flex:1;max-width:150px;height:8px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--amber),var(--gold));transition:width 1s ease}
.icon-btn{width:36px;height:36px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.08);color:#fff}
.dots{display:flex;justify-content:center;gap:7px;padding:2px 0 4px}
.dots i{width:6px;height:6px;border-radius:99px;background:rgba(255,255,255,.2);transition:all .4s}
.dots i.past{background:rgba(247,193,90,.6)}
.dots i.on{width:22px;background:var(--gold)}
.stage{flex:1;display:flex;padding:4px 16px;overflow-y:auto;overflow-x:hidden;min-height:0}
.scene{width:100%;margin:auto;text-align:center;padding:6px 0}
.head{margin-bottom:10px}
.kicker{display:inline-block;padding:4px 12px;border-radius:99px;font-size:11px;letter-spacing:1px;
  color:var(--gold);background:rgba(247,193,90,.08);border:1px solid rgba(247,193,90,.3)}
h1{font-size:26px;font-weight:900;line-height:1.5;margin:8px 0 2px;text-shadow:0 4px 20px rgba(0,0,0,.4)}
.sub{color:var(--soft);font-size:13.5px;line-height:2;margin:2px 0}
.row{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap}

.btn{margin-top:16px;border:0;border-radius:99px;padding:13px 28px;font-weight:700;font-size:14px;
  color:#1b1500;background:linear-gradient(120deg,#ffe19a,#f0a248);
  box-shadow:0 10px 30px rgba(240,162,72,.35);transition:transform .2s,opacity .3s}
.btn:active{transform:scale(.96)}
.btn:disabled{opacity:.35;box-shadow:none}
.btn.ghost{background:rgba(255,255,255,.06);color:#dfe4ff;border:1px solid var(--line);box-shadow:none}

/* ================= Gecko dock ================= */
.dock{display:flex;align-items:flex-end;gap:12px;padding:6px 16px calc(14px + env(safe-area-inset-bottom))}
.bubble{position:relative;flex:1;min-height:74px;padding:13px 16px;font-size:13.5px;line-height:1.95;
  color:#161b4d;background:#fff;border-radius:20px 20px 6px 20px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.bubble::after{content:'';position:absolute;right:-16px;bottom:16px;border:8px solid transparent;border-left-color:#fff}

/* ================= Prologue ================= */
.m{transition:none!important}
.prologue{flex:1;min-height:0;display:flex;flex-direction:column;padding:4px 16px calc(14px + env(safe-area-inset-bottom));overflow-y:auto;overflow-x:hidden}
.p-inner{margin:auto;width:100%;display:flex;flex-direction:column;align-items:center;gap:14px}
.g{position:relative;isolation:isolate;touch-action:manipulation}
.g-img{display:block;width:100%;height:auto;cursor:pointer;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 12px 18px rgba(0,0,0,.55))}
.g-hero{width:clamp(150px,min(58vw,32dvh),290px)}
.g-hero::before{content:'';position:absolute;inset:-22%;border-radius:50%;z-index:-1;background:radial-gradient(circle,rgba(143,155,255,.5),rgba(143,155,255,0) 65%)}
.g-hero::after{content:'';position:absolute;left:14%;right:14%;bottom:-6px;height:14px;border-radius:50%;z-index:-1;background:rgba(0,0,0,.5);filter:blur(8px)}
.g-dock{width:92px;flex:none}
@media (min-width:700px){.g-dock{width:110px}}
.p-bubble{position:relative;width:100%;max-width:420px;min-height:96px;padding:15px 18px;display:grid;place-items:center;
  border-radius:22px;background:#fff;color:#161b4d;font-size:14.5px;line-height:2;text-align:center;box-shadow:0 12px 34px rgba(0,0,0,.35)}
.p-bubble::after{content:'';position:absolute;left:50%;bottom:-13px;margin-left:-10px;border:10px solid transparent;border-top-color:#fff;border-bottom:0}
.p-actions{width:100%;max-width:420px;min-height:190px;display:flex;justify-content:center;align-items:flex-start}
.p-step{width:100%}
.choices{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:center;padding-top:6px}
.choices .btn,.age-wrap .btn{margin-top:0}
.opt-list{display:flex;flex-direction:column;gap:10px;width:100%}
.opt{width:100%;padding:14px 16px;border-radius:18px;border:1px solid var(--line);background:rgba(255,255,255,.1);color:#fff;font-weight:700;font-size:14px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.opt.good{border-color:var(--gold);background:rgba(247,193,90,.22);box-shadow:0 0 24px rgba(247,193,90,.35)}
.age-wrap{display:flex;flex-direction:column;align-items:center;gap:14px}
.age-box{direction:ltr;display:flex;align-items:center;justify-content:center;gap:18px}
.round{width:54px;height:54px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.1);color:#fff;font-size:28px;line-height:1;transition:transform .15s,background .2s}
.round:active{transform:scale(.88);background:rgba(255,255,255,.2)}
.age-num{position:relative;width:120px;height:84px;overflow:hidden;font-size:68px;font-weight:900;color:var(--gold);text-shadow:0 0 24px rgba(247,193,90,.55)}
.age-num span{position:absolute;inset:0;display:grid;place-items:center}
.btn.pulse{animation:pulse 1.2s infinite}
@keyframes pulse{0%,100%{box-shadow:0 10px 30px rgba(240,162,72,.35)}50%{box-shadow:0 0 0 9px rgba(247,193,90,.14),0 10px 40px rgba(247,193,90,.75)}}
.dodge-zone{position:relative;width:100%;height:190px}
.dodge-zone .btn{margin-top:0}
.dodge-zone .yes{position:absolute;left:50%;top:38%}
.dodge-zone .dodge{position:absolute;white-space:nowrap;z-index:2}
.finale{text-align:center;padding-top:6px}
.finale b{display:block;font-size:64px;font-weight:900;line-height:1.2;color:var(--gold);text-shadow:0 0 30px rgba(247,193,90,.7)}
.finale small{color:var(--soft);font-size:13px}

/* ================= ۱ · درخت ================= */
.tree{position:relative;width:min(100%,340px,44dvh);aspect-ratio:1/1;margin:4px auto 0}
.tree::before{content:'';position:absolute;inset:-6% -10% 25% -10%;background:radial-gradient(ellipse at 50% 40%,rgba(247,193,90,.2),transparent 65%);pointer-events:none}
.tree svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.leaf-btn{position:absolute;width:13%;aspect-ratio:1;padding:0;border:0;background:none;filter:drop-shadow(0 0 10px rgba(247,193,90,.8))}
.leaf-btn::after{content:'';position:absolute;inset:-14px}
.leaf-btn svg{width:100%;height:100%;display:block;position:static}
.count{margin-top:6px;font-size:12px;color:var(--soft)}
.note-wrap{position:fixed;inset:0;z-index:50;display:grid;place-items:center;padding:22px;background:rgba(4,6,28,.7);backdrop-filter:blur(6px)}
.note{width:100%;max-width:340px;text-align:center;padding:26px 22px 22px;border-radius:22px;color:#3a2a10;
  background:linear-gradient(#fff8e6,#f6e7c3);box-shadow:0 30px 80px rgba(0,0,0,.5)}
.note-leaf{width:58px;margin:-58px auto 0}
.note-leaf svg{width:100%;display:block}
.note-tag{display:inline-block;font-size:11px;font-weight:700;color:#a5651e;border-bottom:1px dashed #d9b36c;padding-bottom:3px;margin:8px 0 6px}
.note p{font-size:14.5px;line-height:2.1;margin:6px 0 2px}

/* ================= ۲ · گوی برفی ================= */
.globe-wrap{display:flex;flex-direction:column;align-items:center;margin:6px 0 0}
.globe{position:relative;width:min(270px,40dvh);aspect-ratio:1;border-radius:50%;overflow:hidden;touch-action:none;cursor:grab;user-select:none;
  transform-origin:50% 100%;border:2px solid rgba(255,255,255,.4);
  box-shadow:inset 0 0 40px rgba(150,170,255,.45),0 0 50px rgba(120,140,255,.3)}
.globe-art,.globe-snow{position:absolute;inset:0;width:100%;height:100%}
.globe-shine{position:absolute;inset:0;border-radius:50%;pointer-events:none;
  background:radial-gradient(ellipse at 30% 18%,rgba(255,255,255,.55),transparent 28%),radial-gradient(circle at 70% 90%,rgba(255,255,255,.12),transparent 40%)}
.glow{opacity:0;transition:opacity 2.2s}.glow.on{opacity:1}
.globe-base{position:relative;z-index:2;margin-top:-20px;width:min(250px,38dvh);padding:20px 12px 10px;text-align:center;
  border-radius:8px 8px 20px 20px;background:linear-gradient(#3a47b5,#1c2477);border:1px solid rgba(247,193,90,.45);box-shadow:0 14px 30px rgba(0,0,0,.45)}
.globe-base span{display:block;font-size:12px;color:rgba(247,193,90,.5);transition:all 1.5s}
.globe-base span.on{color:var(--gold);text-shadow:0 0 12px rgba(247,193,90,.6)}
.flakes{display:flex;gap:10px;justify-content:center;margin:12px 0 0}
.flakes i{font-style:normal;opacity:.25;transition:.4s}
.flakes i.on{opacity:1;text-shadow:0 0 10px #fff}

/* ================= ۳ · ستاره‌ها ================= */
.sky{position:relative;width:min(100%,340px,44dvh);aspect-ratio:1/1;margin:6px auto 0;border-radius:24px;
  background:radial-gradient(circle at 50% 45%,rgba(120,140,255,.2),transparent 65%);border:1px solid rgba(255,255,255,.08)}
.sky svg{position:absolute;inset:0;width:100%;height:100%}
.decoy{position:absolute}
.star-btn{position:absolute;width:38px;height:38px;margin:-19px 0 0 -19px;border:0;background:none;padding:0;display:grid;place-items:center}
.star-btn::before{content:'';width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 12px 3px rgba(255,255,255,.7);transition:.4s}
.star-btn.on::before{background:var(--gold);box-shadow:0 0 18px 6px rgba(247,193,90,.8)}
.star-btn.bad::before{background:#ff8a8a;box-shadow:0 0 14px 4px rgba(255,120,120,.8)}
.star-btn.next::after{content:'';position:absolute;inset:4px;border-radius:50%;border:1px solid rgba(255,255,255,.8);animation:ring 1.6s infinite}
@keyframes ring{from{transform:scale(.5);opacity:1}to{transform:scale(1.6);opacity:0}}
.astro{margin:12px auto 0;max-width:320px;padding:12px 16px;border-radius:18px;background:rgba(255,255,255,.08);border:1px solid rgba(247,193,90,.35)}
.astro small{display:block;font-size:10px;color:var(--soft);letter-spacing:.3px}
.astro b{display:block;font-size:12px;color:var(--gold);margin-top:4px}
.astro h2{margin:2px 0 4px;font-size:22px;font-weight:900;text-shadow:0 0 18px rgba(247,193,90,.5)}
.astro p{margin:0;font-size:12px;color:var(--soft);line-height:1.9}

/* ================= ۴ · پنالتی ================= */
.arena{position:relative;height:min(300px,40dvh);border-radius:26px;overflow:hidden;border:1px solid var(--line);margin:8px 0;
  background:linear-gradient(#04061c 0,#0a1042 36%,#0c5b44 36.2%,#0a6a49)}
.stands{position:absolute;left:0;right:0;top:0;height:36%;
  background-image:radial-gradient(circle,rgba(110,125,230,.55) 1.1px,transparent 1.6px);background-size:10px 8px;
  -webkit-mask-image:linear-gradient(#000 20%,rgba(0,0,0,.2));mask-image:linear-gradient(#000 20%,rgba(0,0,0,.2))}
.lone{position:absolute;left:68%;top:22%;width:6px;height:6px;border-radius:50%;background:#ffd98a;box-shadow:0 0 10px 3px rgba(255,217,138,.8);animation:tw 2.4s infinite alternate}
.lone.cheer{animation:cheer .3s 8 alternate}
@keyframes cheer{to{transform:translateY(-7px) scale(1.5)}}
.flood{position:absolute;top:-14px;width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,255,255,0) 70%);animation:flood 2.4s both}
.flood.l{left:6%}.flood.r{right:6%}
.beam{position:absolute;top:0;width:45%;height:100%;transform-origin:50% 0;background:linear-gradient(rgba(255,255,255,.14),transparent 80%);
  clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);animation:flood 2.4s both}
.beam.l{left:-10%;transform:rotate(-14deg)}.beam.r{right:-10%;transform:rotate(14deg)}
@keyframes flood{0%,18%{opacity:0}22%{opacity:.9}26%{opacity:0}40%{opacity:.8}44%,100%{opacity:1}}
.turf{position:absolute;left:0;right:0;top:36%;bottom:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 30px,transparent 30px 60px)}
.box{position:absolute;left:14%;right:14%;top:42%;height:48%;border:2px solid rgba(255,255,255,.3);border-top:0}
.box.b2{left:32%;right:32%;top:42%;height:22%}
.spot{position:absolute;left:50%;top:80%;width:5px;height:5px;margin:-2px 0 0 -2px;border-radius:50%;background:rgba(255,255,255,.6)}
.goal{position:absolute;left:24%;right:24%;top:20%;height:24%;border:3px solid #fff;border-bottom:0;border-radius:4px 4px 0 0;transform-origin:50% 100%;
  background:repeating-linear-gradient(0deg,transparent 0 8px,rgba(255,255,255,.25) 9px),repeating-linear-gradient(90deg,transparent 0 8px,rgba(255,255,255,.25) 9px)}
.ball{position:absolute;font-size:30px;line-height:1;filter:drop-shadow(0 6px 4px rgba(0,0,0,.5))}
.aim{position:relative;height:14px;margin:16px 8px 2px;border-radius:99px;background:rgba(255,255,255,.16)}
.zone{position:absolute;left:32%;right:32%;top:0;bottom:0;border-radius:99px;background:rgba(110,231,160,.65)}
.marker{position:absolute;top:-5px;left:50%;width:6px;height:24px;border-radius:3px;background:#fff;box-shadow:0 0 12px #fff;transform:translateX(-50%)}
.board{display:flex;justify-content:center;align-items:center;gap:12px;margin:8px auto 0;padding:10px 20px;width:fit-content;border-radius:14px;background:#050719;border:1px solid rgba(255,255,255,.14)}
.board div{text-align:center}
.board small{display:block;font-size:10px;color:#8e98cc}
.board span{font-size:16px;font-weight:700;color:var(--soft)}
.board b{font-size:32px;color:var(--gold);text-shadow:0 0 14px rgba(247,193,90,.6)}

/* ================= ۵ · کیک ================= */
.cake3d{position:relative;width:240px;height:230px;margin:36px auto 0;cursor:pointer}
.num-candles{position:absolute;top:0;left:0;right:0;display:flex;justify-content:center;gap:16px;z-index:3}
.numcandle{position:relative;width:54px;height:76px;display:grid;place-items:center;font-size:56px;font-weight:900;color:#4a3208;
  border-radius:12px;background:linear-gradient(145deg,#ffe9a8,#f0b94c 55%,#c98d38);
  box-shadow:0 8px 18px rgba(0,0,0,.4),inset 0 0 12px rgba(255,255,255,.5)}
.flame{position:absolute;top:-32px;left:50%;width:16px;height:28px;margin-left:-8px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;
  background:radial-gradient(#fff6c8,#ffb43c 60%,transparent 72%);box-shadow:0 0 24px 8px rgba(255,180,60,.6);animation:flick .45s infinite alternate}
@keyframes flick{to{transform:scale(.82) rotate(6deg);opacity:.8}}
.smoke{position:absolute;top:-26px;left:50%;width:10px;height:50px;margin-left:-5px;border-radius:50%;opacity:0;filter:blur(4px);
  background:linear-gradient(rgba(255,255,255,.55),transparent);animation:smoke 3s ease-out forwards}
@keyframes smoke{0%{opacity:.9;transform:translateY(0) scaleX(1)}100%{opacity:0;transform:translateY(-60px) scaleX(2.4)}}
.tier{position:absolute;left:50%;transform:translateX(-50%);border-radius:14px;overflow:hidden}
.tier.top{bottom:98px;width:158px;height:62px;display:grid;place-items:center;background:linear-gradient(#3a47b5,#232b8a);border:2px solid var(--gold)}
.tier.top b{font-size:9px;letter-spacing:2px;color:var(--gold)}
.tier.bot{bottom:34px;width:222px;height:74px;background:linear-gradient(#fff,#d9dfff);border-top:8px solid #2a3590}
.tier.bot::before{content:'';position:absolute;left:0;right:0;top:0;height:16px;background:radial-gradient(circle at 50% 0,#2a3590 8px,transparent 9px) 0 0/28px 16px repeat-x}
.plate{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);width:256px;height:22px;border-radius:50%;background:linear-gradient(#cfd4ff,#8d96d6);box-shadow:0 10px 24px rgba(0,0,0,.5)}
.mic-live{color:#ff9a9a;font-size:12px;animation:tw 1s infinite alternate}
.wish{display:block;width:100%;max-width:340px;margin:12px auto 0;padding:12px 14px;border-radius:16px;border:1px solid var(--line);
  background:rgba(255,255,255,.1);color:#fff;font:inherit;font-size:14px;text-align:center;resize:none;outline:none}
.wish::placeholder{color:#9aa4d8}.wish:focus{border-color:rgba(247,193,90,.6)}
.dim{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,transparent 0,rgba(2,3,18,.82) 70%)}
.lantern-layer{position:fixed;inset:0;z-index:6;pointer-events:none;display:flex;justify-content:center;align-items:flex-end;padding-bottom:24vh}
.lantern{position:relative;width:74px;height:94px;display:grid;place-items:center}
.lantern-body{position:absolute;inset:0;border-radius:18px 18px 30px 30px/22px 22px 36px 36px;background:linear-gradient(#ffb347,#ff7a2f);
  box-shadow:0 0 50px 16px rgba(255,150,60,.55),inset 0 0 18px rgba(255,240,170,.8)}
.lantern p{position:relative;margin:0;padding:0 10px;font-size:9px;line-height:1.5;color:#5a2200;font-weight:700;max-height:62px;overflow:hidden;text-align:center}

/* ================= ۶ · نامه و هدیه و ویدیو ================= */
.env{position:relative;width:230px;height:150px;margin:24px auto 10px;cursor:pointer;perspective:600px}
.env-body{position:absolute;inset:0;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:linear-gradient(160deg,#2a3590,#171d62);box-shadow:0 18px 40px rgba(0,0,0,.4)}
.env-flap{position:absolute;top:0;left:0;right:0;height:84px;transform-origin:top;transition:transform .8s ease;background:linear-gradient(#3b48b8,#2b3593);clip-path:polygon(0 0,100% 0,50% 100%)}
.env.open .env-flap{transform:rotateX(180deg)}
.seal{position:absolute;left:50%;top:62px;transform:translateX(-50%);width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:22px;
  background:linear-gradient(145deg,#ffe19a,#c98d38);box-shadow:0 4px 10px rgba(0,0,0,.4);transition:opacity .4s}
.env.open .seal{opacity:0}
.paper{text-align:right;padding:20px 18px;margin-bottom:6px;border-radius:18px;background:#fdf6e3;color:#2f2616;font-size:14px;line-height:2.1;
  box-shadow:0 14px 40px rgba(0,0,0,.4);white-space:pre-line}
.paper p{margin:0 0 8px}

.gift{position:relative;display:block;width:150px;height:150px;margin:56px auto 0;background:none;border:0;padding:0}
.gift:not(.open){animation:wob 2.6s ease-in-out infinite}
@keyframes wob{0%,100%{transform:rotate(0)}30%{transform:rotate(-4deg)}60%{transform:rotate(4deg)}}
.rays{position:absolute;left:50%;top:30%;width:320px;height:320px;margin:-160px 0 0 -160px;border-radius:50%;opacity:0;transition:opacity 1s;pointer-events:none;
  background:repeating-conic-gradient(from 0deg,rgba(247,193,90,.38) 0 8deg,transparent 8deg 22deg);
  -webkit-mask-image:radial-gradient(circle,#000 10%,transparent 68%);mask-image:radial-gradient(circle,#000 10%,transparent 68%);animation:spin 18s linear infinite}
.gift.open .rays{opacity:1}
@keyframes spin{to{transform:rotate(360deg)}}
.g-box{position:absolute;left:15px;right:15px;bottom:8px;height:80px;border-radius:8px;background:linear-gradient(#3b48b8,#232b8a);box-shadow:0 14px 26px rgba(0,0,0,.45)}
.g-box::before,.g-lid::before{content:'';position:absolute;left:50%;top:0;bottom:0;width:18px;margin-left:-9px;background:linear-gradient(90deg,#e9b24d,#ffe19a,#e9b24d)}
.g-lid{position:absolute;left:8px;right:8px;bottom:86px;height:28px;border-radius:8px;background:linear-gradient(#4553c9,#2f3aa6);
  transform-origin:left bottom;transition:transform .9s cubic-bezier(.3,1.4,.5,1)}
.gift.open .g-lid{transform:translate(-44px,-40px) rotate(-30deg)}
.bow{position:absolute;left:50%;top:-4px;width:0;height:0}
.bow::before,.bow::after{content:'';position:absolute;top:-18px;width:26px;height:20px;border:5px solid #ffe19a;border-radius:50%}
.bow::before{left:-28px;transform:rotate(-20deg)}
.bow::after{left:2px;transform:rotate(20deg)}
.g-play{position:absolute;left:50%;bottom:34px;width:58px;height:58px;margin-left:-29px;border-radius:50%;display:grid;place-items:center;
  background:radial-gradient(circle at 35% 30%,#fff3c4,#f7c15a 70%);box-shadow:0 0 30px 8px rgba(247,193,90,.7);
  transform:translateY(0) scale(0);transition:transform .8s .4s cubic-bezier(.3,1.6,.5,1)}
.g-play::before,.big-play::before{content:'';margin-left:5px;border-left:18px solid #2a1b00;border-top:11px solid transparent;border-bottom:11px solid transparent}
.gift.open .g-play{transform:translateY(-70px) scale(1);animation:bob 2.2s 1.3s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(-70px) scale(1)}50%{transform:translateY(-78px) scale(1.07)}}
.gift-hint{margin:6px 0 0;font-size:13px;color:var(--soft)}

.cinema{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:18px;
  background:radial-gradient(ellipse at 50% 30%,#1a2270,#04051a 75%)}
.cinema .x{position:absolute;top:calc(14px + env(safe-area-inset-top));left:14px;width:40px;height:40px;border-radius:50%;
  border:1px solid var(--line);background:rgba(255,255,255,.1);color:#fff;font-size:16px;z-index:2}
.screen{position:relative;width:100%;max-width:900px;display:grid;place-items:center}
.screen video{width:100%;max-height:78dvh;border-radius:18px;background:#000;box-shadow:0 0 0 1px rgba(255,255,255,.1),0 30px 80px rgba(0,0,0,.6),0 0 90px rgba(247,193,90,.18)}
.big-play{position:absolute;width:76px;height:76px;border-radius:50%;border:0;display:grid;place-items:center;
  background:radial-gradient(circle at 35% 30%,#fff3c4,#f7c15a 70%);box-shadow:0 0 40px 10px rgba(247,193,90,.6)}
.after{display:flex;gap:10px;align-items:center}
.after .btn{margin-top:0}
.vid-err{text-align:center;color:var(--soft);line-height:2}

.confetti{position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden}
.confetti i{position:absolute;top:-20px;width:8px;height:14px;border-radius:2px;opacity:.9;animation:fall linear forwards}
@keyframes fall{to{transform:translateY(110vh) rotate(720deg)}}

@media (min-width:700px){h1{font-size:30px}}
@media (max-height:700px){h1{font-size:22px}.head{margin-bottom:4px}}
@media (prefers-reduced-motion:reduce){.star,.flame,.aurora,.shoot,.rays{animation:none}}
```

---

## گذاشتن ویدیو

1. ویدیو را با نام **`birthday.mp4`** در مسیر `public/assets/` بگذار.
2. برای گوشی و گیت‌هاب بهتر است حجمش کم باشد (زیر حدود ۲۵ مگابایت، حداکثر ۱۰۰ مگابایت). با این دستور فشرده‌اش کن (نیاز به ffmpeg):
   ```bash
   ffmpeg -i input.mp4 -vf "scale=-2:720" -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart public/assets/birthday.mp4
   ```
3. فرمت mp4 با H.264 و AAC روی همه‌ی مرورگرها و iOS کار می‌کند. فایل‌های `.mov` یا HEVC روی بعضی دستگاه‌ها پخش نمی‌شوند.
4. اگر فایل نباشد، پیام «ویدیو هنوز آماده نیست» نمایش داده می‌شود و پروژه خراب نمی‌شود.
5. موقع پخش ویدیو، آهنگ پس‌زمینه خودکار قطع می‌شود و بعد از بستن برمی‌گردد.

## تست سریع

آدرس را با `?s=` باز کن تا مستقیم بپری به یک صحنه:
`http://localhost:5173/?s=5` (صحنه‌ی آخر و ویدیو). شماره‌ها از ۰ تا ۵ هستند. این را به او نگو 😄

## چند نکته

- **موبایل:** حتماً روی گوشی تست کن، مخصوصاً گوی برفی، صحنه‌ی پنالتی، میکروفون و ویدیو. میکروفون فقط روی HTTPS کار می‌کند و گیت‌هاب پیجز HTTPS است.
- **شخصی‌سازی:** مهم‌ترین بخش `config.ts` است. اگر دو شوخی یا خاطره‌ی واقعی بین خودتان در برگ‌ها و نامه بگذاری، اثرش از همه‌ی انیمیشن‌ها بیشتر است.
- **آهنگ:** یک آهنگ پیانوی آرام با نام `music.mp3` در `public/assets/` بگذار تا بعد از کلیک اول پخش شود.
- **کلمه‌ی «امروز»:** جمله‌ی «امروز چه روزیه؟» در پرولوگ فرض می‌کند لینک را در روز تولد می‌فرستی.

اگر خواستی، می‌توانم نامه و برگ‌ها را با اطلاعات واقعی‌تری از رابطه‌تان بازنویسی کنم، یا قفل تاریخ را اضافه کنم تا لینک فقط در روز تولد باز شود.