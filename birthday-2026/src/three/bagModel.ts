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
  /** 內裡皮革（盒子的暖光很亮時要調暗，不然會變成橘色） */
  lining: THREE.MeshStandardMaterial
}

const GRID = 180

/**
 * @param backSrc 背面照（已去背、左右翻好、跟 src 一樣大小）；沒有的話背面用正面照模糊過的顏色
 */
export function buildBagModel(src: HTMLCanvasElement, photo: THREE.Texture, w: number, h: number, backSrc: HTMLCanvasElement | null = null): BagModel {
  const nx = GRID
  const ny = Math.round((GRID * h) / w)
  const cell = w / nx

  // ---- 1) 取樣輪廓：用 4 倍細的遮罩算「到邊緣的距離」（比格點準，前後片在輪廓上才會剛好接成一條平順的縫） ----
  const F = 4
  const fw = nx * F + 1
  const fh = ny * F + 1
  const c = document.createElement('canvas')
  c.width = fw
  c.height = fh
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.drawImage(src, 0, 0, fw, fh)
  const px = g.getImageData(0, 0, fw, fh).data
  const fidx = (i: number, j: number) => j * fw + i
  // j = 0 是最下面；門檻跟材質的 alphaTest（0.5）一樣，裁切的邊才會剛好落在厚度 0 的地方
  const fin = new Uint8Array(fw * fh)
  for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) fin[fidx(i, j)] = px[((fh - 1 - j) * fw + i) * 4 + 3] >= 128 ? 1 : 0
  const idx = (i: number, j: number) => j * (nx + 1) + i
  const inside = new Uint8Array((nx + 1) * (ny + 1))
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) inside[idx(i, j)] = fin[fidx(i * F, j * F)]

  // ---- 2) 到輪廓邊緣的距離（細遮罩上的 chamfer distance，再換算回格點；單位 = 格） ----
  const fd = new Float32Array(fw * fh).map((_, k) => (fin[k] ? 1e6 : 0))
  const relax = (i: number, j: number, di: number, dj: number, cost: number) => {
    const a = i + di
    const b = j + dj
    const k = fidx(i, j)
    if (a < 0 || b < 0 || a >= fw || b >= fh) {
      fd[k] = Math.min(fd[k], cost)
      return
    }
    fd[k] = Math.min(fd[k], fd[fidx(a, b)] + cost)
  }
  for (let j = 0; j < fh; j++)
    for (let i = 0; i < fw; i++) {
      if (!fin[fidx(i, j)]) continue
      relax(i, j, -1, 0, 1)
      relax(i, j, 0, -1, 1)
      relax(i, j, -1, -1, 1.414)
      relax(i, j, 1, -1, 1.414)
    }
  for (let j = fh - 1; j >= 0; j--)
    for (let i = fw - 1; i >= 0; i--) {
      if (!fin[fidx(i, j)]) continue
      relax(i, j, 1, 0, 1)
      relax(i, j, 0, 1, 1)
      relax(i, j, 1, 1, 1.414)
      relax(i, j, -1, 1, 1.414)
    }
  // 邊緣在「最後一個裡面的細格」和「第一個外面的細格」中間，所以扣掉半格
  const dist = new Float32Array(inside.length)
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) dist[idx(i, j)] = Math.max(0, fd[fidx(i * F, j * F)] - 0.5) / F

  // ---- 3) 找包口：從包身往上掃，碰到「肩帶下面的空洞」的那些欄就是包口 ----
  const rim = new Int32Array(nx + 1).fill(-1)
  const start = Math.round(ny * 0.2)
  for (let i = 0; i <= nx; i++) {
    if (!inside[idx(i, start)]) continue
    let j = start
    while (j <= ny && inside[idx(i, j)]) j++
    // 上面還要有肩帶跨過去，才是包口；不然只是包身斜斜的側邊
    let k = j
    while (k <= ny && !inside[idx(i, k)]) k++
    if (j < ny * 0.75 && k <= ny) rim[i] = j - 1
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

  // ---- 4) 厚度：參考官網 3/4 側面照（a3）——側邊是一片窄窄的側身，底部最厚，往上到肩帶慢慢變薄 ----
  //  實際尺寸 28 × 28 × 8 cm → 底部厚度約寬度的 0.29
  const T = w * 0.125 // 底部的半厚
  const STRAP = w * 0.012 // 肩帶的半厚
  let jBottom = ny
  for (let k = 0; k < inside.length; k++) if (inside[k]) jBottom = Math.min(jBottom, Math.floor(k / (nx + 1)))
  // 肩膀（包身和肩帶接起來的地方）：由下往上，最後一列「還算寬」的高度；再上去只剩兩條細細的肩帶
  const rowWidth = new Int32Array(ny + 1)
  for (let k = 0; k < inside.length; k++) if (inside[k]) rowWidth[Math.floor(k / (nx + 1))]++
  const maxWidth = Math.max(...rowWidth)
  let jShoulder = jBottom
  for (let j = jBottom; j <= ny; j++) if (rowWidth[j] > maxWidth * 0.2) jShoulder = j
  else if (j > jBottom + ny * 0.3) break
  /** 某一列（高度）的半厚 */
  const halfDepth = (j: number) => {
    const t = (j - jBottom) / Math.max(1, jShoulder - jBottom)
    if (t <= 1) return T * THREE.MathUtils.lerp(1, 0.45, t * t)
    const k = Math.min(1, (t - 1) / 0.35)
    return THREE.MathUtils.lerp(T * 0.45, STRAP, k * k * (3 - 2 * k))
  }
  const open = (i: number) => {
    if (i < i0 || i > i1 || i1 <= i0) return 0
    const s = (i - i0) / (i1 - i0)
    // 兩端（接肩帶的地方）要完全合起來：官網 3/4 側面照的包口是越靠近肩帶越窄，從側面看不進去
    const e = Math.min(1, Math.min(s, 1 - s) / 0.3)
    return T * 0.95 * Math.pow(Math.sin(Math.PI * s), 0.55) * e * e * (3 - 2 * e)
  }
  const R = T * 2 // 包口張開往下併回去的範圍
  const SEAM = cell * 0.8
  const z = new Float32Array(inside.length)
  for (let j = 0; j <= ny; j++) {
    const hd = halfDepth(j)
    // 邊緣捲成圓弧（半徑 ≈ 半厚）：從側面看就是一片圓潤的側身，不會像刀片一樣薄
    const roll = hd * 0.9
    for (let i = 0; i <= nx; i++) {
      // 輪廓往內一點點（SEAM）厚度就已經是 0：前後片在被裁切的邊之前就完全貼合，縫裡不會透出包包裡面
      const d = Math.max(0, dist[idx(i, j)] * cell - SEAM)
      const u = Math.min(d / roll, 1)
      // 拋物線：邊緣有斜度但不是垂直的（垂直的話格點的鋸齒從側面會很明顯）
      let v = d > 0 ? hd * (1 - (1 - u) * (1 - u)) : 0
      const o = open(i)
      if (o > 0 && j <= rim[i] + 1) {
        // 包口附近前後片張開：越靠近包口越開，往下慢慢併回原本的厚度
        const dy = Math.max(0, rim[i] - j) * cell
        const t = Math.min(1, dy / (R * 1.6))
        v = Math.max(v, o * (1 - t * t * (3 - 2 * t)))
      }
      z[idx(i, j)] = v
    }
  }
  // 包口上緣外面一點點的格點沿用旁邊的厚度：邊緣那一格才不會從厚度突然掉到 0，
  // 被 alpha 裁切後變成一根根尖刺
  for (let pass = 0; pass < 3; pass++) {
    const next = z.slice()
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const k = idx(i, j)
        if (inside[k] || z[k] > 0) continue
        // 只處理包口上面那一圈；其他地方輪廓外維持 0，前後片在側邊才會密合（不然從側面看得到縫裡的內裡）
        if (i < i0 || i > i1 || rim[i] < 0 || j <= rim[i]) continue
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

  // ---- 4.5) 肩帶：照片裡只有 2~3 格寬，用高度場做會變成鋸齒 → 沿著中心線另外做一條扁扁的皮帶 ----
  const mouthI0 = Math.round((i0 + i1) / 2)
  let strap: StrapTrace | null = null
  if (i1 > i0 && rim[mouthI0] >= 0) {
    let jTop = rim[mouthI0] + 1
    while (jTop <= ny && !inside[idx(mouthI0, jTop)]) jTop++
    if (jTop <= ny) strap = traceStrap(px, fw, fh, mouthI0 * F, ((rim[mouthI0] + 1 + jTop) / 2) * F)
  }
  /** 細格座標 → 包包座標 */
  const toWorld = (p: THREE.Vector2) => new THREE.Vector2((p.x / F - nx / 2) * cell, (p.y / F - ny / 2) * cell)
  const strapGeo = strap ? makeStrapGeometry(strap, toWorld, F, cell, w, ny * cell, (j, hwWorld) => {
    // 跟包身在同一個位置的厚度（照第 4 步的公式算，但用量出來的真實寬度，不會有格點的鋸齒）
    const hd = halfDepth(j)
    const d = Math.max(0, hwWorld - SEAM)
    const u = Math.min(d / (hd * 0.9), 1)
    return hd * (1 - (1 - u) * (1 - u))
  }) : null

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
    // 側身程度：法線越不朝前後（越朝側面），值越大（給外皮材質換成素面皮革色 + 變暗）
    const nrm = geo.getAttribute('normal')
    const side = new Float32Array(nrm.count)
    for (let k = 0; k < nrm.count; k++) side[k] = 1 - Math.abs(nrm.getZ(k))
    geo.setAttribute('aSide', new THREE.BufferAttribute(side, 1))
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
  ag.filter = 'none'
  ag.globalCompositeOperation = 'source-over'
  if (strap) {
    // 肩帶那一段從包身挖掉（多挖一點點，照片邊緣的白邊也一起去掉）
    const sx = (p: THREE.Vector2) => (p.x * src.width) / (fw - 1)
    const sy = (p: THREE.Vector2) => (1 - p.y / (fh - 1)) * src.height
    const edge = (sign: 1 | -1) =>
      strap!.pts.slice(strap!.cut0, strap!.cut1 + 1).map((p, k) => {
        const i = k + strap!.cut0
        // 中段多挖一點（去掉照片邊緣的白邊）；接近包身的兩端不多挖，不然旁邊的包身會被挖出黑縫
        const toEnd = Math.min(i - strap!.cut0, strap!.cut1 - i)
        return p.clone().addScaledVector(strap!.nrm[i], sign * (strap!.hw[i] + 1.5 * Math.min(1, toEnd / 12)))
      })
    const poly = [...edge(1), ...edge(-1).reverse()]
    ag.fillStyle = '#000'
    ag.beginPath()
    poly.forEach((p, k) => (k ? ag.lineTo(sx(p), sy(p)) : ag.moveTo(sx(p), sy(p))))
    ag.closePath()
    ag.fill()
  }
  const alphaTex = new THREE.CanvasTexture(alphaCanvas)

  // 背面：底層是正面照模糊掉（只留皮革的顏色和明暗），有背面照就疊上去（官網 a5：背面的壓釦外袋）
  // 最後用正面的輪廓裁切，前後片的外形才會一致
  const backCanvas = document.createElement('canvas')
  backCanvas.width = src.width
  backCanvas.height = src.height
  const bg = backCanvas.getContext('2d')!
  bg.filter = `blur(${Math.round(src.width / 60)}px)`
  bg.drawImage(src, 0, 0)
  bg.filter = 'none'
  if (backSrc) bg.drawImage(backSrc, 0, 0)
  bg.globalCompositeOperation = 'destination-in'
  bg.drawImage(src, 0, 0)
  const backTex = new THREE.CanvasTexture(backCanvas)
  backTex.colorSpace = THREE.SRGBColorSpace

  const leatherColor = averageColor(src)
  const group = new THREE.Group()
  const frontOuter = new THREE.Mesh(frontGeo, withSideLeather(new THREE.MeshBasicMaterial({ map: photo, alphaMap: alphaTex, alphaTest: 0.5, toneMapped: false }), leatherColor))
  const backOuter = new THREE.Mesh(
    backGeo,
    withSideLeather(new THREE.MeshBasicMaterial({ map: backTex, alphaMap: alphaTex, alphaTest: 0.5, toneMapped: false, color: backSrc ? '#ffffff' : '#d8d0cc' }), leatherColor),
  )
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
  if (strapGeo) {
    // 皮帶正面是照片；側邊是黑色的封邊油
    group.add(new THREE.Mesh(strapGeo, withSideLeather(new THREE.MeshBasicMaterial({ map: photo, toneMapped: false }), new THREE.Color('#1e1512'))))
  }

  // ---- 6) 後片內側的壓釦內袋 + 包口的磁釦 ----
  const mouthI = mouthI0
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
  return { group, slot, mouth, zAt, lining }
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

/** 照片中間一塊（包身）的平均顏色 = 皮革的顏色 */
function averageColor(src: HTMLCanvasElement) {
  const n = 32
  const c = document.createElement('canvas')
  c.width = c.height = n
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.drawImage(src, src.width * 0.25, src.height * 0.55, src.width * 0.5, src.height * 0.35, 0, 0, n, n)
  const d = g.getImageData(0, 0, n, n).data
  let r = 0
  let gg = 0
  let b = 0
  let cnt = 0
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] < 200) continue
    r += d[i]
    gg += d[i + 1]
    b += d[i + 2]
    cnt++
  }
  if (!cnt) return new THREE.Color('#4a2a1c')
  return new THREE.Color().setRGB(r / cnt / 255, gg / cnt / 255, b / cnt / 255, THREE.SRGBColorSpace)
}

