import * as THREE from 'three'
import { PALETTE, SERIF_EN, brass, fillWide, whenFontsReady } from './materials'
import emblemUrl from '@/assets/horse-carriage.png'

export interface BowPart {
  strip: RibbonStrip
  /** 原本的路徑（蝴蝶結座標），動畫時拿來縮放、拉長 */
  path: THREE.Vector3[]
}

export interface GiftBox {
  group: THREE.Group
  base: THREE.Mesh
  lid: THREE.Group
  bow: THREE.Group
  /** 蝴蝶結：左右兩個環、兩條尾巴、中間的結、掛在結上的吊牌 */
  loops: BowPart[]
  tails: BowPart[]
  knot: THREE.Mesh
  tag: THREE.Group
  /**
   * 整個禮盒只有一條緞帶：繞長邊一圈 + 繞一個角一圈，兩端在蓋子上打成蝴蝶結
   * （左邊的環、尾巴是它的開頭，右邊的環、尾巴是它的結尾）。mainPath / mainNormals 是它貼著盒子的路徑
   */
  main: RibbonStrip
  mainPath: THREE.Vector3[]
  mainNormals: (THREE.Vector3 | null)[]
  ribbonMaterial: THREE.MeshStandardMaterial
  /** 整顆盒子（含蓋子）的高度 */
  height: number
  /** 緞帶、蝴蝶結的尺寸基準（盒子短邊） */
  unit: number
}

export interface GiftBoxOptions {
  /** 深度 / 寬度（預設 1 = 正方形） */
  depth?: number
  /** 盒身高 / 寬度 */
  baseH?: number
  /** 蓋子高 / 寬度 */
  lidH?: number
}

/**
 * 一條扁平的緞帶，沿著一條路徑擺放：先繞盒子一圈（wrap），兩端都在蝴蝶結的位置，
 * 接著是一段從結往上飛出去的路徑（exit）。
 * setPull(a) = 整條緞帶沿路徑滑動 a 的距離：一端繞著盒子跑、另一端從結往上被拉走，就像抽緞帶。
 */
export class RibbonStrip {
  readonly mesh: THREE.Mesh
  wrapLength: number
  /** 被拉的那一端（蝴蝶結跟著它走），盒子 group 座標 */
  readonly lead = new THREE.Vector3()
  private pts: THREE.Vector3[]
  /** 每個路徑點貼著的表面法線（緞帶寬度 = 走向 × 法線，貼著盒面轉彎）；null = 用 widthDir */
  private nrms: (THREE.Vector3 | null)[] = []
  private cum: number[] = [0]
  private samples: THREE.Vector3[]
  private pos: THREE.BufferAttribute
  private nor: THREE.BufferAttribute

