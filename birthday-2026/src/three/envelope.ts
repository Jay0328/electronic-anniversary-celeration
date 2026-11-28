import * as THREE from 'three'
import { content } from '@/content'
import { PALETTE, SERIF_EN, SERIF_TC, SIGNATURE_ASPECT, drawSignatureTile, fillWide, makeSignatureTexture, whenFontsReady } from './materials'

/**
 * 插在包包內袋裡的信：信封背面朝外（看得到封口和 31 皮革封章），裡面是一張三折的信紙。
 * 信封 group 的原點在信封中心，+z = 信封背面（有封口那面）。
 */
export const ENVELOPE = { w: 0.56, h: 0.37 }
/** 信紙：折起來的一格高度 = 全長的 1/3 */
export const LETTER = { w: 0.5, panel: 0.31 }
/** 信紙放在信封裡的位置 */
export const LETTER_IN_ENVELOPE = new THREE.Vector3(0, -0.012, 0.006)

export class Envelope {
  readonly envelope = new THREE.Group()
  readonly flapHinge = new THREE.Group()
  readonly letter = new THREE.Group()
  readonly letterTop = new THREE.Group()
  readonly letterBottom = new THREE.Group()

  constructor() {
    this.buildEnvelope()
    this.buildLetter()
    this.envelope.add(this.letter)
    this.letter.position.copy(LETTER_IN_ENVELOPE)
    this.setFlap(0)
    this.setFold(1, 1)
  }

  /**
   * 封口：0 = 闔上, 1 = 完全打開。
   * 打開時翻超過 180°，讓翻開的封口躺在信紙「後面」，抽信時才不會蓋住信紙。
   */
  setFlap(k: number) {
    this.flapHinge.rotation.x = -k * (Math.PI + 0.08)
    this.flapHinge.position.z = THREE.MathUtils.lerp(0.02, -0.005, Math.min(1, k * 1.6))
  }

  /** 信紙三折：top / bottom 各自 1 = 折起來, 0 = 攤平 */
  setFold(top: number, bottom: number) {
    // 下面那格先折、貼著中間；上面那格蓋在最外面（角度差一點點，才不會互相穿透）
    this.letterTop.rotation.x = top * (Math.PI - 0.02)
    this.letterBottom.rotation.x = -bottom * (Math.PI - 0.006)
  }

  private buildEnvelope() {
    const { w, h } = ENVELOPE
    const paper = new THREE.MeshStandardMaterial({ map: makeEnvelopeBackTexture(), roughness: 0.85 })
    const plain = new THREE.MeshStandardMaterial({ color: '#f6efe3', roughness: 0.85 })
    const liner = new THREE.MeshStandardMaterial({ map: makeSignatureTexture(3.6, 4), roughness: 0.8 })

    // 背面（有左右下三片摺邊），上緣比信封矮一點，打開封口才看得到內襯
    const backH = h * 0.86
    const back = new THREE.Mesh(new THREE.PlaneGeometry(w, backH), paper)
    back.position.set(0, -h / 2 + backH / 2, 0.018) // 信封有點厚度，裡面放得下折好的信紙
    // 正面（朝後）+ 老花內襯（朝前，從開口看得到）
    const front = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plain)
    front.rotation.y = Math.PI
    front.position.z = -0.004
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.98, h * 0.98), liner)
    inner.position.z = -0.003
    this.envelope.add(back, front, inner)

    // 封口：三角形，外面是紙、裡面是老花內襯
    const tri = new THREE.Shape()
    tri.moveTo(-w / 2, 0)
    tri.lineTo(w / 2, 0)
    tri.lineTo(0.06, -h * 0.56)
    tri.quadraticCurveTo(0, -h * 0.6, -0.06, -h * 0.56)
    tri.closePath()
    const triGeo = new THREE.ShapeGeometry(tri)
    // ShapeGeometry 的 UV 是座標本身，換成 0..1 讓貼圖正常
    const uv = triGeo.getAttribute('uv') as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 1)
    const flapOut = new THREE.Mesh(triGeo, new THREE.MeshStandardMaterial({ color: '#f8f2e8', roughness: 0.85 }))
    const flapIn = new THREE.Mesh(triGeo, new THREE.MeshStandardMaterial({ map: liner.map, roughness: 0.8, side: THREE.BackSide }))
    flapOut.position.z = 0.0006
    flapIn.position.z = -0.0006
    this.flapHinge.position.set(0, h / 2, 0.02)
    this.flapHinge.add(flapOut, flapIn)
    // 封蠟：巧克力皮革圓章 + 燙金 31
    const seal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.01, 40),
      [
        new THREE.MeshStandardMaterial({ color: PALETTE.brooklyn, roughness: 0.5 }),
        new THREE.MeshStandardMaterial({ map: makeSealTexture(), roughness: 0.45 }),
        new THREE.MeshStandardMaterial({ color: PALETTE.brooklyn }),
      ],
    )
    seal.rotation.x = Math.PI / 2
    seal.position.set(0, -h * 0.5, 0.008)
    this.flapHinge.add(seal)
    this.envelope.add(this.flapHinge)
    this.envelope.traverse((o) => (o.castShadow = true))
  }

  private buildLetter() {
    const { w, panel } = LETTER
    const tex = makeLetterTexture()
    const back = new THREE.MeshStandardMaterial({ color: '#f9f4ea', roughness: 0.9, side: THREE.BackSide })
    const front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })
    /** 一格信紙：正面用貼圖的第 slot 段（0 = 最上面），背面是素面 */
    const makePanel = (slot: number) => {
      const geo = new THREE.PlaneGeometry(w, panel)
      const uv = geo.getAttribute('uv') as THREE.BufferAttribute
      for (let i = 0; i < uv.count; i++) uv.setY(i, (2 - slot + uv.getY(i)) / 3)
      const g = new THREE.Group()
      g.add(new THREE.Mesh(geo, front), new THREE.Mesh(geo, back))
      return g
    }
    const middle = makePanel(1)
    const top = makePanel(0)
    top.position.y = panel / 2
    this.letterTop.position.set(0, panel / 2, 0.005)
    this.letterTop.add(top)
    const bottom = makePanel(2)
    bottom.position.y = -panel / 2
    this.letterBottom.position.set(0, -panel / 2, 0.001)
    this.letterBottom.add(bottom)
    this.letter.add(middle, this.letterTop, this.letterBottom)
  }
}

