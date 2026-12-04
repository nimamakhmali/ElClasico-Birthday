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
