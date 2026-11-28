import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Tweener, ease, lerp, clamp } from './tween'
import { createGiftBox } from './giftBox'
import { PALETTE, SERIF_EN, brass, fillWide, canvasMaterial, leather, makeGrainTexture, whenFontsReady } from './materials'
import { FLAP_BAG, MINI_BAG, createFlapBag, createMiniBag, type BagFinish } from './prizes'
import { sfx } from '@/utils/sfx'
import { content } from '@/content'
import type { ClawPhysics, PhysicsPrize } from './clawPhysics'

// ---- 機台尺寸（場景單位） ----
const W = 3.2 // 內部寬 (x)
const D = 2.6 // 內部深 (z)
const H = 3.4 // 內部高 (y)
const CARRIAGE_Y = H - 0.12
const CABLE_TOP = CARRIAGE_Y - 0.08
const REST_CABLE = 0.5
const HOME = { x: -1.15, z: 0.85 } // 出獎口正上方
const BOUNDS = { minX: -1.35, maxX: 1.35, minZ: -1.0, maxZ: 1.0 }
const CHUTE = { minX: -W / 2, maxX: -0.7, minZ: 0.4, maxZ: D / 2 }
const MOVE_SPEED = 1.15
const GRAVITY = 9.8

// ---- 爪子幾何 ----
const PRONG_YAWS = [0, 1, 2].map((i) => (i * Math.PI * 2) / 3 + Math.PI / 6)
const CLAW_OPEN = 1.15
const CLAW_CLOSED = 0.08
/** 爪尖離中心的水平距離（hinge 角度 theta 的函數） */
const tipReach = (theta: number) => 0.09 + 0.3 * Math.sin(theta) + 0.2 * Math.sin(theta - 0.75)
/** 反推：爪尖要伸到距離 d，hinge 要開幾度 */
function angleForReach(d: number) {
  let lo = 0
  let hi = 1.4
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2
    if (tipReach(mid) < d) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

// ---- 劇本：第幾次之後才會成功、爪子會偷偷幫忙的範圍 ----
const WIN_FROM_ATTEMPT = 3
function helpRadius(attempt: number) {
  if (attempt >= 6) return 99 // 第 6 次起，不管在哪都自動對準
  if (attempt >= 4) return 0.9
  if (attempt >= WIN_FROM_ATTEMPT) return 0.55
  return 0
}

// ---- 招牌文案（仿精品包款命名：她的包是 BROOKLYN 28，這台機器是 ANGIE 31） ----
const SIGN = { title: 'ANGIE 31', subtitle: 'EST. 1995  ·  LIMITED EDITION' }

// ---- 視角預設 ----
const VIEWS = [
  { name: 'FRONT', yaw: 0, pitch: 0.4 },
  { name: 'SIDE', yaw: Math.PI / 2, pitch: 0.35 },
  { name: 'TOP', yaw: 0, pitch: 1.42 },
]

interface Prize {
  obj: THREE.Object3D
  /** 停在地上時 obj.position.y */
  restY: number
  /** 獎品中心相對 obj 原點的高度 */
  centerOffset: number
  /** 抓住時爪子 hub 在獎品中心上方多少 */
  grabOffset: number
  shape: 'sphere' | 'box'
  /** sphere: 半徑；box: x 方向半寬 */
  size: number
  /** box: z 方向半寬（沒給就等於 size） */
  depth?: number
  /** 互相推開時用的水平半徑 */
  radius: number
  isGift: boolean
  /** 物理模式：碰撞方塊的半尺寸 */
  half: THREE.Vector3
}

/** 被爪子夾著的獎品：像鐘擺一樣晃、會慢慢滑下去 */
interface Grip {
  prize: Prize
  baseQuat: THREE.Quaternion
  slip: number
  slipTarget: number
  tx: number // 繞 x 軸傾斜
  tz: number // 繞 z 軸傾斜
  vx: number
  vz: number
  bx: number // 沒夾正造成的歪斜（平衡點）
  bz: number
}

interface Falling {
  prize: Prize
  vel: THREE.Vector3
  spin: THREE.Vector3
  bounces: number
  intoChute: boolean
}

export type ClawEvent =
  | { type: 'message'; text: string; tone: 'info' | 'fail' | 'win' }
  | { type: 'busy'; busy: boolean }
  | { type: 'attempt'; count: number }
  | { type: 'won' }

type Plan = 'win' | 'slipRise' | 'slipTravel'

const tmpV = new THREE.Vector3()
const tmpQ = new THREE.Quaternion()
const tmpE = new THREE.Euler()

export class ClawMachineScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
  private clock = new THREE.Clock()
  private tweener = new Tweener()
  private raf = 0
  private resizeObserver: ResizeObserver
  private disposed = false

  // 鏡頭
  private camTarget = new THREE.Vector3(0, 1.55, 0)
  private camDist = 0
  private tanV = Math.tan(THREE.MathUtils.degToRad(21))
  private tanH = Math.tan(THREE.MathUtils.degToRad(21))
  private yaw = VIEWS[0].yaw
  private pitch = VIEWS[0].pitch
  private viewIndex = 0
  private drag: { x: number; y: number; id: number } | null = null
  private roofParts: THREE.Object3D[] = []

  // 爪子
  private x = HOME.x
  private z = HOME.z
  private moveX = 0
  private moveZ = 0
  private velX = 0
  private velZ = 0
  private cableLen = REST_CABLE
  private prongs = [CLAW_CLOSED, CLAW_CLOSED, CLAW_CLOSED]
  private carriage = new THREE.Group()
  private bridge!: THREE.Mesh
  private cable!: THREE.Mesh
  private head = new THREE.Group()
  private hinges: THREE.Group[] = []
  /** 每根爪子的上下兩段（物理模式的碰撞體跟著它們走） */
  private prongSegments: THREE.Mesh[] = []
  /** 物理模式（content.clawPhysics）；初始化失敗就退回劇本模式 */
  private physics: ClawPhysics | null = null
  private giftInChute = false
  private hub = new THREE.Vector3()
  private prevHub = new THREE.Vector3()
  private hubVel = new THREE.Vector3()
  private prevHubVel = new THREE.Vector3()

  // 瞄準輔助
  private ring!: THREE.Group
  private laser!: THREE.Mesh
  private raycaster = new THREE.Raycaster()

  private grain = makeGrainTexture()
  private prizes: Prize[] = []
  private gift!: Prize
  private marker!: THREE.Mesh
  private bulbs: THREE.Mesh[] = []
  private grip: Grip | null = null
  private falling: Falling[] = []
  private settling = 0
  private busy = false
  private attempts = 0
  private giftFails = 0
  private elapsed = 0

  constructor(
    private container: HTMLElement,
    private emit: (e: ClawEvent) => void,
  ) {
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.touchAction = 'none'
    container.appendChild(renderer.domElement)
    this.renderer = renderer

    const pmrem = new THREE.PMREMGenerator(renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.55
    pmrem.dispose()
    this.scene.background = new THREE.Color('#1c110c')

    this.buildLights()
    this.buildMachine()
    this.buildClaw()
    this.buildAimAid()
    this.buildPrizes()

    if (content.clawPhysics) this.setupPhysics()

    this.bindDrag()
    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    this.resize()
    this.loop()
  }

  // ================= 公開 API =================

  /** 以「畫面」為準的方向：dx -1 左 / 1 右；dz -1 往前（遠離鏡頭）/ 1 往後 */
  setMove(dx: number, dz: number) {
    this.moveX = dx
    this.moveZ = dz
  }

  /** 切換到下一個預設視角，回傳視角名稱 */
  cycleView(): string {
    this.viewIndex = (this.viewIndex + 1) % VIEWS.length
    const v = VIEWS[this.viewIndex]
    const fromYaw = this.yaw
    const fromPitch = this.pitch
    // 走最短的旋轉方向
    let dy = (v.yaw - fromYaw) % (Math.PI * 2)
    if (dy > Math.PI) dy -= Math.PI * 2
    if (dy < -Math.PI) dy += Math.PI * 2
    void this.tweener.tween(0.6, (k) => {
      this.yaw = fromYaw + dy * k
      this.pitch = lerp(fromPitch, v.pitch, k)
    })
    return v.name
  }

  get viewName() {
    return VIEWS[this.viewIndex].name
  }

  async grab() {
    if (this.busy || this.disposed) return
    if (this.physics) return this.grabPhysics()
    this.setBusy(true)
    this.attempts++
    this.emit({ type: 'attempt', count: this.attempts })
    const t = this.tweener

    // 1. 選定目標（劇本：第 3 次起爪子會偷偷往禮盒靠）
    let target = this.findPrizeNear(this.x, this.z, 0.33)
    const dGift = Math.hypot(this.gift.obj.position.x - this.x, this.gift.obj.position.z - this.z)
    if (this.gift.obj.visible && !this.isFalling(this.gift) && dGift < helpRadius(this.attempts)) target = this.gift
    const isGift = target === this.gift
    const success = isGift && this.attempts >= WIN_FROM_ATTEMPT
    // 失敗劇本：第一次上升時就滑掉，第二次撐到半路才掉（比較痛）；扭蛋一律上升時滑掉
    const plan: Plan | null = !target ? null : success ? 'win' : !isGift || this.giftFails === 0 ? 'slipRise' : 'slipTravel'

    // 2. 張開、下降
    sfx.drop()
    await t.tween(0.3, (k) => this.setProngs(lerp(CLAW_CLOSED, CLAW_OPEN, k)))
    const startX = this.x
    const startZ = this.z
    const tx = target ? target.obj.position.x : this.x
    const tz = target ? target.obj.position.z : this.z
    const hubY = target ? target.restY + target.centerOffset + target.grabOffset : 0.62
    const downCable = CABLE_TOP - hubY
    await t.tween(0.5 + (downCable - REST_CABLE) * 0.55, (k) => {
      this.cableLen = lerp(REST_CABLE, downCable, k)
      this.x = lerp(startX, tx, k)
      this.z = lerp(startZ, tz, k)
    })

    // 3. 夾：三根爪子各自夾到碰到獎品為止
    sfx.clamp()
    const holds = target ? this.holdAngles(target) : PRONG_YAWS.map(() => CLAW_CLOSED)
    await t.tween(0.35, (k) => holds.forEach((h, i) => (this.prongs[i] = lerp(CLAW_OPEN, h, k))))
    if (target) {
      const tilt = plan === 'win' ? 0.04 : plan === 'slipTravel' ? 0.1 : 0.2
      this.grip = this.makeGrip(target, tilt)
    }
    await t.wait(0.3)

    // 4. 上升
    const ev = new Set<string>()
    const once = (key: string, cond: boolean, fn: () => void) => {
      if (cond && !ev.has(key)) {
        ev.add(key)
        fn()
      }
    }
    await t.tween(1.15, (k) => {
      this.cableLen = lerp(downCable, REST_CABLE, k)
      if (plan === 'slipRise') {
        once('jolt1', k > 0.12, () => this.jolt(0.035, 0.9))
        once('jolt2', k > 0.38, () => {
          this.jolt(0.04, 1.4)
          this.loosen(0.1, 0.35)
        })
        once('drop', k > 0.6, () => this.release())
      }
      if (plan === 'slipTravel') once('jolt1', k > 0.85, () => this.jolt(0.02, 0.5))
    })

    // 5. 回到出獎口
    const rx = this.x
    const rz = this.z
    const dist = Math.hypot(HOME.x - rx, HOME.z - rz)
    await t.tween(0.5 + dist * 0.55, (k) => {
      this.x = lerp(rx, HOME.x, k)
      this.z = lerp(rz, HOME.z, k)
      if (plan === 'slipTravel') {
        once('jolt2', k > 0.22, () => {
          this.jolt(0.035, 1.2)
          this.loosen(0.07, 0.3)
        })
        once('jolt3', k > 0.4, () => this.jolt(0.03, 1.0))
        once('drop', k > 0.52, () => this.release())
      }
    })
    if (this.grip && plan !== 'win') this.release() // 保險

    // 6. 張開爪子（成功的話禮盒掉進出獎口）
    const from = [...this.prongs]
    await t.tween(0.3, (k) => from.forEach((a, i) => (this.prongs[i] = lerp(a, CLAW_OPEN, k))))
    if (this.grip) {
      this.release(true)
      await t.wait(0.6)
    }
    await t.tween(0.3, (k) => this.setProngs(lerp(CLAW_OPEN, CLAW_CLOSED, k)))

    // 7. 結果
    if (success) {
      sfx.win()
      this.emit({ type: 'message', text: content.script.win, tone: 'win' })
      await t.wait(0.6)
      this.emit({ type: 'won' })
      return // 保持 busy，不能再玩
    }

    sfx.fail()
    // 沒抓到不跳任何文字，只有音效
    if (isGift) this.giftFails++
    // 等掉下去的獎品停好再讓她玩
    while ((this.falling.length || this.settling) && !this.disposed) await t.wait(0.1)
    this.setBusy(false)
  }

  // ================= 物理模式 =================

  private setupPhysics() {
    this.setBusy(true) // 物理引擎載入完之前先不能玩
    // 物理引擎（含 WASM）另外打包，開場畫面時就在背景下載
    import('./clawPhysics')
      .then(async ({ ClawPhysics, initPhysics }) => {
        await initPhysics()
        if (this.disposed) return
        this.head.updateMatrixWorld(true)
        const ph = new ClawPhysics({ w: W, d: D, h: H }, CHUTE, 0.35, this.head, this.prongSegments)
        // 每個獎品都蓋著出獎口（掉不進去）；禮盒要先失敗過一次才打開
        for (const p of this.prizes) ph.addPrize(p as PhysicsPrize, { blockedByLid: true })
        ph.onLand = (_p, speed) => {
          if (speed > 1.5) sfx.thud()
        }
        this.physics = ph
        this.setBusy(false)
      })
      .catch(() => this.setBusy(false)) // 載入失敗：退回劇本模式
  }

  /** 禮盒掉進出獎口了（保持 busy，不能再玩） */
  private async celebrate() {
    this.setBusy(true)
    sfx.win()
    this.emit({ type: 'message', text: content.script.win, tone: 'win' })
    await this.tweener.wait(0.6)
    this.emit({ type: 'won' })
  }

  /** 爪子下降時 hub 要停在多高：底下最高的獎品頂端再上去一點 */
  private descentHubY(x: number, z: number) {
    let top = 0
    const box = new THREE.Box3()
    for (const p of this.prizes) {
      if (!p.obj.visible) continue
      box.setFromObject(p.obj)
      const r = 0.16
      if (x > box.min.x - r && x < box.max.x + r && z > box.min.z - r && z < box.max.z + r) top = Math.max(top, box.max.y)
    }
    return Math.max(0.58, top + 0.1)
  }

  /**
   * 真實物理版的一次夾取：
   *  - 爪子張開、下降到獎品上方，三根爪子各自夾到「碰到東西」為止
   *  - 至少兩根爪子碰到同一個獎品才算夾到（用關節吊在爪子上，會自然晃動）
   *  - 規則：迷你包最遠只能帶到出獎口附近就一定會掉；禮盒第一次一定會在半路滑掉，之後才抓得起來
   */
  private async grabPhysics() {
    const ph = this.physics!
    this.setBusy(true)
    this.attempts++
    this.emit({ type: 'attempt', count: this.attempts })
    const t = this.tweener

    // 1. 爪子偷偷幫忙：離禮盒夠近就對準禮盒中心（範圍隨次數變大）
    let tx = this.x
    let tz = this.z
    const gc = this.gift.obj.visible ? ph.centerOf(this.gift) : null
    if (gc && Math.hypot(gc.x - this.x, gc.z - this.z) < helpRadius(this.attempts)) {
      tx = gc.x
      tz = gc.z
    }

    // 2. 張開、下降
    sfx.drop()
    await t.tween(0.3, (k) => this.setProngs(lerp(CLAW_CLOSED, CLAW_OPEN, k)))
    const hubY = this.descentHubY(tx, tz)
    const downCable = CABLE_TOP - hubY
    const sx = this.x
    const sz = this.z
    await t.tween(0.5 + (downCable - REST_CABLE) * 0.55, (k) => {
      this.cableLen = lerp(REST_CABLE, downCable, k)
      this.x = lerp(sx, tx, k)
      this.z = lerp(sz, tz, k)
    })

    // 3. 夾：每根爪子各自收，碰到東西就停
    sfx.clamp()
    const stopped = [false, false, false]
    const touched: PhysicsPrize[][] = [[], [], []]
    await t.tween(
      0.6,
      (k) => {
        for (let i = 0; i < 3; i++) {
          if (stopped[i]) continue
          const hits = [...ph.touching(i * 2), ...ph.touching(i * 2 + 1)]
          if (hits.length) {
            stopped[i] = true
            touched[i] = hits
          } else this.prongs[i] = lerp(CLAW_OPEN, CLAW_CLOSED, k)
        }
      },
      ease.linear,
    )
    // 夾到了沒：兩根以上爪子碰到同一個獎品，或爪子碰到它、而且它就在爪子正中間
    let grabbed: Prize | null = null
    let bestD = Infinity
    for (const p of this.prizes) {
      if (!p.obj.visible) continue
      const c = ph.centerOf(p as PhysicsPrize)
      if (!c) continue
      const n = touched.filter((list) => list.includes(p as PhysicsPrize)).length
      const d = Math.hypot(c.x - this.x, c.z - this.z)
      const ok = (n >= 2 && d < Math.max(p.half.x, p.half.z) + 0.12) || (n >= 1 && d < Math.min(p.half.x, p.half.z) + 0.08)
      if (ok && d < bestD) {
        bestD = d
        grabbed = p
      }
    }
    // 只有擦到邊：還是會帶起來一點點，但上升沒多久就滑掉
    let weak = false
    if (!grabbed) {
      for (const p of this.prizes) {
        const c = p.obj.visible ? ph.centerOf(p as PhysicsPrize) : null
        if (!c || !touched.some((list) => list.includes(p as PhysicsPrize))) continue
        const d = Math.hypot(c.x - this.x, c.z - this.z)
        if (d < Math.max(p.half.x, p.half.z) + 0.15 && d < bestD) {
          bestD = d
          grabbed = p
          weak = true
        }
      }
    }
    if (grabbed) {
      // 再夾緊一點點
      const base = [...this.prongs]
      await t.tween(0.12, (k) => base.forEach((a, i) => (this.prongs[i] = stopped[i] ? a - 0.03 * k : a)))
      ph.attach(grabbed as PhysicsPrize)
    }
    await t.wait(0.3)

    // 4. 規則：這次在哪裡沒夾牢（爪子本身不會張開，只是獎品自己從爪子上滑掉）
    const isGift = grabbed === this.gift
    const willWin = isGift && this.giftFails > 0
    const rx = this.x
    const rz = this.z
    const travelT = 0.6 + Math.hypot(HOME.x - rx, HOME.z - rz) * 0.6
    const nearChute = (x: number, z: number) => x < CHUTE.maxX + 0.75 && z > CHUTE.minZ - 0.75
    // 搬運路線上第一次靠近出獎口的時間點（u = 0~1）：最晚要在那之前就完全掉下去
    let uNear = 1
    for (let u = 0; u <= 1; u += 0.01) {
      const k = ease.inOut(u)
      if (nearChute(lerp(rx, HOME.x, k), lerp(rz, HOME.z, k))) {
        uNear = u
        break
      }
    }
    const SLIP_TIME = 0.6 // 從開始滑到完全掉下去
    // 'top' = 升到頂、爪子頓一下的時候；'travel' = 搬運途中（u 是那一段的進度）
    let slipAt: { phase: 'rise' | 'top' | 'travel'; u: number } | null = null
    if (weak && grabbed !== this.gift) slipAt = { phase: 'rise', u: 0.12 + Math.random() * 0.2 }
    else if (grabbed && !willWin) {
      const lo = 0.12
      const hi = Math.min(isGift ? 0.45 : 0.75, uNear - SLIP_TIME / travelT)
      slipAt = hi > lo && Math.random() < 0.6 ? { phase: 'travel', u: lo + Math.random() * (hi - lo) } : { phase: 'top', u: 0 }
    }
    let slipping = false
    const slip = () => {
      if (slipping || !ph.holding) return
      slipping = true
      // 只剩其中一根爪尖勾著：獎品繞著那一點翻下去、晃一下，然後掉下去
      const tip = this.prongSegments[Math.floor(Math.random() * 3) * 2 + 1].localToWorld(new THREE.Vector3(0, -0.1, 0))
      ph.loosen(tip)
      sfx.slip()
      void t.wait(0.3 + Math.random() * 0.2).then(() => {
        if (ph.holding) ph.detach()
      })
    }

    // 5. 上升，到頂時爪子會頓一下
    await t.tween(1.2, (k) => {
      this.cableLen = lerp(downCable, REST_CABLE, k)
      if (slipAt?.phase === 'rise' && k > slipAt.u) slip()
    })
    await t.tween(
      0.4,
      (k) => {
        this.cableLen = REST_CABLE + Math.sin(k * Math.PI * 2) * 0.03 * (1 - k)
        if (slipAt?.phase === 'top' && k > 0.15) slip()
      },
      ease.linear,
    )
    // 掉下去之前先不要開始移動
    while (slipping && ph.holding) await t.wait(0.05)

    // 6. 回到出獎口
    await t.tween(
      travelT,
      (u) => {
        const k = ease.inOut(u)
        this.x = lerp(rx, HOME.x, k)
        this.z = lerp(rz, HOME.z, k)
        if (slipAt?.phase === 'travel' && u > slipAt.u) slip()
        // 保險：不能進洞的獎品，到出獎口附近還沒掉就一定要掉（出獎口上也有隱形蓋子擋著）
        if (!willWin && nearChute(this.x, this.z)) slip()
      },
      ease.linear,
    )

    // 7. 張開爪子：禮盒（第二次以後）掉進出獎口
    const from = [...this.prongs]
    if (ph.holding) {
      if (willWin) ph.dropIntoChute()
      else ph.detach()
    }
    await t.tween(0.3, (k) => from.forEach((a, i) => (this.prongs[i] = lerp(a, CLAW_OPEN, k))))
    if (willWin) for (let i = 0; i < 30 && !this.giftInChute; i++) await t.wait(0.1)
    await t.tween(0.3, (k) => this.setProngs(lerp(CLAW_OPEN, CLAW_CLOSED, k)))

    if (this.giftInChute) return this.celebrate()

    sfx.fail()
    // 等掉下來的獎品停好再讓她玩
    for (let i = 0; i < 40 && !ph.settled(); i++) await t.wait(0.1)
    if (isGift && this.giftFails === 0) {
      this.giftFails++
      // 失敗過一次了：之後禮盒可以掉進出獎口
      ph.setBlockedByLid(this.gift as PhysicsPrize, false)
    }
    this.setBusy(false)
  }

  dispose() {
    this.disposed = true
    this.physics?.dispose()
    cancelAnimationFrame(this.raf)
    this.resizeObserver.disconnect()
    this.scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const mat = mesh.material
      const mats = Array.isArray(mat) ? mat : mat ? [mat] : []
      mats.forEach((m) => {
        const sm = m as THREE.MeshStandardMaterial
        sm.map?.dispose()
        sm.emissiveMap?.dispose()
        sm.bumpMap?.dispose()
        m.dispose()
      })
    })
    this.scene.environment?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }

  // ================= 夾取 / 掉落 =================

  private setBusy(b: boolean) {
    this.busy = b
    this.emit({ type: 'busy', busy: b })
  }

  private setProngs(a: number) {
    this.prongs.fill(a)
  }

  private isFalling(p: Prize) {
    return this.falling.some((f) => f.prize === p)
  }

  private findPrizeNear(x: number, z: number, radius: number): Prize | null {
    let best: Prize | null = null
    let bestD = radius
    for (const p of this.prizes) {
      if (!p.obj.visible || this.isFalling(p)) continue
      const d = Math.hypot(p.obj.position.x - x, p.obj.position.z - z)
      if (d < bestD) {
        best = p
        bestD = d
      }
    }
    return best
  }

  /** 每根爪子夾到碰到獎品表面時的角度 */
  private holdAngles(p: Prize): number[] {
    if (p.shape === 'sphere') return PRONG_YAWS.map(() => angleForReach(p.size * 0.82))
    const ry = tmpE.setFromQuaternion(p.obj.quaternion, 'YXZ').y
    return PRONG_YAWS.map((a) => {
      // 爪子方向（世界座標）轉到盒子的本地座標
      const dx = Math.cos(a)
      const dz = -Math.sin(a)
      const lx = dx * Math.cos(ry) - dz * Math.sin(ry)
      const lz = dx * Math.sin(ry) + dz * Math.cos(ry)
      const hz = p.depth ?? p.size
      const reach = 1 / Math.max(Math.abs(lx) / p.size, Math.abs(lz) / hz)
      return angleForReach(reach + 0.015)
    })
  }

  private makeGrip(p: Prize, tilt: number): Grip {
    const dir = Math.random() * Math.PI * 2
    return {
      prize: p,
      baseQuat: p.obj.quaternion.clone(),
      slip: 0,
      slipTarget: 0,
      tx: 0,
      tz: 0,
      vx: 0,
      vz: 0,
      bx: Math.cos(dir) * tilt,
      bz: Math.sin(dir) * tilt,
    }
  }

  /** 獎品往下滑一小段 + 晃一下（「喀」） */
  private jolt(slip: number, kick: number) {
    const g = this.grip
    if (!g) return
    g.slipTarget += slip
    const len = Math.hypot(g.bx, g.bz) || 1
    g.vx += (g.bx / len) * kick
    g.vz += (g.bz / len) * kick
    g.bx *= 1.35
    g.bz *= 1.35
    sfx.jolt()
    // 爪子也抖一下
    const base = [...this.prongs]
    void this.tweener.tween(0.18, (k) => base.forEach((a, i) => (this.prongs[i] = a + Math.sin(k * Math.PI) * 0.06)), ease.linear)
  }

  /** 爪子慢慢沒力，鬆開一點 */
  private loosen(amount: number, dur: number) {
    const base = [...this.prongs]
    void this.tweener.tween(dur, (k) => base.forEach((a, i) => (this.prongs[i] = a + amount * k)))
  }

  /** 放開獎品，帶著當下的速度與旋轉自由落下 */
  private release(intoChute = false) {
    const g = this.grip
    if (!g) return
    this.grip = null
    const L = g.prize.grabOffset + g.slip
    const vel = this.hubVel.clone()
    vel.x += L * Math.cos(g.tz) * g.vz * 0.6
    vel.z += -L * Math.cos(g.tx) * g.vx * 0.6
    const spin = new THREE.Vector3(g.vx * 0.8 + (Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 3, g.vz * 0.8 + (Math.random() - 0.5) * 2.5)
    if (intoChute) spin.multiplyScalar(0.3)
    this.falling.push({ prize: g.prize, vel, spin, bounces: 0, intoChute })
    if (!intoChute) {
      sfx.slip()
      const base = [...this.prongs]
      void this.tweener.tween(0.2, (k) => base.forEach((a, i) => (this.prongs[i] = a + 0.18 * k)), ease.out)
    }
  }

  private updateGrip(dt: number) {
    const g = this.grip
    if (!g || dt <= 0) return
    const L = g.prize.grabOffset + g.slip
    const w2 = GRAVITY / L
    const ax = clamp((this.hubVel.x - this.prevHubVel.x) / dt, -20, 20)
    const az = clamp((this.hubVel.z - this.prevHubVel.z) / dt, -20, 20)
    // 鐘擺：回到歪斜平衡點 + 阻尼 + 爪子加速度造成的慣性
    g.vz += (-w2 * (g.tz - g.bz) - 2.2 * g.vz - (ax * 0.6) / L) * dt
    g.vx += (-w2 * (g.tx - g.bx) - 2.2 * g.vx + (az * 0.6) / L) * dt
    g.tz = clamp(g.tz + g.vz * dt, -0.55, 0.55)
    g.tx = clamp(g.tx + g.vx * dt, -0.55, 0.55)
    g.slip = lerp(g.slip, g.slipTarget, 1 - Math.exp(-dt * 18))
    this.placeGripped()
  }

  private placeGripped() {
    const g = this.grip
    if (!g) return
    const p = g.prize
    const L = p.grabOffset + g.slip
    tmpQ.setFromEuler(tmpE.set(g.tx, 0, g.tz))
    const center = tmpV.set(0, -L, 0).applyQuaternion(tmpQ).add(this.hub)
    p.obj.position.copy(center).add(new THREE.Vector3(0, -p.centerOffset, 0).applyQuaternion(tmpQ))
    p.obj.quaternion.copy(tmpQ).multiply(g.baseQuat)
  }

  private updateFalling(dt: number) {
    for (const f of [...this.falling]) {
      const p = f.prize
      const pos = p.obj.position
      f.vel.y -= GRAVITY * dt
      pos.addScaledVector(f.vel, dt)
      p.obj.quaternion.multiply(tmpQ.setFromEuler(tmpE.set(f.spin.x * dt, f.spin.y * dt, f.spin.z * dt)))

      if (f.intoChute) {
        if (pos.y < -1.4) {
          p.obj.visible = false
          this.falling.splice(this.falling.indexOf(f), 1)
        }
        continue
      }

      // 撞玻璃牆
      const r = p.radius
      if (pos.x < -W / 2 + r) {
        pos.x = -W / 2 + r
        f.vel.x = Math.abs(f.vel.x) * 0.4
      }
      if (pos.x > W / 2 - r) {
        pos.x = W / 2 - r
        f.vel.x = -Math.abs(f.vel.x) * 0.4
      }
      if (pos.z < -D / 2 + r) {
        pos.z = -D / 2 + r
        f.vel.z = Math.abs(f.vel.z) * 0.4
      }
      if (pos.z > D / 2 - r) {
        pos.z = D / 2 - r
        f.vel.z = -Math.abs(f.vel.z) * 0.4
      }
      // 失敗時不能掉進出獎口：碰到擋板就被彈開
      this.pushOutOfChute(pos, f.vel)

      // 落地
      if (pos.y <= p.restY) {
        pos.y = p.restY
        if (f.vel.y < -1.0 && f.bounces < 2) {
          f.vel.y *= -0.3
          f.vel.x *= 0.35
          f.vel.z *= 0.35
          f.spin.multiplyScalar(0.45)
          f.bounces++
          sfx.thud()
        } else {
          this.falling.splice(this.falling.indexOf(f), 1)
          this.settle(p, f.vel)
        }
      }
    }
  }

  private pushOutOfChute(pos: THREE.Vector3, vel?: THREE.Vector3) {
    const r = 0.3
    const edgeX = CHUTE.maxX + r
    const edgeZ = CHUTE.minZ - r
    if (pos.x < edgeX && pos.z > edgeZ) {
      if (edgeX - pos.x < pos.z - edgeZ) {
        pos.x = edgeX
        if (vel) vel.x = Math.abs(vel.x) * 0.4
      } else {
        pos.z = edgeZ
        if (vel) vel.z = -Math.abs(vel.z) * 0.4
      }
    }
  }

  /** 落地後：滾一小段、擺正、跟旁邊的獎品推開 */
  private settle(p: Prize, vel: THREE.Vector3) {
    const pos = p.obj.position
    const from = pos.clone()
    const to = pos.clone()
    to.x += vel.x * 0.08
    to.z += vel.z * 0.08
    // 推開重疊的獎品
    for (let iter = 0; iter < 3; iter++) {
      for (const o of this.prizes) {
        if (o === p || !o.obj.visible || this.isFalling(o)) continue
        const dx = to.x - o.obj.position.x
        const dz = to.z - o.obj.position.z
        const d = Math.hypot(dx, dz) || 0.001
        const min = (p.radius + o.radius) * 0.92
        if (d < min) {
          to.x += (dx / d) * (min - d)
          to.z += (dz / d) * (min - d)
        }
      }
      to.x = clamp(to.x, -W / 2 + p.radius, W / 2 - p.radius)
      to.z = clamp(to.z, -D / 2 + p.radius, D / 2 - p.radius)
      this.pushOutOfChute(to)
    }
    const q0 = p.obj.quaternion.clone()
    // 落地後擺正；盒子和包包再轉到 90 度的倍數（爪子才夾得漂亮）
    const yaw = tmpE.setFromQuaternion(q0, 'YXZ').y
    const snapped = p.shape === 'box' ? Math.round(yaw / (Math.PI / 2)) * (Math.PI / 2) : yaw
    const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, snapped, 0))
    this.settling++
    void this.tweener
      .tween(
        0.4,
        (k) => {
          pos.set(lerp(from.x, to.x, k), p.restY, lerp(from.z, to.z, k))
          p.obj.quaternion.slerpQuaternions(q0, q1, k)
        },
        ease.out,
      )
      .then(() => this.settling--)
  }

  // ================= 建構場景 =================

  private buildLights() {
    this.scene.add(new THREE.HemisphereLight('#fff1e0', '#3a2418', 0.75))

    const sun = new THREE.DirectionalLight('#fff3e2', 2.4)
    // 幾乎正上方打光：爪子的影子會落在獎品上，方便瞄準
    sun.position.set(0.4, 9, 1.2)
    sun.target.position.set(0, 0, 0)
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.left = -2.4
    sun.shadow.camera.right = 2.4
    sun.shadow.camera.top = 2.4
    sun.shadow.camera.bottom = -2.4
    sun.shadow.camera.near = 1
    sun.shadow.camera.far = 14
    sun.shadow.bias = -0.0008
    sun.shadow.radius = 4
    this.scene.add(sun, sun.target)

    const warm = new THREE.PointLight('#ffb36b', 16, 12)
    warm.position.set(-3.5, 2.5, 3)
    const soft = new THREE.PointLight('#ffe3c4', 10, 12)
    soft.position.set(3.5, 3, 2.5)
    this.scene.add(warm, soft)
  }

  private buildMachine() {
    const grain = this.grain
    const canvasBody = canvasMaterial(3.6, 2.6) // 保持圖樣不變形：repeatY = repeatX × SIGNATURE_ASPECT × 面高/面寬
    const choco = leather(PALETTE.chocolate, grain, 0.42)
    const chalkFloor = leather('#c8b195', grain, 0.8)
    const metal = brass()
    const glass = new THREE.MeshStandardMaterial({
      color: '#fff8ee',
      roughness: 0.05,
      metalness: 0,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
    const add = (geo: THREE.BufferGeometry, mat: THREE.Material | THREE.Material[], x: number, y: number, z: number, shadow = false) => {
      const m = new THREE.Mesh(geo, mat)
      m.position.set(x, y, z)
      m.receiveShadow = true
      m.castShadow = shadow
      this.scene.add(m)
      return m
    }

    // 精品店深色木地板
    const floor = add(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: '#24160f', roughness: 0.85 }), 0, -1.7, 0)
    floor.rotation.x = -Math.PI / 2

    // 下方機身：老花帆布 + 皮革滾邊 + 黃銅線條
    add(new THREE.BoxGeometry(W + 0.5, 1.58, D + 0.5), canvasBody, 0, -0.85, 0)
    add(new THREE.BoxGeometry(W + 0.56, 0.12, D + 0.56), choco, 0, -0.07, 0)
    add(new THREE.BoxGeometry(W + 0.6, 0.025, D + 0.6), metal, 0, -0.14, 0)
    add(new THREE.BoxGeometry(W + 0.6, 0.14, D + 0.6), choco, 0, -1.63, 0)
    add(new THREE.BoxGeometry(W + 0.62, 0.025, D + 0.62), metal, 0, -1.55, 0)
    // 出獎口外蓋（機身正面左下）
    add(new THREE.BoxGeometry(0.9, 0.6, 0.04), choco, HOME.x, -0.8, D / 2 + 0.26)
    add(new THREE.BoxGeometry(0.98, 0.04, 0.06), metal, HOME.x, -0.48, D / 2 + 0.27)
    add(new THREE.BoxGeometry(0.98, 0.04, 0.06), metal, HOME.x, -1.12, D / 2 + 0.27)

    // 內部地板（粉筆白皮革）+ 出獎口
    const inner = add(new THREE.PlaneGeometry(W, D), chalkFloor, 0, 0.002, 0)
    inner.rotation.x = -Math.PI / 2
    const cw = CHUTE.maxX - CHUTE.minX
    const cd = CHUTE.maxZ - CHUTE.minZ
    const hole = add(new THREE.PlaneGeometry(cw, cd), new THREE.MeshBasicMaterial({ color: '#0c0705' }), (CHUTE.minX + CHUTE.maxX) / 2, 0.004, (CHUTE.minZ + CHUTE.maxZ) / 2)
    hole.rotation.x = -Math.PI / 2
    // 出獎口擋板（壓克力 + 黃銅邊）
    const acrylic = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false })
    add(new THREE.BoxGeometry(0.03, 0.35, cd), acrylic, CHUTE.maxX, 0.175, (CHUTE.minZ + CHUTE.maxZ) / 2)
    add(new THREE.BoxGeometry(cw, 0.35, 0.03), acrylic, (CHUTE.minX + CHUTE.maxX) / 2, 0.175, CHUTE.minZ)
    add(new THREE.BoxGeometry(0.04, 0.03, cd), metal, CHUTE.maxX, 0.35, (CHUTE.minZ + CHUTE.maxZ) / 2)
    add(new THREE.BoxGeometry(cw, 0.03, 0.04), metal, (CHUTE.minX + CHUTE.maxX) / 2, 0.35, CHUTE.minZ)

    // 四根黃銅柱子
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        add(new THREE.CylinderGeometry(0.06, 0.06, H, 16), metal, sx * (W / 2 + 0.08), H / 2, sz * (D / 2 + 0.08))
      }
    }

    // 玻璃（後、左、右、前）
    const back = add(new THREE.PlaneGeometry(W, H), glass, 0, H / 2, -D / 2 - 0.02)
    const left = add(new THREE.PlaneGeometry(D, H), glass, -W / 2 - 0.02, H / 2, 0)
    left.rotation.y = Math.PI / 2
    const right = add(new THREE.PlaneGeometry(D, H), glass, W / 2 + 0.02, H / 2, 0)
    right.rotation.y = -Math.PI / 2
    const front = add(new THREE.PlaneGeometry(W, H), glass.clone(), 0, H / 2, D / 2 + 0.02)
    ;(front.material as THREE.MeshStandardMaterial).opacity = 0.05
    // 玻璃反光條
    const streakMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.1, depthWrite: false })
    for (const [x, w] of [
      [0.9, 0.22],
      [1.25, 0.07],
    ]) {
      const s = add(new THREE.PlaneGeometry(w, H * 1.1), streakMat, x, H / 2, D / 2 + 0.03)
      s.rotation.z = 0.35
      s.scale.y = 0.85
    }
    ;[back, left, right, front].forEach((m) => (m.receiveShadow = false))

    // 屋頂（俯視時會隱藏）
    this.roofParts.push(add(new THREE.BoxGeometry(W + 0.5, 0.3, D + 0.5), choco, 0, H + 0.15, 0))
    this.roofParts.push(add(new THREE.BoxGeometry(W + 0.56, 0.035, D + 0.56), metal, 0, H + 0.01, 0))

    // 招牌：深巧克力皮革 + 車縫線 + 燙金字
    const signTex = this.makeSignTexture()
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, emissive: '#ffffff', emissiveMap: signTex, emissiveIntensity: 0.35, roughness: 0.5 })
    const sign = add(new THREE.BoxGeometry(W + 0.5, 0.8, 0.16), [choco, choco, choco, choco, signMat, choco], 0, H + 0.7, D / 2 + 0.1)
    sign.receiveShadow = false
    this.roofParts.push(sign)
    this.roofParts.push(add(new THREE.BoxGeometry(W + 0.56, 0.03, 0.2), metal, 0, H + 1.11, D / 2 + 0.1))

    // 招牌燈泡（暖白）
    const bulbGeo = new THREE.SphereGeometry(0.04, 12, 8)
    const n = 14
    for (let i = 0; i < n; i++) {
      const x = -W / 2 - 0.15 + ((W + 0.3) * i) / (n - 1)
      for (const y of [H + 0.33, H + 1.07]) {
        const b = add(bulbGeo, new THREE.MeshStandardMaterial({ color: '#fff0d0', emissive: '#ffc87a', emissiveIntensity: 1 }), x, y, D / 2 + 0.2)
        b.receiveShadow = false
        this.bulbs.push(b)
        this.roofParts.push(b)
      }
    }

    // 天花板滑軌
    for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.08, 0.08, D), metal, sx * (W / 2 - 0.05), CARRIAGE_Y + 0.08, 0)
  }

  private makeSignTexture() {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 256
    const g = c.getContext('2d')!
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4

    // 皮革底（固定的雜訊，重畫時不會閃）
    const noise = g.createImageData(1024, 256)
    for (let i = 0; i < noise.data.length; i += 4) {
      const v = (Math.random() - 0.5) * 16
      noise.data[i] = 58 + v
      noise.data[i + 1] = 29 + v * 0.6
      noise.data[i + 2] = 18 + v * 0.4
      noise.data[i + 3] = 255
    }

    whenFontsReady(() => {
      g.putImageData(noise, 0, 0)
      const vignette = g.createRadialGradient(512, 128, 60, 512, 128, 560)
      vignette.addColorStop(0, 'rgba(255, 220, 170, 0.08)')
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.35)')
      g.fillStyle = vignette
      g.fillRect(0, 0, 1024, 256)

      // 車縫線
      g.setLineDash([14, 10])
      g.strokeStyle = 'rgba(234, 209, 147, 0.6)'
      g.lineWidth = 3
      g.strokeRect(22, 22, 980, 212)
      g.setLineDash([])

      const gold = g.createLinearGradient(0, 50, 0, 170)
      gold.addColorStop(0, PALETTE.brassLight)
      gold.addColorStop(0.55, PALETTE.brass)
      gold.addColorStop(1, '#9c7a3c')
      g.fillStyle = gold
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      ;(g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '4px'
      g.font = `700 92px ${SERIF_EN}`
      fillWide(g, SIGN.title, 514, 108, 1.45, 900)

      ;(g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '14px'
      g.font = `600 28px ${SERIF_EN}`
      g.fillStyle = 'rgba(234, 209, 147, 0.85)'
      g.fillText(SIGN.subtitle, 518, 192)
      tex.needsUpdate = true
    })
    return tex
  }

  private buildClaw() {
    const metal = brass()
    const chocoGloss = new THREE.MeshStandardMaterial({ color: PALETTE.chocolate, roughness: 0.3, metalness: 0.15 })

    this.bridge = new THREE.Mesh(new THREE.BoxGeometry(W, 0.07, 0.1), metal)
    this.bridge.position.y = CARRIAGE_Y + 0.08
    this.bridge.castShadow = true
    this.scene.add(this.bridge)

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.28), chocoGloss)
    box.castShadow = true
    this.carriage.add(box)
    this.scene.add(this.carriage)

    this.cable = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 8), new THREE.MeshStandardMaterial({ color: '#4a3a2c', metalness: 0.7, roughness: 0.4 }))
    this.cable.castShadow = true
    this.scene.add(this.cable)

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.14, 24), chocoGloss)
    hub.castShadow = true
    this.head.add(hub)
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 8, 32), metal)
    ring.rotation.x = Math.PI / 2
    ring.position.y = -0.05
    this.head.add(ring)
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 10), metal)
    cap.position.y = 0.08
    this.head.add(cap)

    for (const a of PRONG_YAWS) {
      const yaw = new THREE.Group()
      yaw.rotation.y = a
      this.head.add(yaw)
      const hinge = new THREE.Group()
      hinge.position.set(0.09, -0.06, 0)
      yaw.add(hinge)
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.3, 0.06), metal)
      upper.position.y = -0.15
      upper.castShadow = true
      hinge.add(upper)
      this.prongSegments.push(upper)
      const knuckle = new THREE.Group()
      knuckle.position.y = -0.3
      knuckle.rotation.z = -0.75
      hinge.add(knuckle)
      const joint = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), metal)
      knuckle.add(joint)
      const lower = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.055), metal)
      lower.position.y = -0.1
      lower.castShadow = true
      knuckle.add(lower)
      this.prongSegments.push(lower)
      this.hinges.push(hinge)
    }
    this.scene.add(this.head)
  }

  /** 爪子正下方的瞄準圈 + 一條淡淡的雷射線 */
  private buildAimAid() {
    // Coach 配色：黃銅圈 + 巧克力色描邊（淺色地板、深色包包上都看得清楚）
    const outline = new THREE.MeshBasicMaterial({ color: PALETTE.chocolate, transparent: true, opacity: 0.85, depthTest: false })
    const gold = new THREE.MeshBasicMaterial({ color: PALETTE.brassLight, transparent: true, opacity: 0.95, depthTest: false })
    this.ring = new THREE.Group()
    const parts: [THREE.BufferGeometry, THREE.Material, number][] = [
      [new THREE.RingGeometry(0.141, 0.159, 64), outline, 10],
      [new THREE.RingGeometry(0.145, 0.155, 64), gold, 11],
      [new THREE.CircleGeometry(0.022, 20), outline, 10],
      [new THREE.CircleGeometry(0.016, 20), gold, 11],
    ]
    for (const [geo, mat, order] of parts) {
      const m = new THREE.Mesh(geo, mat)
      m.rotation.x = -Math.PI / 2
      m.renderOrder = order
      this.ring.add(m)
    }
    this.scene.add(this.ring)
    this.laser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.007, 0.007, 1, 6),
      new THREE.MeshBasicMaterial({ color: PALETTE.brass, transparent: true, opacity: 0.55, depthWrite: false }),
    )
    this.scene.add(this.laser)
  }

  private buildPrizes() {
    // 目標禮盒（轉 0 度，三根爪子剛好夾在面上）
    const giftBox = createGiftBox(0.56)
    giftBox.group.position.set(0.55, 0, -0.3)
    giftBox.group.traverse((o) => (o.castShadow = true))
    this.scene.add(giftBox.group)
    this.gift = {
      obj: giftBox.group,
      restY: 0,
      centerOffset: giftBox.height / 2,
      grabOffset: 0.56, // 夠高，hub 才不會壓到蝴蝶結
      shape: 'box',
      size: (0.56 * 1.06) / 2,
      radius: 0.34,
      isGift: true,
      half: new THREE.Vector3(0.56 / 2 + 0.56 * 0.03, giftBox.height / 2, 0.56 / 2 + 0.56 * 0.03),
    }
    this.prizes.push(this.gift)

    // 禮盒上方的黃銅菱形指標
    this.marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.08),
      new THREE.MeshStandardMaterial({ color: PALETTE.brass, metalness: 0.9, roughness: 0.2, emissive: '#7a5a20', emissiveIntensity: 0.5 }),
    )
    this.marker.scale.y = 1.5
    this.scene.add(this.marker)

    // 兩種迷你包：Brooklyn 款 + 方正掀蓋款
    const finishes: BagFinish[] = ['chocolate', 'signature', 'chalk', 'black', 'saddle', 'blush']
    const flapFinishes: BagFinish[] = ['signature', 'blush', 'chalk', 'saddle', 'black', 'chocolate']
    let slot = 0
    for (let z = -1.0; z <= 1.001; z += 0.5) {
      for (let x = -1.32; x <= 1.33; x += 0.528) {
        const jx = x + (Math.random() - 0.5) * 0.06
        const jz = z + (Math.random() - 0.5) * 0.06
        if (jx < CHUTE.maxX + 0.2 && jz > CHUTE.minZ - 0.2) continue
        if (Math.hypot(jx - 0.55, jz + 0.3) < 0.58) continue
        const i = slot++
        if (i % 2 === 0) {
          const obj = createMiniBag(finishes[(i / 2) % finishes.length], this.grain)
          obj.position.set(jx, 0, jz)
          obj.rotation.y = (Math.random() - 0.5) * 0.9 + (Math.random() < 0.25 ? Math.PI : 0)
          this.scene.add(obj)
          this.prizes.push({
            obj,
            restY: 0,
            centerOffset: MINI_BAG.bodyH / 2,
            grabOffset: 0.6, // hub 要高過提把
            shape: 'box',
            size: MINI_BAG.hx,
            depth: MINI_BAG.hz,
            radius: 0.26,
            isGift: false,
            half: new THREE.Vector3(MINI_BAG.hx * 0.92, MINI_BAG.bodyH / 2, MINI_BAG.hz),
          })
        } else {
          const obj = createFlapBag(flapFinishes[((i - 1) / 2) % flapFinishes.length], this.grain)
          obj.position.set(jx, 0, jz)
          obj.rotation.y = (Math.random() - 0.5) * 0.9 + (Math.random() < 0.25 ? Math.PI : 0)
          this.scene.add(obj)
          this.prizes.push({
            obj,
            restY: 0,
            centerOffset: FLAP_BAG.bodyH / 2,
            grabOffset: 0.42, // hub 要高過短提把
            shape: 'box',
            size: FLAP_BAG.hx,
            depth: FLAP_BAG.hz,
            radius: 0.24,
            isGift: false,
            half: new THREE.Vector3(FLAP_BAG.hx, FLAP_BAG.bodyH / 2, FLAP_BAG.hz),
          })
        }
      }
    }
  }

  // ================= 鏡頭 =================

  private bindDrag() {
    const el = this.renderer.domElement
    el.addEventListener('pointerdown', (e) => {
      this.drag = { x: e.clientX, y: e.clientY, id: e.pointerId }
      el.setPointerCapture(e.pointerId)
    })
    el.addEventListener('pointermove', (e) => {
      if (!this.drag || this.drag.id !== e.pointerId) return
      this.yaw -= (e.clientX - this.drag.x) * 0.008
      this.pitch = clamp(this.pitch + (e.clientY - this.drag.y) * 0.005, 0.05, 1.45)
      this.drag.x = e.clientX
      this.drag.y = e.clientY
    })
    const end = (e: PointerEvent) => {
      if (this.drag?.id === e.pointerId) this.drag = null
    }
    el.addEventListener('pointerup', end)
    el.addEventListener('pointercancel', end)
  }

  private resize() {
    const w = this.container.clientWidth
    const h = this.container.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    this.tanH = this.tanV * this.camera.aspect
    this.camera.updateProjectionMatrix()
  }

  /** 依目前角度算鏡頭距離：從斜側面看機台比較寬，就自動拉遠一點，整台都留邊 */
  private fitDistance() {
    const sideways = Math.abs(Math.cos(this.yaw)) * (W + 0.5) + Math.abs(Math.sin(this.yaw)) * (D + 0.5)
    const halfW = sideways / 2 + 0.6
    const halfH = 3.0
    return Math.max(halfH / this.tanV, halfW / this.tanH) + D / 2
  }

  private updateCamera() {
    const c = this.camera
    // 平滑跟上目標距離，轉視角時不會突然縮放
    this.camDist = this.camDist ? lerp(this.camDist, this.fitDistance(), 0.12) : this.fitDistance()
    const d = this.camDist
    c.position.set(
      this.camTarget.x + Math.sin(this.yaw) * Math.cos(this.pitch) * d,
      this.camTarget.y + Math.sin(this.pitch) * d,
      this.camTarget.z + Math.cos(this.yaw) * Math.cos(this.pitch) * d,
    )
    c.lookAt(this.camTarget)
    // 從上往下看時把屋頂和招牌藏起來
    const showRoof = this.pitch < 0.95
    for (const o of this.roofParts) o.visible = showRoof
  }

  // ================= 每一幀 =================

  private syncClaw() {
    this.carriage.position.set(this.x, CARRIAGE_Y, this.z)
    this.bridge.position.z = this.z
    this.cable.position.set(this.x, CABLE_TOP - this.cableLen / 2, this.z)
    this.cable.scale.y = this.cableLen
    this.hub.set(this.x, CABLE_TOP - this.cableLen, this.z)
    this.head.position.copy(this.hub)
    // 移動時爪子會晃一下；夾著東西時跟著獎品歪一點
    const gx = this.grip ? this.grip.tx * 0.45 : 0
    const gz = this.grip ? this.grip.tz * 0.45 : 0
    this.head.rotation.z = lerp(this.head.rotation.z, -this.velX * 0.12 + gz, 0.2)
    this.head.rotation.x = lerp(this.head.rotation.x, this.velZ * 0.12 + gx, 0.2)
    this.hinges.forEach((h, i) => (h.rotation.z = this.prongs[i]))
  }

  private updateAimAid() {
    const show = !this.busy
    this.ring.visible = show
    this.laser.visible = show
    if (!show) return
    this.raycaster.set(tmpV.set(this.x, H, this.z), new THREE.Vector3(0, -1, 0))
    const targets = this.prizes.filter((p) => p.obj.visible).map((p) => p.obj)
    const hit = this.raycaster.intersectObjects(targets, true)[0]
    const y = hit ? hit.point.y : 0
    this.ring.position.set(this.x, y + 0.01, this.z)
    const top = this.hub.y - 0.45
    const len = Math.max(top - y, 0.01)
    this.laser.position.set(this.x, y + len / 2, this.z)
    this.laser.scale.y = len
    const pulse = 1 + Math.sin(this.elapsed * 6) * 0.08
    this.ring.scale.setScalar(pulse)
  }

  private loop = () => {
    if (this.disposed) return
    this.raf = requestAnimationFrame(this.loop)
    const dt = Math.min(this.clock.getDelta(), 0.05)
    this.elapsed += dt

    // 移動爪子（方向跟著鏡頭轉）
    const canMove = !this.busy
    const cos = Math.cos(this.yaw)
    const sin = Math.sin(this.yaw)
    const wx = this.moveX * cos + this.moveZ * sin
    const wz = -this.moveX * sin + this.moveZ * cos
    const len = Math.hypot(wx, wz) || 1
    const tvx = canMove ? (wx / Math.max(len, 1)) * MOVE_SPEED : 0
    const tvz = canMove ? (wz / Math.max(len, 1)) * MOVE_SPEED : 0
    this.velX = lerp(this.velX, tvx, 0.25)
    this.velZ = lerp(this.velZ, tvz, 0.25)
    if (canMove) {
      this.x = clamp(this.x + this.velX * dt, BOUNDS.minX, BOUNDS.maxX)
      this.z = clamp(this.z + this.velZ * dt, BOUNDS.minZ, BOUNDS.maxZ)
    }

    this.tweener.update(dt)
    this.syncClaw()
    if (this.physics) {
      this.head.updateMatrixWorld(true)
      this.physics.syncClaw(this.head)
      this.physics.step(dt)
      // 禮盒掉進出獎口
      if (!this.giftInChute && this.gift.obj.position.y < -0.45) {
        this.giftInChute = true
        this.physics.remove(this.gift)
        this.gift.obj.visible = false
        // 不是夾進去的（被別的東西推進洞）也算：沒在夾的時候直接慶祝
        if (!this.busy) void this.celebrate()
      }
    }

    // hub 速度（給鐘擺和放開時的慣性用）
    this.prevHubVel.copy(this.hubVel)
    if (dt > 0) this.hubVel.copy(this.hub).sub(this.prevHub).divideScalar(dt)
    this.prevHub.copy(this.hub)

    this.updateGrip(dt)
    this.updateFalling(dt)
    this.updateAimAid()

    // 禮盒上方的箭頭
    const g = this.gift.obj
    this.marker.visible = g.visible && this.grip?.prize !== this.gift && !this.isFalling(this.gift)
    this.marker.position.set(g.position.x, g.position.y + 0.95 + Math.sin(this.elapsed * 3) * 0.08, g.position.z)
    this.marker.rotation.y += dt * 2

    // 招牌燈泡跑馬燈
    this.bulbs.forEach((b, i) => {
      const on = (Math.floor(this.elapsed * 6) + i) % 3 === 0
      ;(b.material as THREE.MeshStandardMaterial).emissiveIntensity = on ? 2.2 : 0.25
    })

    this.updateCamera()
    this.renderer.render(this.scene, this.camera)
  }
}