  constructor(
    wrap: THREE.Vector3[],
    exit: THREE.Vector3[],
    private widthDir: THREE.Vector3,
    private width: number,
    material: THREE.Material,
    private segments = 240,
    normals?: (THREE.Vector3 | null)[],
  ) {
    this.pts = [...wrap, ...exit.slice(1)]
    this.nrms = normals ?? []
    for (let i = 1; i < this.pts.length; i++) this.cum.push(this.cum[i - 1] + this.pts[i].distanceTo(this.pts[i - 1]))
    this.wrapLength = this.cum[wrap.length - 1]
    this.samples = Array.from({ length: segments + 1 }, () => new THREE.Vector3())

    const n = segments + 1
    const geo = new THREE.BufferGeometry()
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 6), 3)
    this.nor = new THREE.BufferAttribute(new Float32Array(n * 6), 3)
    const uv = new Float32Array(n * 4)
    const index: number[] = []
    const ribTile = width * 0.6
    for (let i = 0; i < n; i++) {
      const x = ((i / segments) * this.wrapLength) / ribTile
      uv.set([x, 0, x, 1], i * 4)
      if (i < segments) {
        const a = i * 2
        index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
      }
    }
    geo.setAttribute('position', this.pos)
    geo.setAttribute('normal', this.nor)
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    geo.setIndex(index)
    this.mesh = new THREE.Mesh(geo, material)
    this.mesh.castShadow = true
    this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.setPull(0)
  }

  /**
   * 換一條新路徑。length 省略 = 整條緞帶剛好鋪滿路徑（蝴蝶結的環縮小、尾巴被拉長）；
   * 給 length = 緞帶只佔路徑前面那一段，之後用 setPull 沿著路徑滑（整條被抽走）
   */
  setPath(points: THREE.Vector3[], length?: number, normals?: (THREE.Vector3 | null)[]) {
    this.pts = points
    this.nrms = normals ?? []
    this.cum = [0]
    for (let i = 1; i < points.length; i++) this.cum.push(this.cum[i - 1] + points[i].distanceTo(points[i - 1]))
    this.wrapLength = length ?? this.cum[this.cum.length - 1]
    this.setPull(0)
  }

  setPull(a: number) {
    const L = this.wrapLength
    const s = this.samples
    const surf: (THREE.Vector3 | null)[] = []
    for (let i = 0; i <= this.segments; i++) surf.push(this.sample(a + (L * i) / this.segments, s[i]))
    const half = new THREE.Vector3()
    const t = new THREE.Vector3()
    const nrm = new THREE.Vector3()
    for (let i = 0; i <= this.segments; i++) {
      t.subVectors(s[Math.min(i + 1, this.segments)], s[Math.max(i - 1, 0)]).normalize()
      const n = surf[i]
      if (n) half.crossVectors(t, n) // 貼著盒面：寬度 = 走向 × 表面法線
      if (!n || half.lengthSq() < 1e-6) {
        // 懸空的部分：拿掉 widthDir 跟走向平行的分量，緞帶斜著走時才不會變成側面一條線
        half.copy(this.widthDir).addScaledVector(t, -this.widthDir.dot(t))
        if (half.lengthSq() < 1e-6) half.copy(this.widthDir)
      }
      half.normalize()
      nrm.crossVectors(half, t).normalize()
      half.multiplyScalar(this.width / 2)
      this.pos.setXYZ(i * 2, s[i].x - half.x, s[i].y - half.y, s[i].z - half.z)
      this.pos.setXYZ(i * 2 + 1, s[i].x + half.x, s[i].y + half.y, s[i].z + half.z)
      this.nor.setXYZ(i * 2, nrm.x, nrm.y, nrm.z)
      this.nor.setXYZ(i * 2 + 1, nrm.x, nrm.y, nrm.z)
    }
    this.pos.needsUpdate = true
    this.nor.needsUpdate = true
    this.lead.copy(s[this.segments])
  }

  /** 路徑上距離起點 u 的點（寫進 out），回傳那裡的表面法線（懸空 = null） */
  private sample(u: number, out: THREE.Vector3): THREE.Vector3 | null {
    const { cum, pts, nrms } = this
    const last = pts.length - 1
    if (u <= 0) {
      out.copy(pts[0])
      return nrms[0] ?? null
    }
    if (u >= cum[last]) {
      out.copy(pts[last])
      return nrms[last] ?? null
    }
    let lo = 0
    let hi = last
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (cum[mid] <= u) lo = mid
      else hi = mid
    }
    const k = (u - cum[lo]) / (cum[hi] - cum[lo] || 1)
    out.lerpVectors(pts[lo], pts[hi], k)
    const n0 = nrms[lo]
    const n1 = nrms[hi]
    if (!n0 || !n1) return null
    return n0.clone().lerp(n1, k).normalize()
  }
}

/** Coach 禮盒的焦糖色羅紋緞帶 */
const RIBBON = '#8a4d1c'
/** 牛皮紙盒 */
const KRAFT = '#a7814e'
const PRINT = '#3a3532'

/** 羅紋緞帶（grosgrain）：橫向細羅紋 + 稍亮的布邊 */
function makeGrosgrainTexture() {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 32
  const g = c.getContext('2d')!
  g.fillStyle = RIBBON
  g.fillRect(0, 0, 64, 32)
  for (let x = 0; x < 64; x += 4) {
    g.fillStyle = 'rgba(255, 230, 190, 0.1)'
    g.fillRect(x, 0, 2, 32)
    g.fillStyle = 'rgba(60, 25, 0, 0.16)'
    g.fillRect(x + 2, 0, 2, 32)
  }
  g.fillStyle = 'rgba(255, 220, 160, 0.16)'
  g.fillRect(0, 0, 64, 2)
  g.fillRect(0, 30, 64, 2)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.anisotropy = 4
  return tex
}

function makeTagTexture() {
  const c = document.createElement('canvas')
  c.width = 128
  c.height = 192
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  whenFontsReady(() => {
    drawTag(g)
    tex.needsUpdate = true
  })
  return tex
}

