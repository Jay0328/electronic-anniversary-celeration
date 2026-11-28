import * as THREE from 'three'

/** 整套視覺的色票（跟 style.css 的 CSS 變數一致） */
export const PALETTE = {
  chocolate: '#3a1d12', // 深巧克力皮革（她那顆 Brooklyn 的顏色）
  brooklyn: '#4b2417',
  saddle: '#9b5c33',
  chalk: '#f2ebe0',
  cream: '#e4d6c1',
  khaki: '#bc9f74', // 經典老花帆布底色
  khakiDark: '#5b3a24', // 老花 C 字
  brass: '#c9a35a',
  brassLight: '#ead193',
  black: '#1e1a17',
  blush: '#e4b3a8',
  heritageRed: '#9e2b25',
}

export const SERIF_EN = '"Bodoni Moda", "Didot", "Times New Roman", serif'
export const SERIF_TC = '"Noto Serif TC", "Songti TC", serif'

export interface SignatureColors {
  /** 底色；null = 透明（給 CSS 疊在漸層上） */
  bg: string | null
  /** C 字的顏色（C 本身沒有底色，中間就是帆布） */
  mark: string
}

/** 經典卡其老花：卡其底 + 深一階的 C */
export const SIGNATURE_KHAKI: SignatureColors = { bg: '#b7a07a', mark: '#86704f' }

/**
 * 畫一對面對面的老花 C Ↄ（比例照 Coach 官網帆布特寫量的）：
 *  - 外形：兩個外橢圓（稍微重疊，上下在接縫處形成淺淺的凹口）
 *  - 字腔：每個 C 挖掉一個偏向開口、略偏上的大橢圓（背面最粗、上緣細、下緣較粗）
 *  - 兩個字腔在中間剛好相通，筆畫在接縫上下自然收成 V 形尖角
 * C 本身沒有底色，中間就是帆布色。
 */
function drawPair(g: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number, colors: SignatureColors) {
  const dx = rx * 0.9
  const outer = new Path2D()
  outer.ellipse(cx - dx, cy, rx, ry, 0, 0, Math.PI * 2)
  outer.moveTo(cx + dx + rx, cy)
  outer.ellipse(cx + dx, cy, rx, ry, 0, 0, Math.PI * 2)

  // 每個字腔各自一條 path（分開 fill，才不會因為繞行方向互相抵消）
  const counters = [-1, 1].map((side) => {
    const p = new Path2D()
    p.ellipse(cx + side * dx - side * rx * 0.26, cy - ry * 0.05, rx * 0.665, ry * 0.7, 0, 0, Math.PI * 2)
    return p
  })

  g.save()
  g.fillStyle = colors.mark
  g.fill(outer, 'nonzero')
  g.clip(outer, 'nonzero')
  g.globalCompositeOperation = 'destination-out'
  g.fillStyle = '#000' // 要用不透明色才會整塊挖掉
  for (const c of counters) g.fill(c)
  g.globalCompositeOperation = 'source-over'
  if (colors.bg) {
    g.fillStyle = colors.bg
    for (const c of counters) g.fill(c)
  }
  g.restore()
}

/**
 * 老花 C 字圖樣。一格 tile 是 2×2 棋盤格：
 *  - A 格：一對扁寬、面對面的 C Ↄ
 *  - B 格：一對瘦高、面對面的 C Ↄ
 * 同一欄 A、B 上下交錯，隔壁欄錯開一列，扁的跟瘦的左右貼在一起，排得很密。
 */
export function drawSignatureTile(g: CanvasRenderingContext2D, w: number, h: number, colors: SignatureColors) {
  g.clearRect(0, 0, w, h)
  if (colors.bg) {
    g.fillStyle = colors.bg
    g.fillRect(0, 0, w, h)
  }
  const cw = w / 2
  const ch = h / 2
  // 畫在 3×3 個 tile 的位置上，跨邊界的部分才能無縫接起來
  for (let ty = -1; ty <= 1; ty++) {
    for (let tx = -1; tx <= 1; tx++) {
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          const cx = tx * w + i * cw + cw / 2
          const cy = ty * h + j * ch + ch / 2
          // 扁的一對 / 瘦高的一對；兩個 C 的外圈要重疊夠多，尖角才會碰在一起
          if ((i + j) % 2 === 0) drawPair(g, cx, cy, ch * 0.5, ch * 0.36, colors)
          else drawPair(g, cx, cy, ch * 0.37, ch * 0.5, colors)
        }
      }
    }
  }
}