// ---------------- 貼圖 ----------------

/** 信封背面：左右下三片摺邊的接縫 */
function makeEnvelopeBackTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 290
  const g = c.getContext('2d')!
  g.fillStyle = '#f8f2e8'
  g.fillRect(0, 0, 512, 290)
  // 下片稍微深一點（疊在左右兩片上）
  g.fillStyle = '#efe6d6'
  g.beginPath()
  g.moveTo(0, 290)
  g.lineTo(256, 120)
  g.lineTo(512, 290)
  g.fill()
  g.strokeStyle = 'rgba(120, 90, 60, 0.28)'
  g.lineWidth = 2
  g.beginPath()
  g.moveTo(0, 0)
  g.lineTo(256, 150)
  g.lineTo(512, 0)
  g.moveTo(0, 290)
  g.lineTo(256, 120)
  g.lineTo(512, 290)
  g.stroke()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeSealTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  whenFontsReady(() => {
    g.fillStyle = PALETTE.brooklyn
    g.fillRect(0, 0, 128, 128)
    g.strokeStyle = 'rgba(234, 209, 147, 0.6)'
    g.lineWidth = 2
    g.setLineDash([5, 4])
    g.beginPath()
    g.arc(64, 64, 52, 0, Math.PI * 2)
    g.stroke()
    g.fillStyle = PALETTE.brassLight
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `700 52px ${SERIF_EN}`
    // 圓柱頂面的貼圖方向是轉了 90° 的，先轉回來
    g.save()
    g.translate(64, 64)
    g.rotate(-Math.PI / 2)
    fillWide(g, '31', 0, 4, 1.35, 80)
    g.restore()
    tex.needsUpdate = true
  })
  return tex
}

/** 信紙正面：吊牌 31、EST. 1995、抬頭、內文、署名（文字在 content.card） */
function makeLetterTexture() {
  // 版面用 1024 寬的座標排，實際畫成 1.5 倍解析度（手機上字比較銳利）
  const W = 1024
  const H = Math.round((W * LETTER.panel * 3) / LETTER.w)
  const S = 1.5
  const c = document.createElement('canvas')
  c.width = Math.round(W * S)
  c.height = Math.round(H * S)
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const { to, body, from } = content.card
  whenFontsReady(() => {
    g.setTransform(S, 0, 0, S, 0, 0)
    drawLetter(g, W, H)
    tex.needsUpdate = true
  }, to + body.join('') + from)
  return tex
}

