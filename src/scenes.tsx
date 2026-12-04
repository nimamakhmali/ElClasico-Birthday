import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CONFIG } from './config'
import { Confetti, Typewriter, type Mode } from './components'

export type SceneProps = {
  next: () => void
  restart: () => void
  say: (s: string) => void
  setMode: (m: Mode) => void
}

const Card = ({ children }: { children: ReactNode }) => (
  <motion.div
    className="card"
    initial={{ opacity: 0, y: 24, scale: 0.97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
)

/* ============ پرده ۰: ورود ============ */
/*export function Intro({ next, say }: SceneProps) {
  useEffect(() => {
    say(`هی ${CONFIG.name}... بیدار بودی؟ نترس، من فقط یه مارمولکم 🦎 شنیدم امشب یه نفر ۲۲ ساله میشه و شلوغی دوست نداره؛ برای همین فقط خودم اومدم.`)
  }, [])
  return (
    <Card>
      <span className="chip">۲۲ · پاییز · نسخه‌ی آروم</span>
      <h1>سلام <em>{CONFIG.name}</em></h1>
      <p className="sub">
        اینجا خبری از شلوغی نیست.<br />
        فقط یه شبِ نیلی، چندتا برگ زرد و یه مارمولکِ رئالی.
      </p>
      <button className="btn" onClick={next}>در رو باز کن 🚪</button>
    </Card>
  )
}
*/
/* ============ پرده ۱: برگ‌های پاییز ============ */
const spots = [
  { x: 10, y: 4, r: -20 }, { x: 62, y: 0, r: 15 }, { x: 34, y: 34, r: 40 },
  { x: 74, y: 42, r: -35 }, { x: 8, y: 62, r: 25 }, { x: 50, y: 70, r: -10 },
]
const leafCols = ['#f7c15a', '#f08a3c', '#e0a43a', '#c9622b', '#ffd98a', '#e8833a']
const reactions = [
  'اولی رو گرفتی! بقیه هم منتظرتن 🍂',
  'آفرین. هر برگ یه راز کوچیکه 🤫',
  'نصفش تموم شد! نفس‌گیر نیست، نه؟ آروم.',
  'فقط دوتا مونده... دارم هیجان‌زده میشم و نباید 😅',
  'یکی دیگه...!',
]

function LeafSvg({ c }: { c: string }) {
  return (
    <svg viewBox="0 0 64 64" width="62" height="62">
      <path d="M32 4C50 14 58 34 32 60 6 34 14 14 32 4Z" fill={c} />
      <path d="M32 12V58M32 30L44 22M32 40L20 32" stroke="rgba(0,0,0,.28)" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function Leaves({ next, say, setMode }: SceneProps) {
  const [got, setGot] = useState<number[]>([])
  const [open, setOpen] = useState<number | null>(null)
  const total = CONFIG.leaves.length
  const done = got.length === total

  useEffect(() => { say('این برگا از پاییزِ تو جا مونده. هر کدوم یه چیزی برات نوشته. روشون بزن!') }, [])

  const take = () => {
    if (open === null) return
    const g = [...got, open]
    setGot(g); setOpen(null)
    if (g.length === total) {
      setMode('snow')
      say('صبر کن... چرا یهو سردم شد؟ ❄️ وای، برف! من مارمولکم و برف دوست ندارم... ولی تو دوست داری، پس تحمل می‌کنم 🥶🦎')
    } else say(reactions[g.length - 1] ?? '')
  }

  return (
    <Card>
      <span className="chip">🍂 {got.length} / {total}</span>
      {!done ? (
        <>
          <h1>برگ‌های پاییزِ تو</h1>
          <p className="sub">روی هر برگ بزن</p>
          <div className="field">
            {spots.map((s, i) =>
              got.includes(i) ? null : (
                <motion.button
                  key={i}
                  className="leaf-btn"
                  style={{ left: `${s.x}%`, top: `${s.y}%`, rotate: s.r }}
                  animate={{ y: [0, -10, 0], rotate: [s.r, s.r + 8, s.r] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setOpen(i)}
                >
                  <LeafSvg c={leafCols[i]} />
                </motion.button>
              )
            )}
          </div>
        </>
      ) : (
        <>
          <h1>پاییز تموم شد… ❄️</h1>
          <p className="sub">ولی ببین چی داره می‌باره.<br />اولین برفِ سال ۲۲.</p>
          <button className="btn" onClick={next}>بریم کنار پنجره 🪟</button>
        </>
      )}

      {createPortal(
        <AnimatePresence>
          {open !== null && (
            <motion.div className="note-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="note" initial={{ scale: 0.8, rotate: -4, y: 30 }} animate={{ scale: 1, rotate: 0, y: 0 }} exit={{ scale: 0.8, opacity: 0 }}>
                <div className="note-leaf"><LeafSvg c={leafCols[open]} /></div>
                <p>{CONFIG.leaves[open]}</p>
                <button className="btn" onClick={take}>برش دارم 🍂</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </Card>
  )
}

/* ============ پرده ۲: شیشه‌ی بخارگرفته ============ */
export function Frost({ next, say }: SceneProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [clear, setClear] = useState(false)

  useEffect(() => { say('شیشه بخار کرده! با انگشتت پاکش کن... یه چیزی اون‌طرفه 👀') }, [])
  useEffect(() => { if (clear) say('دیدی؟ گفتم یه چیزی اون‌طرفه. (من فقط پیام‌رسانم، نظرم رو نمی‌گم... ولی موافقم 😌)') }, [clear])

  useEffect(() => {
    const cv = ref.current!
    const box = cv.parentElement!.getBoundingClientRect()
    cv.width = box.width; cv.height = box.height
    const ctx = cv.getContext('2d', { willReadFrequently: true })!
    const g = ctx.createLinearGradient(0, 0, 0, cv.height)
    g.addColorStop(0, 'rgba(214,228,255,.97)'); g.addColorStop(1, 'rgba(160,180,240,.97)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height)
    ctx.fillStyle = 'rgba(30,40,110,.55)'
    ctx.font = '700 16px Vazirmatn, sans-serif'; ctx.textAlign = 'center'
    ctx.fillText('با انگشتت پاکم کن ✋', cv.width / 2, cv.height / 2)

    let drawing = false, moves = 0
    let last: { x: number; y: number } | null = null
    const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }

    const check = () => {
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data
      let c = 0, t = 0
      for (let i = 3; i < d.length; i += 64) { t++; if (d[i] < 40) c++ }
      if (c / t > 0.5) setClear(true)
    }
    const wipe = (e: PointerEvent) => {
      if (!drawing) return
      const p = pos(e), from = last ?? p
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = 48; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(p.x, p.y); ctx.stroke()
      last = p
      if (++moves % 10 === 0) check()
    }
    const down = (e: PointerEvent) => { drawing = true; last = null; wipe(e) }
    const up = () => { drawing = false; last = null }

    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', wipe)
    window.addEventListener('pointerup', up)
    return () => {
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', wipe)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  return (
    <Card>
      <h1>پشتِ شیشه</h1>
      <div className="window">
        <div className="inner">
          <div>
            <div className="big22">۲۲</div>
            <p>
              فصلِ بیست‌ودوم شروع شد،<br />
              و تو هنوز همون آدمی هستی که<br />
              <b>ساکتیش از هیاهوی بقیه قشنگ‌تره.</b>
            </p>
          </div>
        </div>
        <canvas ref={ref} className={clear ? 'gone' : ''} />
      </div>
      <button className="btn" disabled={!clear} onClick={next}>برنابئو منتظره ⚽</button>
    </Card>
  )
}

/* ============ پرده ۳: پنالتی در برنابئوی خالی ============ */
export function Penalty({ next, say }: SceneProps) {
  const [x, setX] = useState(50)
  const [phase, setPhase] = useState<'aim' | 'fly' | 'goal'>('aim')
  const [shotX, setShotX] = useState(50)
  const [perfect, setPerfect] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    say('برنابئو امشب خالیه. نه تماشاچی، نه هیاهو؛ فقط تو و یه توپ. دقیقاً همونی که دوست داری 😌 وقتی نشانگر تو منطقه‌ی سبزه بزن!')
  }, [])

  useEffect(() => {
    if (phase !== 'aim') return
    const t0 = performance.now()
    const loop = (t: number) => {
      setX(50 + 50 * Math.sin(((t - t0) / 1000) * 2.6))
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf.current)
  }, [phase])

  const shoot = () => {
    if (phase !== 'aim') return
    const p = Math.abs(x - 50) < 18
    setShotX(x); setPerfect(p); setPhase('fly')
    window.setTimeout(() => {
      setPhase('goal')
      say(p
        ? 'گوووووول! 🔥 بی‌سروصدا و دقیق؛ دقیقاً سبک خودت.'
        : 'کنار تیر بود 😬 ... VAR داره بررسی می‌کنه... داور (که یه گکوئه) میگه: گل! چون امشب تولدته 😎')
    }, 900)
  }

  return (
    <Card>
      <span className="chip">Quiet Bernabéu</span>
      <div className="pitch">
        <div className="goal" />
        <motion.div
          className="ball"
          style={{ x: '-50%' }}
          initial={{ left: '50%', top: '80%', scale: 1 }}
          animate={phase === 'aim' ? { left: '50%', top: '80%', scale: 1 } : { left: `${10 + shotX * 0.8}%`, top: '30%', scale: 0.55 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >⚽</motion.div>
      </div>

      {phase !== 'goal' ? (
        <>
          <div className="aim"><div className="zone" /><div className="marker" style={{ left: `${x}%` }} /></div>
          <button className="btn" disabled={phase !== 'aim'} onClick={shoot}>شووووت! ⚽</button>
        </>
      ) : (
        <>
          <div className="score"><span>{CONFIG.name}</span><b>۱</b><span>:</span><b>۰</b><span>سن ۲۱ سالگی</span></div>
          <button className="btn" onClick={next}>وقت کیک 🎂</button>
        </>
      )}
    </Card>
  )
}

/* ============ پرده ۴: کیک ============ */
export function Cake({ next, say }: SceneProps) {
  const [lit, setLit] = useState(true)
  useEffect(() => { say('وقتشه. یه آرزو کن و فوت کن. من چشمامو می‌بندم 🙈') }, [])

  const blow = () => {
    if (!lit) return
    setLit(false)
    say('شنیدم چی آرزو کردی! ...نه شوخی کردم، نشنیدم. ولی دعا می‌کنم برآورده بشه ✨')
  }

  return (
    <Card>
      <h1>آرزو کن ✦</h1>
      <p className="sub">{lit ? 'توی دلت بگو؛ کسی نمی‌شنوه.' : 'ثبت شد. دیگه برگشتی نداره 😌'}</p>
      <div className="cake" onClick={blow}>
        <div className="digits">
          {['۲', '۲'].map((d, i) => (
            <span key={i}>{d}{lit && <i className="flame" />}</span>
          ))}
        </div>
        <div className="tier t2"><b>HALA MADRID</b></div>
        <div className="tier t1" />
        <div className="plate" />
        {!lit && Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            className="spark"
            initial={{ opacity: 1, y: 0, x: 0 }}
            animate={{ opacity: 0, y: -90 - (i % 3) * 30, x: (i - 5) * 14 }}
            transition={{ duration: 2 }}
          >✦</motion.span>
        ))}
      </div>
      {lit
        ? <button className="btn" onClick={blow}>فوت کن 💨</button>
        : <button className="btn" onClick={next}>یه چیز دیگه هم هست ✉️</button>}
    </Card>
  )
}

/* ============ پرده ۵: نامه و هدیه ============ */
export function Letter({ restart, say }: SceneProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'letter'>('closed')
  const [idx, setIdx] = useState(0)
  const [skip, setSkip] = useState(false)
  const paras = CONFIG.letter
  const done = skip || idx >= paras.length

  useEffect(() => { say('یه نامه برات دارم. آخرین چیز امشب. باز کن 🤍') }, [])
  useEffect(() => { if (done && stage === 'letter') say(`تولدت مبارک ${CONFIG.name}! 🤍🦎`) }, [done, stage])

  const open = () => {
    if (stage !== 'closed') return
    setStage('opening')
    window.setTimeout(() => setStage('letter'), 900)
  }

  return (
    <Card>
      {stage !== 'letter' ? (
        <>
          <h1>یه نامه برای تو</h1>
          <div className={`env ${stage === 'opening' ? 'open' : ''}`} onClick={open}>
            <div className="env-body" />
            <div className="env-flap" />
            <div className="seal">🦎</div>
          </div>
          <p className="sub">{stage === 'closed' ? 'روش بزن' : '...'}</p>
        </>
      ) : (
        <>
          <Confetti />
          <div className="paper">
            {paras.slice(0, skip ? paras.length : idx + 1).map((p, i) => (
              <p key={i}>
                {skip || i < idx ? p : <Typewriter text={p} speed={24} onDone={() => setIdx(v => v + 1)} />}
              </p>
            ))}
          </div>
          {!done && <button className="btn ghost" onClick={() => setSkip(true)}>نمایش کامل ⏩</button>}
          {done && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="coupon-title">🎟 هدیه‌های ۲۲ سالگی</h2>
              {CONFIG.coupons.map((c, i) => (
                <div key={i} className="ticket">
                  <span className="ticket-icon">{c.icon}</span>
                  <div><b>{c.title}</b><small>{c.desc}</small></div>
                </div>
              ))}
              <button className="btn ghost" onClick={restart}>دوباره از اول ↺</button>
            </motion.div>
          )}
        </>
      )}
    </Card>
  )
}