/** tile 寬:高（照實際帆布量的） */
export const SIGNATURE_ASPECT = 1.71

/** 給 CSS 用的老花圖（data URL） */
export function signatureDataUrl(height: number, colors: SignatureColors) {
  const c = document.createElement('canvas')
  c.width = Math.round(height * SIGNATURE_ASPECT)
  c.height = height
  drawSignatureTile(c.getContext('2d')!, c.width, c.height, colors)
  return c.toDataURL('image/png')
}

/**
 * 老花帆布貼圖。cellSize = 一格（一對 C）的寬度，faceW/faceH = 貼圖要鋪的面的尺寸（UV 0..1 的面），
 * 會自動換算 repeat，保持圖樣不變形。
 */
export function makeSignatureTexture(repeatX: number, repeatY: number, colors: SignatureColors = SIGNATURE_KHAKI) {
  const c = document.createElement('canvas')
  c.width = 820
  c.height = 480
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.anisotropy = 8
  // 帆布的細紋（固定一組，重畫時不會變）
  const grain = new Float32Array(c.width * c.height).map(() => (Math.random() - 0.5) * 12)
  // C 是用字型畫的：字型載入後再重畫一次
  whenFontsReady(() => {
    drawSignatureTile(g, c.width, c.height, colors)
    const img = g.getImageData(0, 0, c.width, c.height)
    for (let i = 0; i < grain.length; i++) {
      img.data[i * 4] += grain[i]
      img.data[i * 4 + 1] += grain[i]
      img.data[i * 4 + 2] += grain[i]
    }
    g.putImageData(img, 0, 0)
    tex.needsUpdate = true
  })
  return tex
}

/** 仿品牌字標：把字橫向拉寬（Didone 字型拉寬後很接近經典字標） */
export function fillWide(g: CanvasRenderingContext2D, text: string, x: number, y: number, stretch = 1.45, maxWidth = Infinity) {
  const w = g.measureText(text).width
  const s = Math.min(stretch, maxWidth / w)
  g.save()
  g.translate(x, y)
  g.scale(s, 1)
  g.fillText(text, 0, 0)
  g.restore()
}

/** 皮革顆粒紋（當 bumpMap 用） */
export function makeGrainTexture() {
  const size = 256
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  const img = g.createImageData(size, size)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 70
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v
    img.data[i + 3] = 255
  }
  g.putImageData(img, 0, 0)
  // 稍微模糊，看起來比較像皮革而不是雜訊
  g.filter = 'blur(1.2px)'
  g.drawImage(c, 0, 0)
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 3)
  return tex
}

export function leather(color: string, grain: THREE.Texture, roughness = 0.5) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, bumpMap: grain, bumpScale: 1.4 })
}

export function brass() {
  return new THREE.MeshStandardMaterial({ color: PALETTE.brass, roughness: 0.28, metalness: 0.9 })
}

export function canvasMaterial(repeatX: number, repeatY: number, colors?: SignatureColors) {
  return new THREE.MeshStandardMaterial({ map: makeSignatureTexture(repeatX, repeatY, colors), roughness: 0.75 })
}

/** 字型載入完才畫招牌，避免 canvas 用到備用字型 */
/**
 * 字型載入好之後再畫一次。
 * Noto Serif TC 是依字元切片下載的，text 要給「會畫到的所有中文字」，不然沒載到的字會變成系統的細明體
 */
export function whenFontsReady(fn: () => void, text = '') {
  fn()
  if ('fonts' in document) {
    const tc = '生日快樂' + text
    void Promise.all([
      document.fonts.load(`700 100px ${SERIF_EN}`),
      document.fonts.load(`800 100px ${SERIF_EN}`, 'C'),
      document.fonts.load(`500 40px ${SERIF_TC}`, tc),
      document.fonts.load(`600 40px ${SERIF_TC}`, tc),
      document.fonts.load(`700 40px ${SERIF_TC}`, tc),
    ])
      .catch(() => {})
      .then(() => fn())
  }
}
