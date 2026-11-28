import * as THREE from 'three'
import { PALETTE, brass, leather, canvasMaterial } from './materials'

/** 迷你版 Brooklyn 包（原點在底部中心，正面朝 +z） */
export const MINI_BAG = { hx: 0.245, hz: 0.085, bodyH: 0.4, height: 0.68 }

let bagGeo: THREE.ExtrudeGeometry | null = null
let strapGeo: THREE.TubeGeometry | null = null

function miniBagGeometry() {
  if (bagGeo && strapGeo) return { bagGeo, strapGeo }
  const s = new THREE.Shape()
  s.moveTo(-0.2, 0)
  s.lineTo(0.2, 0)
  s.quadraticCurveTo(0.23, 0, 0.225, 0.03)
  s.lineTo(0.19, 0.3)
  s.quadraticCurveTo(0.175, 0.37, 0.12, 0.38)
  // 包口中間凹下去的 V 字線條
  s.quadraticCurveTo(0.06, 0.27, 0, 0.27)
  s.quadraticCurveTo(-0.06, 0.27, -0.12, 0.38)
  s.quadraticCurveTo(-0.175, 0.37, -0.19, 0.3)
  s.lineTo(-0.225, 0.03)
  s.quadraticCurveTo(-0.23, 0, -0.2, 0)
  bagGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.018,
    bevelSegments: 4,
    curveSegments: 16,
  })
  bagGeo.translate(0, 0.018, -0.055)
  bagGeo.computeVertexNormals()

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.115, 0.37, 0),
    new THREE.Vector3(0.15, 0.5, 0),
    new THREE.Vector3(0.09, 0.64, 0),
    new THREE.Vector3(0, 0.68, 0),
    new THREE.Vector3(-0.09, 0.64, 0),
    new THREE.Vector3(-0.15, 0.5, 0),
    new THREE.Vector3(-0.115, 0.37, 0),
  ])
  strapGeo = new THREE.TubeGeometry(curve, 48, 0.017, 8)
  return { bagGeo, strapGeo }
}

export type BagFinish = 'chocolate' | 'chalk' | 'black' | 'saddle' | 'blush' | 'signature'

export function createMiniBag(finish: BagFinish, grain: THREE.Texture): THREE.Group {
  const { bagGeo, strapGeo } = miniBagGeometry()
  const colors: Record<Exclude<BagFinish, 'signature'>, string> = {
    chocolate: PALETTE.brooklyn,
    chalk: PALETTE.chalk,
    black: PALETTE.black,
    saddle: PALETTE.saddle,
    blush: PALETTE.blush,
  }
  const trim = leather(finish === 'signature' ? PALETTE.saddle : colors[finish], grain, 0.45)
  const body = finish === 'signature' ? canvasMaterial(3, 5.1) : trim
  const metal = brass()

  const g = new THREE.Group()
  const bodyMesh = new THREE.Mesh(bagGeo, body)
  const strap = new THREE.Mesh(strapGeo, trim)
  strap.scale.z = 0.55
  g.add(bodyMesh, strap)

  // 正面的小金色 logo 條
  const logo = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.012, 0.004), metal)
  logo.position.set(0, 0.2, 0.087)
  g.add(logo)

  // 右肩的吊牌：珠鍊 + 皮革吊牌
  for (let i = 0; i < 4; i++) {
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), metal)
    bead.position.set(0.19 + i * 0.008, 0.33 - i * 0.025, 0.06)
    g.add(bead)
  }
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.1, 0.012), trim)
  tag.position.set(0.225, 0.2, 0.065)
  tag.rotation.z = 0.18
  g.add(tag)

  g.traverse((o) => {
    o.castShadow = true
    o.receiveShadow = true
  })
  return g
}

/** 方正的掀蓋斜背包（原點在底部中心，正面朝 +z） */
export const FLAP_BAG = { hx: 0.215, hz: 0.075, bodyH: 0.29, height: 0.39 }

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  s.moveTo(-w / 2 + r, 0)
  s.lineTo(w / 2 - r, 0)
  s.quadraticCurveTo(w / 2, 0, w / 2, r)
  s.lineTo(w / 2, h - r)
  s.quadraticCurveTo(w / 2, h, w / 2 - r, h)
  s.lineTo(-w / 2 + r, h)
  s.quadraticCurveTo(-w / 2, h, -w / 2, h - r)
  s.lineTo(-w / 2, r)
  s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0)
  return s
}

let flapGeos: { body: THREE.ExtrudeGeometry; flap: THREE.ExtrudeGeometry; handle: THREE.TorusGeometry } | null = null

function flapBagGeometry() {
  if (flapGeos) return flapGeos
  const body = new THREE.ExtrudeGeometry(roundedRect(0.39, 0.26, 0.05), {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.012,
    bevelSegments: 4,
    curveSegments: 10,
  })
  body.translate(0, 0.012, -0.05)
  body.computeVertexNormals()

  // 掀蓋：上方方角、下方圓角
  const f = new THREE.Shape()
  const w = 0.41
  const top = 0.285
  const bottom = 0.1
  const r = 0.08
  f.moveTo(-w / 2, top)
  f.lineTo(w / 2, top)
  f.lineTo(w / 2, bottom + r)
  f.quadraticCurveTo(w / 2, bottom, w / 2 - r, bottom)
  f.lineTo(-w / 2 + r, bottom)
  f.quadraticCurveTo(-w / 2, bottom, -w / 2, bottom + r)
  f.closePath()
  const flap = new THREE.ExtrudeGeometry(f, { depth: 0.014, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 10 })
  flap.translate(0, 0, 0.078)

  const handle = new THREE.TorusGeometry(0.1, 0.016, 8, 28, Math.PI)
  flapGeos = { body, flap, handle }
  return flapGeos
}

export function createFlapBag(finish: BagFinish, grain: THREE.Texture): THREE.Group {
  const { body, flap, handle } = flapBagGeometry()
  const colors: Record<Exclude<BagFinish, 'signature'>, string> = {
    chocolate: PALETTE.brooklyn,
    chalk: PALETTE.chalk,
    black: PALETTE.black,
    saddle: PALETTE.saddle,
    blush: PALETTE.blush,
  }
  const trim = leather(finish === 'signature' ? PALETTE.brooklyn : colors[finish], grain, 0.42)
  const bodyMat = finish === 'signature' ? canvasMaterial(3, 5.1) : trim
  const metal = brass()

  const g = new THREE.Group()
  g.add(new THREE.Mesh(body, bodyMat))
  g.add(new THREE.Mesh(flap, trim))
  // 掀蓋折到上面的那一段
  const topFold = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.014, 0.17), trim)
  topFold.position.set(0, 0.286, 0)
  g.add(topFold)

  // 黃銅旋釦
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.035, 0.012), metal)
  plate.position.set(0, 0.125, 0.1)
  g.add(plate)
  const turn = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.006, 6, 16), metal)
  turn.position.set(0, 0.125, 0.108)
  g.add(turn)

  // 短提把
  const h = new THREE.Mesh(handle, trim)
  h.position.set(0, 0.29, 0)
  h.scale.z = 0.6
  g.add(h)
  for (const sx of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.005, 6, 12), metal)
    ring.position.set(sx * 0.1, 0.295, 0)
    g.add(ring)
  }

  g.traverse((o) => {
    o.castShadow = true
    o.receiveShadow = true
  })
  return g
}
