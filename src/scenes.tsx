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
  const taken = useRef(new Set<number>())
  const later = useLater()
  // اگر تعداد برگ‌های config با جایگاه‌های درخت (۶ تا) فرق کند، کمترینشان ملاک است
  const total = Math.min(CONFIG.leaves.length, LEAF_SPOTS.length)

  useEffect(() => { say('پاییز همه‌ی رازهاش رو روی شاخه‌ها جا گذاشته. بچینشون 🍂') }, [])

  const take = () => {
    if (open === null || taken.current.has(open)) return
    const i = open
    taken.current.add(i)
    sfx.pop()
    setGot(g => [...g, i])
    setOpen(null)
    if (taken.current.size === total) {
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
          {LEAF_SPOTS.slice(0, total).map((s, i) =>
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
                onClick={() => {
                  if (taken.current.has(i)) return   // برگِ در حال افتادن دیگر قابل انتخاب نیست
                  sfx.pop(); setOpen(i)
                }}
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
          {Array.from({ length: Math.max(0, linked - 1) }).map((_, i) => (
            <motion.path
              key={i}
              d={`M${P[i].x} ${P[i].y} L${P[i + 1].x} ${P[i + 1].y}`}
              stroke="#ffe19a" strokeWidth=".9" strokeLinecap="round" fill="none"
              {...({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.5 } } as any)}
            />
          ))}
          {linked === total && (
            <motion.path
              d={`M${P[total - 1].x} ${P[total - 1].y} L${P[0].x} ${P[0].y}`}
              stroke="#ffe19a" strokeWidth=".9" strokeLinecap="round" fill="none"
              {...({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.6 } } as any)}
            />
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
  const listening = useRef(false)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    say('یه آرزو توی ذهنت بساز. شمع‌ها منتظرن.')
    return () => { alive.current = false; stopMic.current() }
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
    if (listening.current || blown.current) return
    listening.current = true
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      })
      if (!alive.current || blown.current) { stream.getTracks().forEach(t => t.stop()); return }
      const AC = window.AudioContext || (window as any).webkitAudioContext
      const actx: AudioContext = new AC()
      await actx.resume().catch(() => {})          // لازم برای iOS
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
        listening.current = false
        setMic(false)
      }
      const tick = () => {
        an.getByteTimeDomainData(buf)
        let s = 0
        for (const v of buf) { const d = (v - 128) / 128; s += d * d }
        const rms = Math.sqrt(s / buf.length)
        hits = rms > 0.18 ? hits + 1 : Math.max(0, hits - 1)   // اگر حساس/بی‌حس بود، روی گوشی خودت تنظیمش کن
        if (hits > 6) { blow(); return }
        raf = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      listening.current = false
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
          {fa(CONFIG.age).split('').map((d, i) => (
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