function drawLetter(g: CanvasRenderingContext2D, W: number, H: number) {
  const grad = g.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#ebe0cc')
  grad.addColorStop(1, '#dfd1b8')
  g.fillStyle = grad
  g.fillRect(0, 0, W, H)
  // 淡淡的 Coach 老花底紋（跟包包內袋、信封內襯同一套）
  const tile = document.createElement('canvas')
  tile.height = 104
  tile.width = Math.round(104 * SIGNATURE_ASPECT)
  drawSignatureTile(tile.getContext('2d')!, tile.width, tile.height, { bg: null, mark: 'rgba(92, 58, 30, 0.2)' })
  g.fillStyle = g.createPattern(tile, 'repeat')!
  g.fillRect(0, 0, W, H)
  // 黃銅細框 + 虛線車縫框
  g.strokeStyle = PALETTE.brass
  g.lineWidth = 3
  g.strokeRect(30, 30, W - 60, H - 60)
  g.setLineDash([12, 9])
  g.strokeStyle = 'rgba(58, 29, 18, 0.25)'
  g.lineWidth = 2
  g.strokeRect(46, 46, W - 92, H - 92)
  g.setLineDash([])

  // 先排好內文（一個字一個字量寬度換行），算出整塊的高度，讓版面上下置中
  // 字級從大的開始試，放不下才縮小（最小 30px）
  const left = 92
  const maxW = W - left * 2
  const headH = 420 // 吊牌 + EST + 抬頭 + 分隔線
  const fromH = 110
  let size = 54
  let lineH = 0
  let paraGap = 0
  let paras: string[][] = []
  let bodyH = 0
  for (; size >= 30; size -= 2) {
    lineH = size * 1.7
    paraGap = size * 0.6
    g.font = `600 ${size}px ${SERIF_TC}`
    paras = content.card.body.map((p) => wrap(g, p, maxW))
    bodyH = paras.reduce((h, lines) => h + lines.length * lineH + paraGap, 0)
    if (headH + bodyH + fromH <= H - 180) break
  }
  const top = Math.max(90, (H - (headH + bodyH + fromH)) / 2)

  // 小皮革吊牌 + 31
  const cx = W / 2
  g.fillStyle = PALETTE.brooklyn
  roundRect(g, cx - 44, top, 88, 120, 18)
  g.fill()
  g.fillStyle = PALETTE.chalk
  g.beginPath()
  g.arc(cx, top + 22, 8, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = PALETTE.brassLight
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `700 40px ${SERIF_EN}`
  fillWide(g, '31', cx, top + 78, 1.4, 70)
  g.fillStyle = '#7a5d24'
  g.font = `600 22px ${SERIF_EN}`
  g.letterSpacing = '10px'
  g.fillText('EST. 1995', cx + 5, top + 160)
  g.letterSpacing = '0px'

  // 抬頭
  g.fillStyle = PALETTE.chocolate
  g.font = `700 52px ${SERIF_TC}`
  g.fillText(content.card.to, cx, top + 255)
  g.fillStyle = PALETTE.brass
  g.fillRect(cx - 50, top + 310, 100, 2)

  // 內文
  g.textAlign = 'left'
  g.textBaseline = 'alphabetic'
  g.fillStyle = '#1e110a'
  g.font = `600 ${size}px ${SERIF_TC}`
  let y = top + headH
  for (const lines of paras) {
    for (const line of lines) {
      g.fillText(line, left, y)
      y += lineH
    }
    y += paraGap
  }
  g.textAlign = 'right'
  g.fillStyle = '#3a1f12'
  g.font = `700 ${Math.round(size * 1.05)}px ${SERIF_TC}`
  const fy = Math.min(y + 50, H - 110)
  g.fillText(content.card.from, W - left, fy)
  const fw = g.measureText(content.card.from).width
  g.fillStyle = PALETTE.brass
  g.fillText('— ', W - left - fw, fy)
}

/**
 * 換行：文字裡的 \n 是強制換行；一行放不下時
 *  1. 優先在逗號 / 空白後面斷（選最接近中間、兩邊都放得下的位置）
 *  2. 不然就平均分成幾行，不會只剩一兩個字孤零零掉到下一行
 */
function wrap(g: CanvasRenderingContext2D, text: string, maxW: number) {
  const lines: string[] = []
  const width = (str: string) => g.measureText(str).width
  const split = (hard: string) => {
    const chars = Array.from(hard)
    const total = width(hard)
    if (total <= maxW) {
      lines.push(hard)
      return
    }
    let best = -1
    let bestScore = Infinity
    for (let i = 1; i < chars.length; i++) {
      if (!/[，,、 ]/.test(chars[i - 1])) continue
      const a = chars.slice(0, i).join('').trimEnd()
      const b = chars.slice(i).join('').trimStart()
      if (width(a) > maxW) break
      const score = Math.abs(width(a) - total / 2)
      if (width(b) <= maxW && score < bestScore) {
        best = i
        bestScore = score
      }
    }
    if (best > 0) {
      lines.push(chars.slice(0, best).join('').trimEnd(), chars.slice(best).join('').trimStart())
      return
    }
    const target = total / Math.ceil(total / maxW)
    let line = ''
    for (const ch of chars) {
      if (line && (width(line + ch) > maxW || width(line) >= target - 1)) {
        lines.push(line)
        line = ch
      } else line += ch
    }
    lines.push(line)
  }
  text.split('\n').forEach(split)
  return lines
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath()
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}
