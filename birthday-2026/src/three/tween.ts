export type Ease = (t: number) => number

export const ease = {
  linear: (t: number) => t,
  in: (t: number) => t * t,
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  inOut: (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  outBack: (t: number) => {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
  },
}

interface Item {
  elapsed: number
  duration: number
  onUpdate: (k: number) => void
  ease: Ease
  resolve: () => void
}

/** 跟著 render loop 跑的極簡補間動畫，duration 單位是秒 */
export class Tweener {
  private items: Item[] = []

  tween(duration: number, onUpdate: (k: number) => void, e: Ease = ease.inOut): Promise<void> {
    return new Promise((resolve) => {
      this.items.push({ elapsed: 0, duration: Math.max(duration, 0.0001), onUpdate, ease: e, resolve })
    })
  }

  wait(duration: number): Promise<void> {
    return this.tween(duration, () => {})
  }

  update(dt: number) {
    const done: Item[] = []
    for (const item of this.items) {
      item.elapsed += dt
      const k = Math.min(1, item.elapsed / item.duration)
      item.onUpdate(item.ease(k))
      if (k >= 1) done.push(item)
    }
    if (done.length) {
      this.items = this.items.filter((i) => !done.includes(i))
      done.forEach((i) => i.resolve())
    }
  }
}

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
