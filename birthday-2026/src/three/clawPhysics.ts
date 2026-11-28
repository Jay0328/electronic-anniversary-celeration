import * as THREE from 'three'
import RAPIER from '@dimforge/rapier3d-compat'

/**
 * 娃娃機的物理世界（Rapier）：
 *  - 固定：地板（出獎口挖空）、四面玻璃、出獎口擋板、出獎口下面的接獎槽
 *  - 獎品：動態剛體（盒子 / 包包都用圓角方塊近似）
 *  - 爪子：head + 6 段爪臂都是 kinematic 剛體，每一幀跟著畫面上的爪子模型走
 *
 * 碰撞群組（membership << 16 | filter）：
 *  - LID 是蓋在出獎口上的隱形蓋子，只擋「不能進洞」的東西（迷你包、第一次被抓的禮盒）
 *  - 被爪子抓住的獎品暫時不跟爪子碰撞（改用關節固定在爪子上），不然爪子和獎品會互相推擠、抖動
 */
export const GROUP = { STATIC: 1, PRIZE: 2, CLAW: 4, LID: 8 }
const groups = (member: number, filter: number) => (member << 16) | filter

export interface Box3D {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface PhysicsPrize {
  obj: THREE.Object3D
  /** 獎品中心相對 obj 原點（底部）的高度 */
  centerOffset: number
  /** 碰撞方塊的半尺寸 */
  half: THREE.Vector3
}

interface Entry {
  prize: PhysicsPrize
  body: RAPIER.RigidBody
  collider: RAPIER.Collider
  /** 正在往下掉（落地時發出咚一聲） */
  airborne: boolean
  blockedByLid: boolean
  /** 直接穿過所有東西往下掉（成功時掉進出獎口，不會卡在擋板上） */
  ghost: boolean
}

let ready: Promise<void> | null = null
export function initPhysics() {
  ready ??= RAPIER.init()
  return ready
}

const tmpV = new THREE.Vector3()
const tmpQ = new THREE.Quaternion()
const tmpS = new THREE.Vector3()

export class ClawPhysics {
  readonly world: RAPIER.World
  private entries = new Map<PhysicsPrize, Entry>()
  private head: RAPIER.RigidBody
  private headCollider: RAPIER.Collider
  private segments: { body: RAPIER.RigidBody; collider: RAPIER.Collider; mesh: THREE.Object3D }[] = []
  private joint: RAPIER.ImpulseJoint | null = null
  private held: Entry | null = null
  onLand?: (prize: PhysicsPrize, speed: number) => void

  constructor(
    inner: { w: number; d: number; h: number },
    chute: Box3D,
    barrierH: number,
    headMesh: THREE.Object3D,
    prongSegments: THREE.Mesh[],
  ) {
    this.world = new RAPIER.World({ x: 0, y: -9.8, z: 0 })
    const { w, d, h } = inner
    const fixed = (hx: number, hy: number, hz: number, x: number, y: number, z: number, member = GROUP.STATIC, filter = 0xffff) => {
      const body = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(x, y, z))
      this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(hx, hy, hz).setFriction(0.7).setRestitution(0.1).setCollisionGroups(groups(member, filter)),
        body,
      )
    }
    const t = 0.2 // 牆、地板的厚度（一半）
    // 地板：挖掉出獎口那一塊（出獎口在左前角）
    const cw = chute.maxX - chute.minX
    fixed((w - cw) / 2, t, d / 2, (chute.maxX + w / 2) / 2, -t, 0)
    fixed(cw / 2, t, (chute.minZ + d / 2) / 2, (chute.minX + chute.maxX) / 2, -t, (-d / 2 + chute.minZ) / 2)
    // 玻璃牆（高一點，東西不會飛出去）
    fixed(t, h, d / 2 + t, -w / 2 - t, h / 2, 0)
    fixed(t, h, d / 2 + t, w / 2 + t, h / 2, 0)
    fixed(w / 2 + t, h, t, 0, h / 2, -d / 2 - t)
    fixed(w / 2 + t, h, t, 0, h / 2, d / 2 + t)
    // 出獎口擋板（壓克力）
    const cz = (chute.minZ + chute.maxZ) / 2
    const cd = chute.maxZ - chute.minZ
    fixed(0.015, barrierH / 2, cd / 2, chute.maxX, barrierH / 2, cz)
    fixed(cw / 2, barrierH / 2, 0.015, (chute.minX + chute.maxX) / 2, barrierH / 2, chute.minZ)
    // 出獎口下面的接獎槽
    fixed(cw / 2, t, cd / 2, (chute.minX + chute.maxX) / 2, -1.6, cz)
    // 隱形蓋子：跟地板一樣高，只有 LID 群組的獎品會被擋住
    fixed(cw / 2, t, cd / 2, (chute.minX + chute.maxX) / 2, -t, cz, GROUP.LID, GROUP.PRIZE)

