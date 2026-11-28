import * as THREE from 'three'
import { brass, makeGrainTexture } from './materials'
import { ENVELOPE } from './envelope'

/**
 * 把去背的商品照「充氣」成一顆軟軟的 3D 包包：
 *  - 正面就是商品照本身（所以正面看跟照片一模一樣）
 *  - 厚度照輪廓到邊緣的距離長出來：越靠近邊緣越薄 → 軟皮革、圓圓的邊；肩帶細，自然就是扁扁的一條
 *  - 包口（V 字凹下去那段）前後片不黏在一起，中間張開成杏仁形的開口
 *  - 內裡是同色的巧克力皮革（官網內裝照就是皮革內裡），後片內側有一個壓釦內袋，信就插在裡面
 * group 原點在照片中心，+z = 正面，+y = 上。
 */
export interface BagModel {
  group: THREE.Group
  /** 信封插在內袋裡的位置（信封背面朝 +z） */
  slot: THREE.Group
  /** 包口中心（張得最開的地方） */
  mouth: THREE.Vector3
  /** 某個位置包包的半厚（前片在 +z、後片在 -z） */
  zAt: (x: number, y: number) => number
}

const GRID = 120

export function buildBagModel(src: HTMLCanvasElement, photo: THREE.Texture, w: number, h: number): BagModel {
  const nx = GRID
  const ny = Math.round((GRID * h) / w)
  const cell = w / nx

  // ---- 1) 取樣輪廓（每個格點的 alpha），j = 0 是最下面 ----
  const c = document.createElement('canvas')
  c.width = nx + 1
  c.height = ny + 1
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.drawImage(src, 0, 0, nx + 1, ny + 1)
  const px = g.getImageData(0, 0, nx + 1, ny + 1).data
  const idx = (i: number, j: number) => j * (nx + 1) + i
  const inside = new Uint8Array((nx + 1) * (ny + 1))
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) inside[idx(i, j)] = px[((ny - j) * (nx + 1) + i) * 4 + 3] > 110 ? 1 : 0

  // ---- 2) 到輪廓邊緣的距離（chamfer distance，單位 = 格） ----
  const dist = new Float32Array(inside.length).map((_, k) => (inside[k] ? 1e6 : 0))
  const relax = (i: number, j: number, di: number, dj: number, cost: number) => {
    const a = i + di
    const b = j + dj
    if (a < 0 || b < 0 || a > nx || b > ny) {
      dist[idx(i, j)] = Math.min(dist[idx(i, j)], cost)
      return
    }
    dist[idx(i, j)] = Math.min(dist[idx(i, j)], dist[idx(a, b)] + cost)
  }
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      if (!inside[idx(i, j)]) continue
      relax(i, j, -1, 0, 1)
      relax(i, j, 0, -1, 1)
      relax(i, j, -1, -1, 1.414)
      relax(i, j, 1, -1, 1.414)
    }
  for (let j = ny; j >= 0; j--)
    for (let i = nx; i >= 0; i--) {
      if (!inside[idx(i, j)]) continue
      relax(i, j, 1, 0, 1)
      relax(i, j, 0, 1, 1)
      relax(i, j, 1, 1, 1.414)
      relax(i, j, -1, 1, 1.414)
    }

  // ---- 3) 找包口：從包身往上掃，碰到「肩帶下面的空洞」的那些欄就是包口 ----
  const rim = new Int32Array(nx + 1).fill(-1)
  const start = Math.round(ny * 0.2)
  for (let i = 0; i <= nx; i++) {
    if (!inside[idx(i, start)]) continue
    let j = start
    while (j <= ny && inside[idx(i, j)]) j++
    if (j < ny * 0.75) rim[i] = j - 1
  }
  let i0 = -1
  let i1 = -1
  for (let i = 0, runStart = -1; i <= nx + 1; i++) {
    const ok = i <= nx && rim[i] >= 0
    if (ok && runStart < 0) runStart = i
    if (!ok && runStart >= 0) {
      if (i - 1 - runStart > i1 - i0) [i0, i1] = [runStart, i - 1]
      runStart = -1
    }
  }

  // ---- 4) 厚度：中間鼓、邊緣薄（實際尺寸 28 × 28 × 8 cm → 厚度約寬度的 0.29） ----
  const T = w * 0.125 // 半厚
  const R = T * 2
  const open = (i: number) => {
    if (i < i0 || i > i1 || i1 <= i0) return 0
    const s = (i - i0) / (i1 - i0)
    return T * 0.95 * Math.pow(Math.sin(Math.PI * s), 0.55)
  }
  const z = new Float32Array(inside.length)
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const d = dist[idx(i, j)] * cell
      const u = Math.min(d / R, 1)
      let v = Math.min(T * Math.sqrt(1 - (1 - u) * (1 - u)), d * 0.5)
      const o = open(i)
      if (o > 0 && j <= rim[i] + 1) {
        // 包口附近前後片張開：越靠近包口越開，往下慢慢併回原本的厚度
        const dy = Math.max(0, rim[i] - j) * cell
        const t = Math.min(1, dy / (R * 1.6))
        v = Math.max(v, o * (1 - t * t * (3 - 2 * t)))
      }
      z[idx(i, j)] = v
    }
  // 輪廓外面一點點的格點沿用旁邊的厚度：邊緣那一格才不會從厚度突然掉到 0，
  // 被 alpha 裁切後變成一根根尖刺（包口特別明顯）
  for (let pass = 0; pass < 3; pass++) {
    const next = z.slice()
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const k = idx(i, j)
        if (inside[k] || z[k] > 0) continue
        let m = 0
        for (let dj = -1; dj <= 1; dj++)
          for (let di = -1; di <= 1; di++) {
            const a = i + di
            const b = j + dj
            if (a >= 0 && b >= 0 && a <= nx && b <= ny) m = Math.max(m, z[idx(a, b)])
          }
        next[k] = m
      }
    z.set(next)
  }
  const zAt = (x: number, y: number) => {
    const fi = THREE.MathUtils.clamp(x / cell + nx / 2, 0, nx)
    const fj = THREE.MathUtils.clamp(y / cell + ny / 2, 0, ny)
    const a = Math.floor(fi)
    const b = Math.floor(fj)
    const a1 = Math.min(a + 1, nx)
    const b1 = Math.min(b + 1, ny)
    const tx = fi - a
    const ty = fj - b
    return (
      z[idx(a, b)] * (1 - tx) * (1 - ty) + z[idx(a1, b)] * tx * (1 - ty) + z[idx(a, b1)] * (1 - tx) * ty + z[idx(a1, b1)] * tx * ty
    )
  }

  // ---- 5) 前片、後片兩張曲面（同一組格點，後片 z 取負、三角形反過來） ----
  const makeSurface = (sign: 1 | -1) => {
    const pos = new Float32Array(inside.length * 3)
    const uv = new Float32Array(inside.length * 2)
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const k = idx(i, j)
        pos.set([(i - nx / 2) * cell, (j - ny / 2) * cell, sign * z[k]], k * 3)
        uv.set([i / nx, j / ny], k * 2)
      }
    const index: number[] = []
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = idx(i, j)
        const b = idx(i + 1, j)
        const cc = idx(i + 1, j + 1)
        const d = idx(i, j + 1)
        if (!(inside[a] || inside[b] || inside[cc] || inside[d])) continue
        if (sign > 0) index.push(a, b, cc, a, cc, d)
        else index.push(a, cc, b, a, d, cc)
      }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geo.setIndex(index)
    geo.computeVertexNormals()
    return geo
  }
  const frontGeo = makeSurface(1)
  const backGeo = makeSurface(-1)

  // 去背的 alpha 拿來當所有材質的裁切（alphaMap 讀的是綠色通道）
  const alphaCanvas = document.createElement('canvas')
  alphaCanvas.width = src.width
  alphaCanvas.height = src.height
  const ag = alphaCanvas.getContext('2d')!
  ag.fillStyle = '#000'
  ag.fillRect(0, 0, src.width, src.height)
  ag.globalCompositeOperation = 'lighter'
  ag.filter = 'brightness(0) invert(1)'
  ag.drawImage(src, 0, 0)
  const alphaTex = new THREE.CanvasTexture(alphaCanvas)

  // 背面：同一張照片模糊掉（沒有 logo、口袋車線這些正面才有的細節），只留皮革的顏色和明暗
  const backCanvas = document.createElement('canvas')
  backCanvas.width = src.width
  backCanvas.height = src.height
  const bg = backCanvas.getContext('2d')!
  bg.filter = `blur(${Math.round(src.width / 60)}px)`
  bg.drawImage(src, 0, 0)
  bg.filter = 'none'
  bg.globalCompositeOperation = 'destination-in'
  bg.drawImage(src, 0, 0)
  const backTex = new THREE.CanvasTexture(backCanvas)
  backTex.colorSpace = THREE.SRGBColorSpace

  const group = new THREE.Group()
  const frontOuter = new THREE.Mesh(frontGeo, new THREE.MeshBasicMaterial({ map: photo, alphaTest: 0.5, toneMapped: false }))
  const backOuter = new THREE.Mesh(backGeo, new THREE.MeshBasicMaterial({ map: backTex, alphaTest: 0.5, toneMapped: false, color: '#d8d0cc' }))
  // 內裡：皮革（背面朝內，所以用 BackSide 畫同一張曲面）
  const lining = new THREE.MeshStandardMaterial({
    color: '#4a2516',
    roughness: 0.75,
    bumpMap: makeGrainTexture(),
    bumpScale: 0.8,
    alphaMap: alphaTex,
    alphaTest: 0.5,
    side: THREE.BackSide,
  })
  const frontInner = new THREE.Mesh(frontGeo, lining)
  const backInner = new THREE.Mesh(backGeo, lining)
  group.add(frontOuter, backOuter, frontInner, backInner)

  // ---- 6) 後片內側的壓釦內袋 + 包口的磁釦 ----
  const mouthI = Math.round((i0 + i1) / 2)
  const mouthX = (mouthI - nx / 2) * cell
  const rimY = (rim[mouthI] - ny / 2) * cell
  const mouth = new THREE.Vector3(mouthX, rimY, 0)

  const pocketW = w * 0.4
  const pocketTop = rimY - h * 0.1
  const pocketH = h * 0.2

  // 信封是平的、後片是彎的：信封要放在「整塊範圍裡後片最靠前的那一點」前面，四個角才不會穿出後片
  const slotY = pocketTop + h * 0.01 // 信封上緣快到包口，倒下來時一眼就看得到
  let wallFront = -Infinity
  for (let sy = -0.5; sy <= 0.5; sy += 0.125)
    for (let sx = -0.5; sx <= 0.5; sx += 0.125) {
      wallFront = Math.max(wallFront, -zAt(mouthX + sx * (ENVELOPE.w + 0.04), slotY + sy * (ENVELOPE.h + 0.04)))
    }
  const slotZ = wallFront + 0.012
  const envFront = slotZ + 0.045 // 信封最凸的地方（封口 + 封章）再留一點空間
  const envHalfW = ENVELOPE.w / 2 + 0.03
  const envBottom = slotY - ENVELOPE.h / 2 - 0.03
  const smooth = (e0: number, e1: number, x: number) => {
    const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)
  }
  /** 內袋：貼著後片（離 0.05），信封那一塊鼓起來把信封包住 */
  const pocketZ = (x: number, y: number) => {
    const onWall = -zAt(x, y) + 0.05
    const k = (1 - smooth(envHalfW - 0.02, envHalfW + 0.06, Math.abs(x - mouthX))) * smooth(envBottom - 0.06, envBottom + 0.02, y)
    return Math.max(onWall, THREE.MathUtils.lerp(onWall, envFront, k))
  }

  const pocketMat = new THREE.MeshStandardMaterial({
    map: makePocketTexture(),
    roughness: 0.7,
    bumpMap: makeGrainTexture(),
    bumpScale: 0.8,
  })
  const pocketGeo = new THREE.PlaneGeometry(pocketW, pocketH, 24, 14)
  const pp = pocketGeo.getAttribute('position') as THREE.BufferAttribute
  for (let k = 0; k < pp.count; k++) {
    const x = pp.getX(k) + mouthX
    const y = pp.getY(k) + pocketTop - pocketH / 2
    pp.setXYZ(k, x, y, pocketZ(x, y))
  }
  pocketGeo.computeVertexNormals()
  const pocket = new THREE.Mesh(pocketGeo, pocketMat)
  group.add(pocket)

  // 內袋上緣中間的壓釦扣片 + 黃銅釦
  const tab = new THREE.Mesh(roundedTabGeometry(w * 0.07, h * 0.055), new THREE.MeshStandardMaterial({ color: '#4a2516', roughness: 0.6 }))
  tab.position.set(mouthX, pocketTop - h * 0.012, pocketZ(mouthX, pocketTop) + 0.008)
  group.add(tab)
  const snap = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.014, w * 0.014, 0.012, 24), brass())
  snap.rotation.x = Math.PI / 2
  snap.position.set(mouthX, pocketTop - h * 0.03, tab.position.z + 0.008)
  group.add(snap)
  // 包口的磁釦（前後片內側各一個）
  for (const side of [1, -1]) {
    const y = rimY - h * 0.035
    const m = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.018, w * 0.018, 0.01, 24), brass())
    m.rotation.x = Math.PI / 2
    m.position.set(mouthX, y, side * (zAt(mouthX, y) - 0.008))
    group.add(m)
  }

  // 信封插在內袋和後片中間，上緣露出內袋一截
  const slot = new THREE.Group()
  slot.position.set(mouthX, slotY, slotZ)
  group.add(slot)

  group.traverse((o) => (o.castShadow = true))
  return { group, slot, mouth, zAt }
}

/** 內袋：皮革 + 四周一圈車縫線 */
function makePocketTexture() {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 256
  const g = c.getContext('2d')!
  g.fillStyle = '#4f2a1a'
  g.fillRect(0, 0, 512, 256)
  // 上緣反摺的一道
  g.fillStyle = 'rgba(0, 0, 0, 0.18)'
  g.fillRect(0, 0, 512, 22)
  g.strokeStyle = 'rgba(234, 209, 147, 0.55)'
  g.lineWidth = 3
  g.setLineDash([12, 8])
  g.strokeRect(14, 32, 484, 210)
  g.beginPath()
  g.moveTo(10, 14)
  g.lineTo(502, 14)
  g.stroke()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/** 下緣是圓弧的扣片 */
function roundedTabGeometry(w: number, h: number) {
  const s = new THREE.Shape()
  s.moveTo(-w / 2, h / 2)
  s.lineTo(w / 2, h / 2)
  s.lineTo(w / 2, -h / 2 + w / 2)
  s.absarc(0, -h / 2 + w / 2, w / 2, 0, -Math.PI, true)
  s.lineTo(-w / 2, h / 2)
  return new THREE.ShapeGeometry(s, 16)
}

