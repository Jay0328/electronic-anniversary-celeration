// 用 Web Audio 即時合成的音效，不需要任何音檔
// iOS 規定：一定要在使用者點擊之後呼叫 unlockAudio() 才會有聲音；手機開靜音也會沒聲音

let ctx: AudioContext | null = null

export function unlockAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      ctx = new AC()
    }
    if (ctx.state === 'suspended') void ctx.resume()
  } catch {
    ctx = null
  }
}

interface ToneOptions {
  type?: OscillatorType
  vol?: number
  delay?: number
  slideTo?: number
}

/** 白噪音經過帶通濾波：紙張摩擦、翻開的聲音 */
function noise(dur: number, { freq = 2500, q = 0.8, vol = 0.12, delay = 0 } = {}) {
  if (!ctx) return
  const t0 = ctx.currentTime + delay
  const len = Math.ceil(ctx.sampleRate * dur)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buf
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = q
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.3)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  src.connect(filter).connect(gain).connect(ctx.destination)
  src.start(t0)
  src.stop(t0 + dur + 0.02)
}

function tone(freq: number, dur: number, { type = 'square', vol = 0.06, delay = 0, slideTo }: ToneOptions = {}) {
  if (!ctx) return
  const t0 = ctx.currentTime + delay
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  gain.gain.setValueAtTime(0.0001, t0)
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

export const sfx = {
  coin() {
    tone(988, 0.08)
    tone(1319, 0.35, { delay: 0.08 })
  },
  click() {
    tone(660, 0.04, { type: 'triangle', vol: 0.04 })
  },
  drop() {
    tone(520, 0.6, { type: 'sine', slideTo: 220, vol: 0.06 })
  },
  clamp() {
    tone(160, 0.09, { type: 'square', vol: 0.07 })
    tone(120, 0.09, { type: 'square', vol: 0.05, delay: 0.06 })
  },
  slip() {
    tone(420, 0.4, { type: 'sawtooth', slideTo: 110, vol: 0.04 })
  },
  fail() {
    ;[392, 370, 349, 311].forEach((f, i) => tone(f, i === 3 ? 0.55 : 0.22, { type: 'triangle', delay: i * 0.22, vol: 0.07 }))
  },
  win() {
    ;[523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, { delay: i * 0.1, vol: 0.05 }))
    tone(1047, 0.7, { type: 'triangle', delay: 0.42, vol: 0.08 })
    tone(1568, 0.7, { type: 'sine', delay: 0.42, vol: 0.04 })
  },
  jolt() {
    tone(220, 0.06, { type: 'square', vol: 0.05 })
    tone(150, 0.08, { type: 'triangle', vol: 0.06, delay: 0.03 })
  },
  thud() {
    tone(110, 0.15, { type: 'sine', slideTo: 60, vol: 0.12 })
  },
  untie() {
    tone(700, 0.3, { type: 'sine', slideTo: 1400, vol: 0.05 })
  },
  pull() {
    tone(260, 0.7, { type: 'sine', slideTo: 900, vol: 0.05 })
    tone(520, 0.5, { type: 'triangle', slideTo: 1500, vol: 0.02, delay: 0.15 })
  },
  paper() {
    noise(0.28, { freq: 3200, q: 0.7, vol: 0.1 })
    noise(0.18, { freq: 1800, q: 1.2, vol: 0.06, delay: 0.12 })
  },
  sparkle() {
    ;[1568, 2093, 2637, 3136].forEach((f, i) => tone(f, 0.25, { type: 'sine', delay: i * 0.07, vol: 0.035 }))
  },
}