function drawTag(g: CanvasRenderingContext2D) {
  g.fillStyle = PALETTE.brooklyn
  g.fillRect(0, 0, 128, 192)
  // 車縫線
  g.setLineDash([6, 5])
  g.strokeStyle = 'rgba(234, 209, 147, 0.55)'
  g.lineWidth = 2
  g.strokeRect(10, 10, 108, 172)
  g.setLineDash([])
  // 吊牌孔
  g.fillStyle = PALETTE.brass
  g.beginPath()
  g.arc(64, 30, 9, 0, Math.PI * 2)
  g.fill()
  // 燙金 31
  g.fillStyle = PALETTE.brassLight
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.font = `700 64px ${SERIF_EN}`
  fillWide(g, '31', 64, 112, 1.4, 96)
}

/** 牛皮紙：底色 + 細碎的纖維紋 */
function makeKraftTexture(light = 0) {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')!
  g.fillStyle = KRAFT
  g.fillRect(0, 0, 512, 512)
  if (light) {
    g.fillStyle = `rgba(255, 245, 225, ${light})`
    g.fillRect(0, 0, 512, 512)
  }
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const a = Math.random() * Math.PI
    const len = 2 + Math.random() * 7
    g.strokeStyle = Math.random() < 0.5 ? 'rgba(90, 60, 25, 0.12)' : 'rgba(255, 240, 210, 0.14)'
    g.lineWidth = 0.6 + Math.random() * 0.8
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len)
    g.stroke()
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2, 2)
  tex.anisotropy = 4
  return tex
}

/** 蓋子上印的品牌字：馬車 + COACH + NEW YORK（透明底，貼在蓋子頂面） */
function makeLidPrintTexture(aspect: number) {
  const W = 1024
  const H = Math.round(W * aspect)
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')!
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const emblem = new Image()
  const draw = () => {
    g.clearRect(0, 0, W, H)
    g.fillStyle = PRINT
    g.globalAlpha = 0.9
    // 版面照實際的盒子：馬車在上、COACH 在中間、NEW YORK 在下面，整組大約佔蓋子寬度的 4 成
    const cx = W / 2
    const cy = H * 0.5
    const fontPx = Math.round(W * 0.075)
    // 馬車：用 alpha 剪影上色
    if (emblem.complete && emblem.naturalWidth) {
      const eh = fontPx * 0.95
      const ew = (eh * emblem.naturalWidth) / emblem.naturalHeight
      const tc = document.createElement('canvas')
      tc.width = Math.ceil(ew)
      tc.height = Math.ceil(eh)
      const tg = tc.getContext('2d')!
      tg.drawImage(emblem, 0, 0, ew, eh)
      tg.globalCompositeOperation = 'source-in'
      tg.fillStyle = PRINT
      tg.fillRect(0, 0, ew, eh)
      g.drawImage(tc, cx - ew / 2 + fontPx * 0.5, cy - fontPx * 1.75)
    }
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `600 ${fontPx}px ${SERIF_EN}`
    fillWide(g, 'COACH', cx, cy, 1.45, W * 0.42)
    g.font = `500 ${Math.round(fontPx * 0.26)}px ${SERIF_EN}`
    g.letterSpacing = `${Math.round(fontPx * 0.08)}px`
    g.fillText('NEW YORK', cx + fontPx * 0.04, cy + fontPx * 0.78)
    g.letterSpacing = '0px'
    g.globalAlpha = 1
    tex.needsUpdate = true
  }
  emblem.onload = () => whenFontsReady(draw)
  emblem.src = emblemUrl
  whenFontsReady(draw)
  return tex
}

/**
 * Coach 牛皮紙禮盒：蓋子印品牌字，一條焦糖色羅紋緞帶繞長邊一圈 + 繞一個角一圈，打一個偏右的蝴蝶結，
 * 結上掛皮革吊牌（燙金 31）。底座上方是開口的，打開蓋子可以看到裡面。size = 寬（x 方向）
 */
