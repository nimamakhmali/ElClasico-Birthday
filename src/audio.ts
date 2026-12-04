import { CONFIG } from './config'

let ctx: AudioContext | null = null
let enabled = true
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
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g)
  g.connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

export const sfx = {
  pop: () => tone(520, 0.12, { type: 'triangle', slide: 1.6 }),
  tick: () => tone(1000, 0.04, { type: 'square', gain: 0.025 }),
  dodge: () => tone(700, 0.09, { type: 'sine', gain: 0.09, slide: 1.9 }),
  nope: () => tone(300, 0.16, { type: 'sawtooth', gain: 0.045, slide: 0.6 }),
  yes: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, { type: 'triangle', delay: i * 0.07 })),
}

export const audio = {
  setEnabled(v: boolean) {
    enabled = v
    if (!bgm) return
    if (v) bgm.play().catch(() => {})
    else bgm.pause()
  },
  // باید داخل یک کلیک صدا زده شود
  startMusic() {
    if (started) return
    started = true
    const a = new Audio(CONFIG.music)
    a.loop = true
    a.volume = 0.45
    a.onerror = () => { bgm = null } // فایل نبود؟ مشکلی نیست
    bgm = a
    if (enabled) a.play().catch(() => {})
  },
}