    // 爪子：kinematic，每幀跟著模型走
    const clawGroups = groups(GROUP.CLAW, GROUP.PRIZE)
    this.head = this.world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased())
    this.headCollider = this.world.createCollider(RAPIER.ColliderDesc.cylinder(0.07, 0.13).setCollisionGroups(clawGroups).setFriction(0.9), this.head)
    for (const mesh of prongSegments) {
      const geo = mesh.geometry as THREE.BoxGeometry
      const p = geo.parameters
      const body = this.world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased())
      // 碰撞體比模型稍微厚一點，接觸比較穩
      const collider = this.world.createCollider(
        RAPIER.ColliderDesc.cuboid(p.width / 2 + 0.008, p.height / 2, p.depth / 2 + 0.008).setCollisionGroups(clawGroups).setFriction(1.2),
        body,
      )
      this.segments.push({ body, collider, mesh })
    }
    this.syncClaw(headMesh, true)
  }

  addPrize(prize: PhysicsPrize, { blockedByLid = true } = {}) {
    const o = prize.obj
    const center = tmpV.set(0, prize.centerOffset, 0).applyQuaternion(o.quaternion).add(o.position)
    const body = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(center.x, center.y, center.z)
        .setRotation({ x: o.quaternion.x, y: o.quaternion.y, z: o.quaternion.z, w: o.quaternion.w })
        .setLinearDamping(0.15)
        .setAngularDamping(0.35)
        .setCcdEnabled(true),
    )
    const { x, y, z } = prize.half
    const r = Math.min(0.025, x * 0.3, y * 0.3, z * 0.3)
    const collider = this.world.createCollider(
      RAPIER.ColliderDesc.roundCuboid(x - r, y - r, z - r, r).setDensity(1).setFriction(0.75).setRestitution(0.12),
      body,
    )
    const entry: Entry = { prize, body, collider, airborne: false, blockedByLid, ghost: false }
    this.entries.set(prize, entry)
    this.applyGroups(entry)
  }

  /** 這個獎品能不能掉進出獎口（false = 出獎口對它來說是蓋著的） */
  setBlockedByLid(prize: PhysicsPrize, blocked: boolean) {
    const e = this.entries.get(prize)
    if (!e) return
    e.blockedByLid = blocked
    this.applyGroups(e)
  }

  private applyGroups(e: Entry) {
    if (e.ghost) {
      e.collider.setCollisionGroups(groups(GROUP.PRIZE, 0))
      return
    }
    let filter = GROUP.STATIC | GROUP.PRIZE
    if (this.held !== e) filter |= GROUP.CLAW
    if (e.blockedByLid) filter |= GROUP.LID
    e.collider.setCollisionGroups(groups(GROUP.PRIZE, filter))
  }

  remove(prize: PhysicsPrize) {
    const e = this.entries.get(prize)
    if (!e) return
    if (this.held === e) this.detach()
    this.world.removeRigidBody(e.body)
    this.entries.delete(prize)
  }

  /** 爪子模型 → kinematic 剛體 */
  syncClaw(headMesh: THREE.Object3D, teleport = false) {
    const put = (body: RAPIER.RigidBody, obj: THREE.Object3D) => {
      obj.matrixWorld.decompose(tmpV, tmpQ, tmpS)
      const p = { x: tmpV.x, y: tmpV.y, z: tmpV.z }
      const q = { x: tmpQ.x, y: tmpQ.y, z: tmpQ.z, w: tmpQ.w }
      if (teleport) {
        body.setTranslation(p, true)
        body.setRotation(q, true)
      } else {
        body.setNextKinematicTranslation(p)
        body.setNextKinematicRotation(q)
      }
    }
    put(this.head, headMesh)
    for (const s of this.segments) put(s.body, s.mesh)
  }

  step(dt: number) {
    this.world.timestep = Math.min(Math.max(dt, 1 / 120), 1 / 30)
    this.world.step()
    // 剛體 → 獎品模型
    for (const e of this.entries.values()) {
      const t = e.body.translation()
      const r = e.body.rotation()
      const o = e.prize.obj
      o.quaternion.set(r.x, r.y, r.z, r.w)
      o.position.set(t.x, t.y, t.z).sub(tmpV.set(0, e.prize.centerOffset, 0).applyQuaternion(o.quaternion))
      const vy = e.body.linvel().y
      if (vy < -1.3) e.airborne = true
      else if (e.airborne && vy > -0.3) {
        e.airborne = false
        this.onLand?.(e.prize, -vy)
      }
    }
  }

  /** 第 i 段爪臂現在碰到哪些獎品 */
  touching(segment: number): PhysicsPrize[] {
    const out: PhysicsPrize[] = []
    const c = this.segments[segment].collider
    for (const e of this.entries.values()) {
      let hit = false
      this.world.contactPair(c, e.collider, (m) => {
        for (let i = 0; i < m.numContacts(); i++) if (m.contactDist(i) < 0.012) hit = true
      })
      if (hit) out.push(e.prize)
    }
    return out
  }

  /** 爪子頭底下有沒有頂到東西 */
  headTouching(): boolean {
    let hit = false
    for (const e of this.entries.values()) {
      this.world.contactPair(this.headCollider, e.collider, (m) => {
        for (let i = 0; i < m.numContacts(); i++) if (m.contactDist(i) < 0.01) hit = true
      })
    }
    return hit
  }

  /** 世界座標的點 → 剛體的本地座標 */
  private localPoint(body: RAPIER.RigidBody, world: THREE.Vector3) {
    const t = body.translation()
    const r = body.rotation()
    const v = world.clone().sub(new THREE.Vector3(t.x, t.y, t.z)).applyQuaternion(new THREE.Quaternion(r.x, r.y, r.z, r.w).invert())
    return { x: v.x, y: v.y, z: v.z }
  }

  /** 夾住：獎品維持夾到當下的姿勢，牢牢跟著爪子走 */
  attach(prize: PhysicsPrize) {
    const e = this.entries.get(prize)
    if (!e) return
    this.detach()
    const ht = this.head.translation()
    const hr = this.head.rotation()
    const hqi = new THREE.Quaternion(hr.x, hr.y, hr.z, hr.w).invert()
    const bt = e.body.translation()
    const br = e.body.rotation()
    const a1 = new THREE.Vector3(bt.x - ht.x, bt.y - ht.y, bt.z - ht.z).applyQuaternion(hqi)
    const f1 = hqi.multiply(new THREE.Quaternion(br.x, br.y, br.z, br.w))
    this.joint = this.world.createImpulseJoint(
      RAPIER.JointData.fixed({ x: a1.x, y: a1.y, z: a1.z }, { x: f1.x, y: f1.y, z: f1.z, w: f1.w }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0, w: 1 }),
      this.head,
      e.body,
      true,
    )
    this.held = e
    this.applyGroups(e)
  }

  /**
   * 沒夾牢：其他爪子先滑開，獎品只剩一個點（某根爪尖）掛著，
   * 會繞著那一點往下翻、晃一下，接著再 detach() 就整個掉下去
   */
  loosen(pivotWorld: THREE.Vector3) {
    const e = this.held
    if (!e) return
    if (this.joint) this.world.removeImpulseJoint(this.joint, true)
    this.joint = this.world.createImpulseJoint(
      RAPIER.JointData.spherical(this.localPoint(this.head, pivotWorld), this.localPoint(e.body, pivotWorld)),
      this.head,
      e.body,
      true,
    )
    e.body.wakeUp()
  }

  /** 成功：放開並讓它直接掉進出獎口（爪子已經在洞口正上方，不會撞到旁邊的東西） */
  dropIntoChute() {
    const e = this.held
    if (!e) return
    e.ghost = true
    this.detach()
    this.applyGroups(e)
  }

  /** 放開：拿掉關節，獎品帶著當下的速度自由落下 */
  detach() {
    const e = this.held
    if (this.joint) this.world.removeImpulseJoint(this.joint, true)
    this.joint = null
    this.held = null
    if (e) {
      e.body.wakeUp()
      // 爪子先張開一點再恢復碰撞，不然重疊的地方會把獎品彈飛
      setTimeout(() => this.applyGroups(e), 250)
    }
  }

  get holding(): PhysicsPrize | null {
    return this.held?.prize ?? null
  }

  /** 所有獎品都停下來了 */
  settled(): boolean {
    for (const e of this.entries.values()) {
      if (e.body.isSleeping()) continue
      const v = e.body.linvel()
      const w = e.body.angvel()
      if (Math.hypot(v.x, v.y, v.z) > 0.05 || Math.hypot(w.x, w.y, w.z) > 0.2) return false
    }
    return true
  }

  centerOf(prize: PhysicsPrize) {
    const e = this.entries.get(prize)
    const t = e?.body.translation()
    return t ? new THREE.Vector3(t.x, t.y, t.z) : null
  }

  dispose() {
    this.world.free()
  }
}