export function createGiftBox(size = 1, options: GiftBoxOptions = {}): GiftBox {
  const group = new THREE.Group()
  const W = size
  const D = size * (options.depth ?? 1)
  const baseH = size * (options.baseH ?? 0.78)
  const lidH = size * (options.lidH ?? 0.2)
  const u = Math.min(W, D)
  const top = baseH + lidH

  const kraft = makeKraftTexture()
  const boxMat = new THREE.MeshStandardMaterial({ map: kraft, roughness: 0.85, side: THREE.DoubleSide })
  const innerMat = new THREE.MeshStandardMaterial({ map: makeKraftTexture(0.25), roughness: 0.9, side: THREE.DoubleSide })
  const hidden = new THREE.MeshBasicMaterial({ visible: false })
  // BoxGeometry 材質順序：+x, -x, +y, -y, +z, -z；頂面隱藏 => 開口盒
  const base = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), [boxMat, boxMat, hidden, innerMat, boxMat, boxMat])
  base.position.y = baseH / 2
  base.castShadow = true
  base.receiveShadow = true
  group.add(base)
  const lining = new THREE.Mesh(new THREE.BoxGeometry(W - u * 0.03, baseH * 0.99, D - u * 0.03), [innerMat, innerMat, hidden, innerMat, innerMat, innerMat])
  lining.position.y = baseH / 2 + 0.001
  group.add(lining)

  const ribbonMaterial = new THREE.MeshStandardMaterial({
    map: makeGrosgrainTexture(),
    roughness: 0.45,
    metalness: 0.08,
    side: THREE.DoubleSide,
  })
  const band = u * 0.13

  // ---- 緞帶路徑（貼著盒面，每個點帶著那一面的法線；轉角處同一點放兩次、法線不同，折角才俐落） ----
  const ov = u * 0.03 // 蓋子比盒身大一圈
  const bx = W * 0.5 // 盒身半寬
  const bz = D * 0.5
  const lx = bx + ov // 蓋子半寬
  const lz = bz + ov
  const knot = new THREE.Vector3(W * 0.27, top, D * 0.16) // 蝴蝶結：偏右、偏前
  const up = new THREE.Vector3(0, 1, 0)
  const dn = new THREE.Vector3(0, -1, 0)
  const px = new THREE.Vector3(1, 0, 0)
  const nx = new THREE.Vector3(-1, 0, 0)
  const nz = new THREE.Vector3(0, 0, -1)
  const mainPath: THREE.Vector3[] = []
  const mainNormals: (THREE.Vector3 | null)[] = []
  const add = (x: number, y: number, z: number, ...ns: THREE.Vector3[]) => {
    for (const n of ns) {
      mainPath.push(new THREE.Vector3(x, y, z))
      mainNormals.push(n)
    }
  }
  // 1) 繞長邊一圈（x 方向），在 z = knot.z
  let e = u * 0.008
  const kz = knot.z
  add(knot.x, top + e, kz, up)
  add(lx + e, top + e, kz, up, px)
  add(lx + e, baseH, kz, px, dn)
  add(bx + e, baseH, kz, dn, px)
  add(bx + e, -e, kz, px, dn)
  add(-bx - e, -e, kz, dn, nx)
  add(-bx - e, baseH, kz, nx, dn)
  add(-lx - e, baseH, kz, dn, nx)
  add(-lx - e, top + e, kz, nx, up)
  add(knot.x, top + e, kz, up)
  // 2) 繞右後方的角一圈：往後拉到蓋子後緣 → 背面下去 → 斜過盒底 → 右側面上來 → 回到結
  e = u * 0.014 // 疊在第一圈上面，交叉處才不會閃爍
  const ax = W * 0.4
  const cz = -D * 0.06
  add(knot.x, top + e, kz, up)
  add(ax, top + e, -lz - e, up, nz)
  add(ax, baseH, -lz - e, nz, dn)
  add(ax, baseH, -bz - e, dn, nz)
  add(ax, -e, -bz - e, nz, dn)
  add(bx + e, -e, cz, dn, px)
  add(bx + e, baseH, cz, px, dn)
  add(lx + e, baseH, cz, dn, px)
  add(lx + e, top + e, cz, px, up)
  add(knot.x, top + e, kz, up)

  // 右邊尾巴（緞帶的結尾）懸空時用的寬度方向
  const tailDir = new THREE.Vector3(0.55, 0, 0.83).normalize()
  const main = new RibbonStrip(mainPath, [mainPath[mainPath.length - 1]], new THREE.Vector3(tailDir.z, 0, -tailDir.x), band, ribbonMaterial, 420, mainNormals)
  group.add(main.mesh)

  const lid = new THREE.Group()
  lid.position.y = baseH
  const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(lx * 2, lidH, lz * 2), boxMat)
  lidMesh.position.y = lidH / 2
  lidMesh.castShadow = true
  lidMesh.receiveShadow = true
  lid.add(lidMesh)
  // 蓋子上的品牌字
  const print = new THREE.Mesh(
    new THREE.PlaneGeometry(lx * 2, lz * 2),
    new THREE.MeshStandardMaterial({ map: makeLidPrintTexture(lz / lx), transparent: true, roughness: 0.8, depthWrite: false }),
  )
  print.rotation.x = -Math.PI / 2
  print.position.set(-W * 0.13, lidH + 0.002, -D * 0.06)
  lid.add(print)

  // ---- 蝴蝶結（掛在蓋子上、結的位置）：兩個環 + 兩條尾巴 + 中間的結 ----
  const bow = new THREE.Group()
  bow.position.set(knot.x, lidH, knot.z)
  const loops: BowPart[] = []
  const tails: BowPart[] = []
  // 尾巴走到蓋子前緣就垂下去
  const edge = lz - knot.z + u * 0.01
  for (const side of [-1, 1]) {
    // 環：從結出發，繞一個往上翹的橢圓再回到結
    const L = u * 0.32
    const H = u * 0.16
    const tilt = 0.38
    const path: THREE.Vector3[] = []
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2
      const x = (L / 2) * (1 - Math.cos(a))
      const y = (H / 2) * Math.sin(a) * Math.pow((1 - Math.cos(a)) / 2, 0.35)
      path.push(
        new THREE.Vector3(
          side * (x * Math.cos(tilt) - y * Math.sin(tilt)),
          u * 0.045 + x * Math.sin(tilt) + y * Math.cos(tilt),
          -u * 0.05 * Math.sin(a / 2),
        ),
      )
    }
    const loop = new RibbonStrip(path, [path[path.length - 1]], new THREE.Vector3(0, 0, 1), band * 0.92, ribbonMaterial, 60)
    bow.add(loop.mesh)
    loops.push({ strip: loop, path })

    // 尾巴：從結斜斜地鋪在蓋子上，到前緣後垂下來
    const dir = new THREE.Vector3(side * 0.55, 0, 0.83).normalize()
    const len = u * 0.62
    const sEdge = edge / dir.z
    const tailPath = [new THREE.Vector3(0, u * 0.04, 0), new THREE.Vector3(dir.x * u * 0.1, u * 0.012, dir.z * u * 0.1)]
    if (sEdge < len) {
      tailPath.push(new THREE.Vector3(dir.x * sEdge, u * 0.006, dir.z * sEdge))
      tailPath.push(new THREE.Vector3(dir.x * (sEdge + u * 0.02), -u * 0.03, dir.z * sEdge + u * 0.012))
      tailPath.push(new THREE.Vector3(dir.x * (sEdge + u * 0.04), -(len - sEdge), dir.z * sEdge + u * 0.03))
    } else {
      tailPath.push(new THREE.Vector3(dir.x * len, u * 0.004, dir.z * len))
    }
    const tailWidth = new THREE.Vector3(dir.z, 0, -dir.x)
    if (side < 0) tailWidth.negate()
    const tail = new RibbonStrip(tailPath, [tailPath[tailPath.length - 1]], tailWidth, band * 0.9, ribbonMaterial, 40)
    bow.add(tail.mesh)
    tails.push({ strip: tail, path: tailPath })
  }
  const knotMesh = new THREE.Mesh(new THREE.CapsuleGeometry(u * 0.045, band * 0.7, 6, 12), ribbonMaterial)
  knotMesh.rotation.x = Math.PI / 2
  knotMesh.scale.set(1, 1, 0.8)
  knotMesh.position.y = u * 0.045
  knotMesh.castShadow = true
  bow.add(knotMesh)

  // 皮革吊牌（燙金 31）掛在蝴蝶結上，垂在盒子正面
  const tagMat = new THREE.MeshStandardMaterial({ map: makeTagTexture(), roughness: 0.5 })
  const tagGroup = new THREE.Group()
  tagGroup.position.set(-u * 0.12, u * 0.02, edge + u * 0.01)
  tagGroup.rotation.z = 0.12
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(u * 0.006, u * 0.006, u * 0.12, 6), brass())
  chain.position.y = -u * 0.06
  const tag = new THREE.Mesh(new THREE.BoxGeometry(u * 0.16, u * 0.24, u * 0.015), tagMat)
  tag.position.set(0, -u * 0.24, u * 0.012)
  tag.castShadow = true
  tagGroup.add(chain, tag)
  bow.add(tagGroup)
  lid.add(bow)

  group.add(lid)

  return { group, base, lid, bow, loops, tails, knot: knotMesh, tag: tagGroup, main, mainPath, mainNormals, ribbonMaterial, height: top, unit: u }
}