/**
 * 照片是正面拍的，轉到側面時照片邊緣的像素會被拉得很長。
 * 越朝側面的地方（aSide 越大）越換成素面皮革色，並且變暗一點（假的光影，側面才有立體感）
 */
function withSideLeather(mat: THREE.MeshBasicMaterial, leather: THREE.Color) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSideColor = { value: leather }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aSide;\nvarying float vSide;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSide = aSide;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uSideColor;\nvarying float vSide;')
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        {
          float k = smoothstep(0.3, 0.7, vSide);
          diffuseColor.rgb = mix(diffuseColor.rgb, uSideColor, k);
          diffuseColor.rgb *= 1.0 - 0.4 * smoothstep(0.2, 1.0, vSide);
        }`,
      )
  }
  return mat
}

/** 肩帶中心線（細格座標，y 朝上）。pts[cut0..cut1] 是真的肩帶，兩端多出來的是插進包身裡的延伸 */
interface StrapTrace {
  pts: THREE.Vector2[]
  /** 往左右的法線（在照片平面上） */
  nrm: THREE.Vector2[]
  /** 半寬（細格） */
  hw: number[]
  cut0: number
  cut1: number
}

/**
 * 從肩帶圍起來的那個洞的中心往四周打射線，找出肩帶的中心線和寬度。
 * 往兩邊一直走到肩帶開始變寬（接上包身）為止。
 */
function traceStrap(px: Uint8ClampedArray, fw: number, fh: number, cx: number, cy: number): StrapTrace | null {
  const a = (i: number, j: number) => px[((fh - 1 - j) * fw + i) * 4 + 3]
  const inBounds = (x: number, y: number) => x >= 0 && y >= 0 && x <= fw - 1 && y <= fh - 1
  /** 雙線性內插的 alpha（邊緣才量得到小於一格的位置） */
  const alpha = (x: number, y: number) => {
    const x0 = Math.min(Math.floor(x), fw - 2)
    const y0 = Math.min(Math.floor(y), fh - 2)
    const tx = x - x0
    const ty = y - y0
    const top = a(x0, y0) * (1 - tx) + a(x0 + 1, y0) * tx
    const bot = a(x0, y0 + 1) * (1 - tx) + a(x0 + 1, y0 + 1) * tx
    return top * (1 - ty) + bot * ty
  }
  /** 沿著方向走，回傳 alpha 跨過 128 的距離（wantInside = 要找的是「進到裡面」） */
  const cross = (x: number, y: number, dx: number, dy: number, wantInside: boolean, maxT: number) => {
    const STEP = 0.25
    let prev = alpha(x, y)
    for (let t = STEP; t <= maxT; t += STEP) {
      const qx = x + dx * t
      const qy = y + dy * t
      if (!inBounds(qx, qy)) return -1
      const v = alpha(qx, qy)
      if (v >= 128 === wantInside) return t - STEP + (STEP * (128 - prev)) / (v - prev || 1)
      prev = v
    }
    return -1
  }

  // 1) 射線：從洞的正上方開始，往左、往右各掃一圈，取射線穿過肩帶那一段的中點
  const sweep = (dir: 1 | -1) => {
    const out: THREE.Vector2[] = []
    for (let k = 0; k <= 170; k++) {
      const th = Math.PI / 2 - (dir * k * Math.PI) / 180
      const dx = Math.cos(th)
      const dy = Math.sin(th)
      const tin = cross(cx, cy, dx, dy, true, fw + fh)
      if (tin < 0) break
      const tout = cross(cx + dx * (tin + 0.5), cy + dy * (tin + 0.5), dx, dy, false, fw + fh)
      if (tout < 0) break
      const m = tin + 0.5 + tout / 2
      out.push(new THREE.Vector2(cx + dx * m, cy + dy * m))
    }
    return out
  }
  const left = sweep(-1)
  const right = sweep(1)
  if (left.length < 10 || right.length < 10) return null
  const rough = [...left.slice(1).reverse(), ...right]
  const top = left.length - 1 // 正上方那一點的 index

  // 2) 用垂直肩帶的方向重新量：中心 = 兩邊邊緣的中點，半寬 = 兩邊距離的一半
  const n = rough.length
  const refined = rough.map((p, i) => {
    const t = rough[Math.min(n - 1, i + 2)].clone().sub(rough[Math.max(0, i - 2)]).normalize()
    const nv = new THREE.Vector2(-t.y, t.x)
    const e1 = cross(p.x, p.y, nv.x, nv.y, false, 80)
    const e2 = cross(p.x, p.y, -nv.x, -nv.y, false, 80)
    if (e1 < 0 || e2 < 0) return null
    return { c: p.clone().addScaledVector(nv, (e1 - e2) / 2), hw: (e1 + e2) / 2 }
  })
  // 3) 從正上方往兩邊走，寬度突然變大（接上包身）或掉到一半以下（量歪了）就停；跟「前面一段的寬度」比，肩帶本身慢慢變寬沒關係
  const walk = (dir: 1 | -1) => {
    const seen: number[] = []
    let i = top
    const fits = (k: number) => {
      const r = refined[k]
      if (!r) return false
      if (seen.length < 5) return true
      const sorted = seen.slice(-5).sort((x, y) => x - y)
      const ref = sorted[Math.floor(sorted.length / 2)]
      return r.hw < ref * 1.35 && r.hw > ref * 0.45
    }
    while (i + dir >= 0 && i + dir < n) {
      if (fits(i + dir)) {
        seen.push(refined[i + dir]!.hw)
        i += dir
      } else if (i + 2 * dir >= 0 && i + 2 * dir < n && fits(i + 2 * dir)) {
        // 只有一點量歪：跳過它（之後平滑會把它抹掉）
        seen.push(refined[i + 2 * dir]!.hw)
        i += 2 * dir
      } else break
    }
    return i
  }
  if (!refined[top]) return null
  const s0 = walk(-1)
  const s1 = walk(1)
  const raw = refined.slice(s0, s1 + 1).filter((r) => r).map((r) => r!)
  if (raw.length < 10) return null

  // 4) 照弧長重新取樣（間距 1.5 細格），再平滑一下
  const SP = 1.5
  const pts: THREE.Vector2[] = [raw[0].c.clone()]
  const hw: number[] = [raw[0].hw]
  let carry = 0
  for (let i = 1; i < raw.length; i++) {
    const p = raw[i - 1].c
    const q = raw[i].c
    const L = p.distanceTo(q)
    let t = SP - carry
    while (t <= L) {
      const f = t / L
      pts.push(p.clone().lerp(q, f))
      hw.push(raw[i - 1].hw + (raw[i].hw - raw[i - 1].hw) * f)
      t += SP
    }
    carry = L - (t - SP)
  }
  const smooth = <T>(arr: T[], r: number, avg: (xs: T[]) => T) => arr.map((_, i) => avg(arr.slice(Math.max(0, i - r), Math.min(arr.length, i + r + 1))))
  const sp = smooth(pts, 4, (xs) => xs.reduce((m, v) => m.add(v), new THREE.Vector2()).divideScalar(xs.length))
  const sh = smooth(hw, 8, (xs) => xs.reduce((m, v) => m + v, 0) / xs.length)

  // 5) 兩端沿著切線多伸一段插進包身，接縫才不會露出來
  const m = sp.length
  const t0 = sp[0].clone().sub(sp[4]).normalize()
  const t1 = sp[m - 1].clone().sub(sp[m - 5]).normalize()
  const ext = Math.ceil((sh[0] * 3) / SP)
  const head: THREE.Vector2[] = []
  const tail: THREE.Vector2[] = []
  for (let k = ext; k >= 1; k--) head.push(sp[0].clone().addScaledVector(t0, k * SP))
  for (let k = 1; k <= ext; k++) tail.push(sp[m - 1].clone().addScaledVector(t1, k * SP))
  const all = [...head, ...sp, ...tail]
  const allHw = [...head.map(() => sh[0]), ...sh, ...tail.map(() => sh[m - 1])]
  const nrm = all.map((_, i) => {
    const t = all[Math.min(all.length - 1, i + 1)].clone().sub(all[Math.max(0, i - 1)]).normalize()
    return new THREE.Vector2(-t.y, t.x)
  })
  return { pts: all, nrm, hw: allHw, cut0: head.length, cut1: head.length + m - 1 }
}

/**
 * 沿著中心線掃出一條扁扁的皮帶（截面是圓角長方形）。
 * UV 直接投影到照片上（正面看就是照片裡的肩帶），只取中間 75% 的寬度，不會取到照片邊緣的白邊。
 */
function makeStrapGeometry(
  strap: StrapTrace,
  toWorld: (p: THREE.Vector2) => THREE.Vector2,
  F: number,
  cell: number,
  w: number,
  hTotal: number,
  bodyHalfDepth: (j: number, hwWorld: number) => number,
) {
  const RING = 20
  const pos: number[] = []
  const uv: number[] = []
  const N = strap.pts.length
  for (let s = 0; s < N; s++) {
    const c = toWorld(strap.pts[s])
    const nv = strap.nrm[s]
    const a0 = (strap.hw[s] / F) * cell
    // 厚度：最薄是寬度的 45%（真的皮帶是扁的）；接近包身的地方跟包身一樣厚，接起來才不會有縫
    const j = strap.pts[s].y / F
    // 插進包身的延伸段：越往裡面越細，最後跟包身融在一起，不會看到皮帶突然斷掉
    const past = s < strap.cut0 ? strap.cut0 - s : s > strap.cut1 ? s - strap.cut1 : 0
    const taper = 1 - 0.6 * Math.min(1, past / Math.max(1, strap.cut0))
    const b = Math.max(a0 * 0.45, bodyHalfDepth(j, a0) * 1.08) * taper
    const a = a0 * (0.4 + 0.6 * taper)
    for (let k = 0; k < RING; k++) {
      const phi = (k / RING) * Math.PI * 2
      const co = Math.cos(phi)
      const si = Math.sin(phi)
      // 超橢圓：比橢圓方一點，像一條皮帶
      const ox = a * Math.sign(co) * Math.pow(Math.abs(co), 0.5)
      const oz = b * Math.sign(si) * Math.pow(Math.abs(si), 0.5)
      pos.push(c.x + nv.x * ox, c.y + nv.y * ox, oz)
      uv.push((c.x + nv.x * ox * 0.75) / w + 0.5, (c.y + nv.y * ox * 0.75) / hTotal + 0.5)
    }
  }
  const index: number[] = []
  for (let s = 0; s < N - 1; s++)
    for (let k = 0; k < RING; k++) {
      const a0 = s * RING + k
      const b0 = s * RING + ((k + 1) % RING)
      const c0 = (s + 1) * RING + ((k + 1) % RING)
      const d0 = (s + 1) * RING + k
      index.push(a0, b0, d0, b0, c0, d0)
    }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  const nrm = geo.getAttribute('normal')
  const side = new Float32Array(nrm.count)
  for (let k = 0; k < nrm.count; k++) side[k] = 1 - Math.abs(nrm.getZ(k))
  geo.setAttribute('aSide', new THREE.BufferAttribute(side, 1))
  return geo
}
