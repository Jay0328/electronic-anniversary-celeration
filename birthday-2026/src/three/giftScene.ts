import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Tweener, clamp, ease, lerp } from './tween'
import { createGiftBox, type GiftBox } from './giftBox'
import { sfx } from '@/utils/sfx'
import { PALETTE, brass, leather, makeGrainTexture } from './materials'
import { Envelope, ENVELOPE, LETTER, LETTER_IN_ENVELOPE } from './envelope'
import { buildBagModel, type BagModel } from './bagModel'
import { content } from '@/content'

/** ribbon → lid → opening → revealed →（點包包）peeking → letter →（關掉信）revealed */
const LINING = new THREE.Color('#4a2516')
const LINING_IN_GLOW = new THREE.Color('#24110a')

export type GiftStep = 'ribbon' | 'lid' | 'opening' | 'revealed' | 'peeking' | 'letter'

const SPARKS = 220
/** 點包包後，包包往鏡頭倒下來的角度（包口朝向畫面） */
const TIP = 0.8
/** 倒下來的時候稍微彈一下，像軟皮革 */
const softBack = (t: number) => 1 + 1.4 * Math.pow(t - 1, 3) + 0.4 * Math.pow(t - 1, 2)

export class GiftScene {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
  private clock = new THREE.Clock()
  private tweener = new Tweener()
  private raf = 0
  private resizeObserver: ResizeObserver
  private disposed = false
  private elapsed = 0

  private box: GiftBox
  private boxBaseY = 0.35
  private step: GiftStep = 'ribbon'
  private animating = false
  private camTarget = new THREE.Vector3(0, 1.0, 0)
  private camDist = 7
  private camLift = 0 // 0 = 看盒子, 1 = 看包包
  /** 0 = 包包立著, 1 = 倒向鏡頭 */
  private tipK = 0
  /** 0 = 一般環繞鏡頭, 1 = 固定看著包口（freePos → freeLook） */
  private freeBlend = 0
  /** 使用者拖曳轉包包：yaw 左右、pitch 上下，放開後 yaw 會帶著慣性轉一下 */
  private spin = { yaw: 0, pitch: 0, vYaw: 0, dragging: false, lastT: 0 }
  private freePos = new THREE.Vector3()
  private freeLook = new THREE.Vector3()
  private bagModel: BagModel | null = null
  private kit = new Envelope()
  private peekLight = new THREE.PointLight('#ffe2bf', 0, 8, 1.2)
  /** 信封、信紙在鏡頭前展示的位置（看信時算好，收回去時用） */
  private show = {
    env: new THREE.Vector3(),
    letter: new THREE.Vector3(),
    q: new THREE.Quaternion(),
    down: new THREE.Vector3(),
  }

  private glow: THREE.PointLight
  private bag: THREE.Group | null = null
  private halo: THREE.Mesh | null = null
  private bagAspect = 1
  private bagRevealed = false
  private sparks: THREE.Points
  private sparkVel: Float32Array
  private sparkLife: Float32Array
  private sparkActive = false

  constructor(
    private container: HTMLElement,
    private bagUrl: string,
    private removeBackground: boolean,
    private onStep: (s: GiftStep) => void,
  ) {
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)
    this.renderer = renderer

    const pmrem = new THREE.PMREMGenerator(renderer)
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.35
    pmrem.dispose()
    this.scene.background = new THREE.Color('#1a0f0a')
    this.scene.fog = new THREE.Fog('#1a0f0a', 9, 18)

    // 燈光：一盞聚光燈打在禮盒上
    this.scene.add(new THREE.HemisphereLight('#fff0e0', '#2a1810', 1.1))
    const spot = new THREE.SpotLight('#fff1e0', 150, 20, 0.5, 0.6, 1.2)
    spot.position.set(1.5, 7, 3)
    spot.target.position.set(0, 0.5, 0)
    spot.castShadow = true
    spot.shadow.mapSize.set(1024, 1024)
    spot.shadow.bias = -0.0005
    this.scene.add(spot, spot.target)
    const fill = new THREE.DirectionalLight('#ffe2c8', 1.4)
    fill.position.set(-1, 2, 6)
    this.scene.add(fill)
    const rim = new THREE.PointLight('#ffb877', 8, 10)
    rim.position.set(-3, 2.5, -2)
    this.scene.add(rim)

    // 盒子裡透出的暖光
    this.glow = new THREE.PointLight('#ffd27a', 0, 6)
    this.glow.position.set(0, this.boxBaseY + 0.9, 0)
    this.scene.add(this.glow)

    // 展示台
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.75, this.boxBaseY, 64),
      leather(PALETTE.chalk, makeGrainTexture(), 0.65),
    )
    const pedestalRing = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.022, 8, 96), brass())
    pedestalRing.rotation.x = Math.PI / 2
    pedestalRing.position.y = this.boxBaseY
    this.scene.add(pedestalRing)
    pedestal.position.y = this.boxBaseY / 2
    pedestal.receiveShadow = true
    pedestal.castShadow = true
    this.scene.add(pedestal)
    const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshStandardMaterial({ color: '#22140d', roughness: 1 }))
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    this.scene.add(ground)

    // Coach 牛皮紙禮盒（扁長方形，像官方的包包禮盒）
    this.box = createGiftBox(2.0, { depth: 0.72, baseH: 0.36, lidH: 0.13 })
    this.box.group.position.y = this.boxBaseY
    this.box.group.rotation.y = -0.3
    this.box.group.traverse((o) => {
      o.castShadow = true
      o.receiveShadow = true
    })
    this.scene.add(this.box.group)

    // 金色亮粉
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3))
    this.sparkVel = new Float32Array(SPARKS * 3)
    this.sparkLife = new Float32Array(SPARKS)
    this.sparks = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        map: this.makeSparkTexture(),
        color: '#ead193',
        size: 0.12,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    this.sparks.visible = false
    this.scene.add(this.sparks)

    this.loadBag()

    // 看包包內袋時打進包口的補光
    this.scene.add(this.peekLight)

    this.resizeObserver = new ResizeObserver(() => this.resize())
    this.resizeObserver.observe(container)
    this.resize()
    this.loop()
    this.onStep(this.step)
  }

  /** 拖曳轉包包（只有包包展示中可以轉）；dx、dy 是這次移動的像素 */
  drag(dx: number, dy: number) {
    if (this.step !== 'revealed' || this.animating || !this.bag) return
    const now = performance.now()
    const dt = Math.max((now - this.spin.lastT) / 1000, 1 / 120)
    const dYaw = dx * 0.012
    this.spin.yaw += dYaw
    this.spin.pitch = THREE.MathUtils.clamp(this.spin.pitch + dy * 0.008, -0.9, 0.9)
    // 速度取平滑一點，放開時才不會忽快忽慢
    this.spin.vYaw = this.spin.dragging ? lerp(this.spin.vYaw, dYaw / Math.min(dt, 0.1), 0.5) : 0
    this.spin.dragging = true
    this.spin.lastT = now
  }

  /** 放開手指：開始慣性旋轉 */
  release() {
    if (!this.spin.dragging) return
    this.spin.dragging = false
    // 停頓一下才放開 → 不帶慣性
    if (performance.now() - this.spin.lastT > 80) this.spin.vYaw = 0
    this.spin.vYaw = THREE.MathUtils.clamp(this.spin.vYaw, -12, 12)
  }

  /** 點畫面：拆緞帶 → 開蓋子 → 看包包內袋裡的信 */
  async tap() {
    if (this.animating || this.disposed) return
    if (this.step === 'ribbon') {
      this.animating = true
      await this.untieRibbon()
      this.animating = false
      this.setStep('lid')
    } else if (this.step === 'lid') {
      this.animating = true
      this.setStep('opening')
      await this.openLid()
      this.animating = false
      this.setStep('revealed')
    } else if (this.step === 'revealed') {
      this.animating = true
      await this.peekInside()
      this.animating = false
    }
  }

  /** 看完信：信紙折回去 → 收進信封 → 信封插回內袋 → 包包立起來、鏡頭回到原本的位置 */
  async backToBag() {
    if (this.step !== 'letter' || this.animating || !this.bagModel) return
    this.animating = true
    const t = this.tweener
    const { envelope: env, letter } = this.kit
    const { slot } = this.bagModel
    // 1) 信紙折回去，信封從下面浮回來
    sfx.paper()
    env.visible = true
    const below = env.position.clone()
    void t.tween(1.0, (k) => env.position.lerpVectors(below, this.show.env, k), ease.inOut)
    await t.tween(0.5, (k) => this.kit.setFold(0, k), ease.inOut)
    sfx.paper()
    await t.tween(0.5, (k) => this.kit.setFold(k, 1), ease.inOut)
    // 2) 信紙移到信封口上方，滑回信封裡
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(this.show.q)
    const lAbove = this.show.env.clone().addScaledVector(up, ENVELOPE.h * 0.95)
    const l0 = letter.position.clone()
    await t.tween(0.6, (k) => letter.position.lerpVectors(l0, lAbove, k), ease.inOut)
    env.attach(letter)
    const l1 = letter.position.clone()
    await t.tween(0.6, (k) => letter.position.lerpVectors(l1, LETTER_IN_ENVELOPE, k), ease.inOut)
    // 3) 闔上封口，信封飛回包包、插回內袋
    sfx.paper()
    await t.tween(0.5, (k) => this.kit.setFlap(1 - k), ease.inOut)
    slot.attach(env)
    const e0 = env.position.clone()
    const q0 = env.quaternion.clone()
    const out = new THREE.Vector3(0, ENVELOPE.h * 1.1, 0.04)
    const identity = new THREE.Quaternion()
    await t.tween(
      1.0,
      (k) => {
        env.position.lerpVectors(e0, out, k)
        env.quaternion.slerpQuaternions(q0, identity, k)
      },
      ease.inOut,
    )
    sfx.paper()
    await t.tween(0.7, (k) => env.position.lerpVectors(out, new THREE.Vector3(), k), ease.inOut)
    // 4) 包包立起來，鏡頭回去
    const light0 = this.peekLight.intensity
    await t.tween(
      1.2,
      (k) => {
        this.tipK = 1 - k
        this.freeBlend = 1 - k
        this.peekLight.intensity = light0 * (1 - k)
        this.glow.intensity = lerp(2, 14, k)
      },
      ease.inOut,
    )
    this.animating = false
    this.setStep('revealed')
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.raf)
    this.resizeObserver.disconnect()
    this.scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.geometry) mesh.geometry.dispose()
      const mat = mesh.material
      const mats = Array.isArray(mat) ? mat : mat ? [mat] : []
      mats.forEach((m) => {
        ;(m as THREE.MeshBasicMaterial).map?.dispose()
        m.dispose()
      })
    })
    this.scene.environment?.dispose()
    this.renderer.dispose()
    this.renderer.forceContextLoss()
    this.renderer.domElement.remove()
  }

  // ================= 動畫 =================

  private setStep(s: GiftStep) {
    this.step = s
    this.onStep(s)
  }

  /**
   * 拆蝴蝶結（整個禮盒只有一條緞帶，兩端就是蝴蝶結）：
   *  1) 拉右邊的尾巴 → 右邊的環縮進結裡 → 左邊的環跟著被拉過去 → 結鬆開，吊牌掉到台上
   *  2) 繼續拉：整條緞帶沿著盒子滑（繞角那圈 → 繞長邊那圈），從結的位置被抽走
   */
  private async untieRibbon() {
    const t = this.tweener
    const { loops, tails, knot, tag, main, mainPath, mainNormals, group, bow, lid } = this.box
    const s = this.box.unit
    const [leftLoop, rightLoop] = loops
    const [leftTail, rightTail] = tails
    // 蝴蝶結座標 → 盒子座標（蝴蝶結掛在蓋子頂上）
    const bowY = bow.position.clone().add(lid.position)
    const scaled = (path: THREE.Vector3[], k: number, origin = path[0]) =>
      path.map((p) => p.clone().sub(origin).multiplyScalar(Math.max(k, 0.001)).add(origin))
    // 被拉的尾巴（盒子座標）：從原本的形狀（鋪在蓋子上、垂過前緣）慢慢變成一條往半空中拉直的緞帶
    const far = new THREE.Vector3(s * 1.1, s * 1.0, s * 0.15).add(bowY) // 往右上方拉（畫面上看得清楚）
    const N = 13
    const orig: THREE.Vector3[] = []
    const origN: THREE.Vector3[] = []
    {
      const src = rightTail.path.map((p) => p.clone().add(bowY))
      const cum = [0]
      for (let i = 1; i < src.length; i++) cum.push(cum[i - 1] + src[i].distanceTo(src[i - 1]))
      for (let i = 0; i < N; i++) {
        const d = (cum[cum.length - 1] * i) / (N - 1)
        let j = 1
        while (j < src.length - 1 && cum[j] < d) j++
        const k = (d - cum[j - 1]) / (cum[j] - cum[j - 1] || 1)
        const p = src[j - 1].clone().lerp(src[j], k)
        orig.push(p)
        // 鋪在蓋子上的朝上；垂下來的那段貼著正面
        origN.push(p.y > bowY.y - s * 0.01 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1))
      }
    }
    // 拉起來的時候緞帶正面轉向鏡頭（不然會變成側面一條細線）
    const toCam = group.worldToLocal(this.camera.position.clone()).sub(far).normalize()
    const tailPath = (k: number) =>
      orig.map((p, i) => {
        const u = i / (N - 1)
        const straight = orig[0].clone().lerp(far, u)
        straight.y -= Math.sin(u * Math.PI) * s * 0.06 * (1 - k)
        return p.clone().lerp(straight, k)
      })
    const tailNormals = (k: number) => origN.map((n) => n.clone().lerp(toCam, k).normalize())
    // 右邊尾巴就是 main 的一端：把它接到 main 後面，變成同一條緞帶
    const mainWithTail = (k: number) => [...mainPath, ...tailPath(k)]
    const normalsWithTail = (k: number, extra: (THREE.Vector3 | null)[] = []) => [...mainNormals, ...tailNormals(k), ...extra]
    rightTail.strip.mesh.visible = false
    main.setPath(mainWithTail(0), undefined, normalsWithTail(0))

    sfx.untie()
    // 1) 拉緊：右邊尾巴被往外拉一點，右邊的環被拉小一點
    await t.tween(
      0.35,
      (k) => {
        main.setPath(mainWithTail(k * 0.15), undefined, normalsWithTail(k * 0.15))
        rightLoop.strip.setPath(scaled(rightLoop.path, 1 - k * 0.15))
      },
      ease.out,
    )
    // 2) 環穿過結：右環先縮進去，左環接著被拉過去，左邊尾巴也被拉進結裡
    sfx.pull()
    await t.tween(
      0.9,
      (k) => {
        const kr = clamp(k / 0.55, 0, 1)
        const kl = clamp((k - 0.35) / 0.55, 0, 1)
        main.setPath(mainWithTail(0.15 + 0.85 * k), undefined, normalsWithTail(0.15 + 0.85 * k))
        rightLoop.strip.setPath(scaled(rightLoop.path, (1 - kr) * 0.85))
        leftLoop.strip.setPath(scaled(leftLoop.path, 1 - kl))
        leftTail.strip.setPath(scaled(leftTail.path, 1 - kl))
        knot.scale.set(1 - 0.7 * kl, 1 - 0.7 * kl, 0.8 * (1 - 0.7 * kl))
      },
      ease.inOut,
    )
    rightLoop.strip.mesh.visible = false
    leftLoop.strip.mesh.visible = false
    leftTail.strip.mesh.visible = false
    knot.visible = false

    // 3) 結鬆開了：吊牌掉到台上
    group.attach(tag)
    const tag0 = tag.position.clone()
    const tagRot0 = tag.rotation.x
    void t
      .tween(
        0.75,
        (k) => {
          tag.position.set(tag0.x, lerp(tag0.y, 0.02, k), tag0.z + k * s * 0.06)
          tag.rotation.x = lerp(tagRot0, -Math.PI / 2, k)
        },
        ease.in,
      )
      .then(() => sfx.thud())

    // 4) 打結的那條緞帶整條被抽走：沿著「繞盒子一圈 → 尾巴 → 繼續往外」的路徑滑出去
    const track = mainWithTail(1)
    const away = far.clone().sub(track[mainPath.length]).normalize()
    track.push(far.clone().addScaledVector(away, 30))
    const visible = main.wrapLength
    main.setPath(track, visible, normalsWithTail(1, [toCam]))
    const pullTo = visible + s * 2.5
    sfx.slip()
    await t.tween(2.2, (k) => main.setPull(k * pullTo), ease.inOut)
    main.mesh.visible = false
  }

  private async openLid() {
    const t = this.tweener
    const { lid, group } = this.box
    // 蓋子先抖兩下
    const baseRot = group.rotation.z
    await t.tween(0.5, (k) => (group.rotation.z = baseRot + Math.sin(k * Math.PI * 4) * 0.03 * (1 - k)), ease.linear)
    sfx.sparkle()
    // 蓋子往上掀開、往後飛
    const ly = lid.position.y
    void t
      .tween(
        1.4,
        (k) => {
          lid.position.y = ly + k * 7
          lid.position.z = -k * 5
          lid.position.x = k * 2.5
          lid.rotation.x = -k * 2.4
          lid.rotation.z = k * 0.9
        },
        ease.in,
      )
      .then(() => (lid.visible = false))
    void t.tween(1.2, (k) => (this.glow.intensity = k * 14), ease.out)
    this.burstSparks()
    await t.wait(0.5)

    // 包包從盒子裡升起，鏡頭跟著往上
    this.bagRevealed = true
    if (this.bag) this.bag.visible = true
    if (this.halo) this.halo.visible = true
    const lift = this.camLift
    void t.tween(2.2, (k) => (this.camLift = lerp(lift, 1, k)), ease.inOut)
    await t.tween(2.2, (k) => this.placeBag(k), ease.outBack)
    sfx.win()
  }

  /**
   * 包包往鏡頭倒下來、包口朝向畫面，同時鏡頭拉近 → 直接看到內袋裡插著一封信 →
   * 信封抽出來飛到鏡頭前 → 打開封口 → 抽出信紙 → 信紙攤開（信紙本身就是卡片）
   */
  private async peekInside() {
    const t = this.tweener
    if (!this.bagModel) return
    const { envelope: env, letter } = this.kit
    this.setStep('peeking')

    // 0) 被轉過的話，先轉回正面
    this.spin.vYaw = 0
    this.spin.dragging = false
    const yaw0 = Math.atan2(Math.sin(this.spin.yaw), Math.cos(this.spin.yaw))
    const pitch0 = this.spin.pitch
    if (Math.abs(yaw0) > 0.02 || Math.abs(pitch0) > 0.02) {
      await t.tween(0.35 + Math.max(Math.abs(yaw0), Math.abs(pitch0)) * 0.2, (k) => {
        this.spin.yaw = yaw0 * (1 - k)
        this.spin.pitch = pitch0 * (1 - k)
      })
    }
    this.spin.yaw = 0
    this.spin.pitch = 0

    // 1) 包包倒下來 + 鏡頭拉近看進包口
    this.computeTipView()
    sfx.thud()
    void t.tween(1.4, (k) => (this.freeBlend = k), ease.inOut)
    // 盒子裡的暖光會把包包內裡照成橘色，看信時調暗
    const glow0 = this.glow.intensity
    void t.tween(
      1.4,
      (k) => {
        this.peekLight.intensity = k * 0.9
        this.glow.intensity = lerp(glow0, 2, k)
      },
      ease.inOut,
    )
    await t.tween(1.4, (k) => (this.tipK = k), softBack)
    await t.wait(0.45)

    // 2) 信封從內袋裡抽出來
    sfx.paper()
    const s0 = env.position.clone()
    const s1 = new THREE.Vector3(0, ENVELOPE.h * 1.1, 0.04)
    await t.tween(0.9, (k) => env.position.lerpVectors(s0, s1, k), ease.inOut)

    // 3) 信封飛到鏡頭前，轉成正對畫面
    this.scene.attach(env)
    const e0 = env.position.clone()
    const q0 = env.quaternion.clone()
    await t.tween(
      1.1,
      (k) => {
        env.position.lerpVectors(e0, this.show.env, k)
        env.position.addScaledVector(this.show.down, -Math.sin(k * Math.PI) * 0.15)
        env.quaternion.slerpQuaternions(q0, this.show.q, k)
      },
      ease.inOut,
    )
    await t.wait(0.2)

    // 4) 打開封口
    sfx.paper()
    await t.tween(0.65, (k) => this.kit.setFlap(k), ease.inOut)

    // 5) 信紙從信封裡抽出來
    sfx.paper()
    const l0 = letter.position.clone()
    const l1 = l0.clone().add(new THREE.Vector3(0, ENVELOPE.h * 0.95, 0))
    await t.tween(0.85, (k) => letter.position.lerpVectors(l0, l1, k), ease.inOut)

    // 6) 信紙移到鏡頭正前方，信封往下退出畫面
    this.scene.attach(letter)
    const lStart = letter.position.clone()
    const qStart = letter.quaternion.clone()
    const eStart = env.position.clone()
    const eEnd = eStart.clone().addScaledVector(this.show.down, 1.6)
    await t.tween(
      1.0,
      (k) => {
        letter.position.lerpVectors(lStart, this.show.letter, k)
        letter.quaternion.slerpQuaternions(qStart, this.show.q, k)
        env.position.lerpVectors(eStart, eEnd, k)
      },
      ease.inOut,
    )
    env.visible = false

    // 7) 攤開信紙：先翻開上面那格，再翻開下面那格
    sfx.paper()
    await t.tween(0.6, (k) => this.kit.setFold(1 - k, 1), ease.inOut)
    sfx.paper()
    await t.tween(0.6, (k) => this.kit.setFold(0, 1 - k), ease.inOut)
    await t.wait(0.3)
    this.setStep('letter')
  }

  /** 算出「包包倒下來之後」看進包口的鏡頭位置，以及信封、信紙在鏡頭前的展示位置 */
  private computeTipView() {
    const model = this.bagModel!
    // 包包倒下來之後的姿勢（不含漂浮、搖擺）
    const pos = new THREE.Vector3(0, this.bagRestY(), 0)
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(TIP, 0, 0))
    const m = new THREE.Matrix4().compose(pos, q, new THREE.Vector3(1, 1, 1))
    const look = model.slot.position
      .clone()
      .add(new THREE.Vector3(0, ENVELOPE.h * 0.25, 0))
      .applyMatrix4(m)
    // 從包口的方向、稍微偏向內袋那面看進去
    // 從包口斜斜地看向後片內側（內袋那面）；包包倒了 45° 左右，所以鏡頭幾乎是水平的
    const dir = new THREE.Vector3(0, 0.8, 0.6).applyQuaternion(q).normalize()
    const w = this.bagHeight() * this.bagAspect
    const d = this.fitDistance(w * 0.46, w * 0.46)
    this.freeLook.copy(look)
    this.freePos.copy(look).addScaledVector(dir, d)
    this.peekLight.position
      .copy(look)
      .addScaledVector(dir, 1.6)
      .add(new THREE.Vector3(0.6, 0.8, 0))

    // 鏡頭的朝向 = 展示中的信封 / 信紙的朝向（正面朝鏡頭）
    const cam = new THREE.Matrix4().lookAt(this.freePos, this.freeLook, new THREE.Vector3(0, 1, 0))
    this.show.q.setFromRotationMatrix(cam)
    const forward = this.freeLook.clone().sub(this.freePos).normalize()
    this.show.down.set(0, -1, 0).applyQuaternion(this.show.q)
    this.show.env.copy(this.freePos).addScaledVector(forward, this.fitDistance(ENVELOPE.w * 0.62, ENVELOPE.h * 1.3))
    this.show.letter.copy(this.freePos).addScaledVector(forward, this.fitDistance(LETTER.w * 0.56, LETTER.panel * 1.5 * 1.06))
  }

  /** 讓寬 2*halfW、高 2*halfH 的東西剛好塞進畫面的鏡頭距離 */
  private fitDistance(halfW: number, halfH: number) {
    const vHalf = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const hHalf = Math.atan(Math.tan(vHalf) * this.camera.aspect)
    return Math.max(halfH / Math.tan(vHalf), halfW / Math.tan(hHalf))
  }

  /** k: 0 = 在盒子裡, 1 = 浮在盒子上方 */
  private placeBag(k: number) {
    if (!this.bag) return
    const h = this.bagHeight()
    const inside = this.boxBaseY + h / 2 - 0.2
    const above = this.bagRestY()
    this.bag.position.y = lerp(inside, above, k)
    this.bag.scale.setScalar(lerp(0.5, 1, Math.min(k, 1)))
    if (this.halo) {
      // 放在包包後面夠遠的地方：包包轉起來時，遠的那一側才不會穿到光暈後面、被染成一片米色
      this.halo.position.set(0, this.bag.position.y, -1.6)
      ;(this.halo.material as THREE.MeshBasicMaterial).opacity = Math.min(1, Math.max(0, k)) * (1 - this.tipK)
    }
  }

  /** 包包浮在盒子上方時的中心高度 */
  private bagRestY() {
    return this.boxBaseY + this.box.height + this.bagHeight() / 2 + 0.15
  }

  private bagHeight() {
    return this.bagAspect >= 1 ? 2.6 / this.bagAspect : 2.6
  }

  private loadBag() {
    const loader = new THREE.ImageLoader()
    const load = (url: string) => new Promise<HTMLImageElement | null>((resolve) => loader.load(url, resolve, undefined, () => resolve(null)))
    void Promise.all([load(this.bagUrl), content.bagBackImage ? load(content.bagBackImage) : Promise.resolve(null)]).then(([img, backImg]) => {
      if (this.disposed || !img) return
      const source = this.removeBackground ? keyOutBackground(img) : toCanvas(img)
      // 背面照：去背、左右翻過來（從背後看左右是反的），再拉成跟正面照一樣的大小
      let backSource: HTMLCanvasElement | null = null
      if (backImg) {
        const keyed = this.removeBackground ? keyOutBackground(backImg) : toCanvas(backImg)
        backSource = document.createElement('canvas')
        backSource.width = source.width
        backSource.height = source.height
        const bg = backSource.getContext('2d')!
        bg.translate(source.width, 0)
        bg.scale(-1, 1)
        bg.drawImage(keyed, 0, 0, source.width, source.height)
      }
      const tex = new THREE.Texture(source)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 4
      tex.needsUpdate = true
      this.bagAspect = source.width / source.height || 1
      const h = this.bagHeight()
      const w = h * this.bagAspect
      // 照片充氣成 3D 包包；信封插在後片內側的內袋裡
      this.bagModel = buildBagModel(source, tex, w, h, backSource)
      this.bagModel.slot.add(this.kit.envelope)
      this.bag = this.bagModel.group
      this.bag.visible = this.bagRevealed
      this.scene.add(this.bag)
      // 包包後面的暖色光暈，讓深色皮革在深色背景上跳出來
      this.halo = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 2.8, h * 2.2),
        new THREE.MeshBasicMaterial({
          map: makeHaloTexture(),
          transparent: true,
          depthWrite: false,
          toneMapped: false,
          opacity: 0,
        }),
      )
      this.halo.visible = this.bagRevealed
      this.scene.add(this.halo)
      this.placeBag(this.bagRevealed ? 1 : 0)
    })
  }

  private burstSparks() {
    const pos = this.sparks.geometry.getAttribute('position') as THREE.BufferAttribute
    const top = this.boxBaseY + this.box.height * 0.8
    for (let i = 0; i < SPARKS; i++) {
      pos.setXYZ(i, (Math.random() - 0.5) * 0.8, top, (Math.random() - 0.5) * 0.8)
      const a = Math.random() * Math.PI * 2
      const s = 0.6 + Math.random() * 1.8
      this.sparkVel[i * 3] = Math.cos(a) * s * 0.6
      this.sparkVel[i * 3 + 1] = 2 + Math.random() * 3.5
      this.sparkVel[i * 3 + 2] = Math.sin(a) * s * 0.6
      this.sparkLife[i] = 1.5 + Math.random() * 2.5
    }
    pos.needsUpdate = true
    this.sparks.visible = true
    this.sparkActive = true
  }

  private updateSparks(dt: number) {
    if (!this.sparkActive) return
    const pos = this.sparks.geometry.getAttribute('position') as THREE.BufferAttribute
    let alive = 0
    for (let i = 0; i < SPARKS; i++) {
      if (this.sparkLife[i] <= 0) continue
      this.sparkLife[i] -= dt
      if (this.sparkLife[i] <= 0) {
        // 開蓋那一下噴完就結束，不會一直冒：熄掉的亮粉移出畫面
        pos.setXYZ(i, 0, -100, 0)
        continue
      }
      alive++
      this.sparkVel[i * 3 + 1] -= dt * 1.2
      this.sparkVel[i * 3 + 1] = Math.max(this.sparkVel[i * 3 + 1], -0.4)
      pos.setXYZ(
        i,
        pos.getX(i) + this.sparkVel[i * 3] * dt,
        pos.getY(i) + this.sparkVel[i * 3 + 1] * dt,
        pos.getZ(i) + this.sparkVel[i * 3 + 2] * dt,
      )
    }
    pos.needsUpdate = true
    ;(this.sparks.material as THREE.PointsMaterial).opacity = 0.75 + Math.sin(this.elapsed * 8) * 0.25
    if (alive === 0) {
      this.sparks.visible = false
      this.sparkActive = false
    }
  }

  private makeSparkTexture() {
    const c = document.createElement('canvas')
    c.width = c.height = 64
    const g = c.getContext('2d')!
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.3, 'rgba(255,230,160,0.8)')
    grad.addColorStop(1, 'rgba(255,200,100,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }

  private resize() {
    const w = this.container.clientWidth
    const h = this.container.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    const vHalf = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const hHalf = Math.atan(Math.tan(vHalf) * this.camera.aspect)
    this.camDist = Math.max(2.4 / Math.tan(vHalf), 2.1 / Math.tan(hHalf))
    this.camera.updateProjectionMatrix()
  }

  private updateCamera() {
    const sway = Math.sin(this.elapsed * 0.4) * 0.15 * (1 - this.freeBlend)
    const ty = lerp(1.0, 2.6, this.camLift)
    const pitch = lerp(0.58, 0.12, this.camLift) // 看盒子時高一點，蓋子上的字才看得到
    this.camTarget.set(0, ty, 0)
    this.camera.position.set(
      Math.sin(sway) * this.camDist,
      ty + Math.sin(pitch) * this.camDist,
      Math.cos(sway) * Math.cos(pitch) * this.camDist,
    )
    // 看包包內袋時：從環繞鏡頭平滑地移到固定的位置
    if (this.freeBlend > 0) {
      this.camera.position.lerp(this.freePos, this.freeBlend)
      this.camTarget.lerp(this.freeLook, this.freeBlend)
    }
    this.camera.lookAt(this.camTarget)
  }

  private loop = () => {
    if (this.disposed) return
    this.raf = requestAnimationFrame(this.loop)
    const dt = Math.min(this.clock.getDelta(), 0.05)
    this.elapsed += dt
    this.tweener.update(dt)

    // 還沒打開前，盒子輕輕呼吸，提示可以點
    if (this.step === 'ribbon' || this.step === 'lid') {
      const s = 1 + Math.sin(this.elapsed * 3) * 0.015
      this.box.group.scale.set(s, 1 / s, s)
    }
    // 包包浮在空中，輕輕擺動，永遠大致面向鏡頭
    if (this.bag && (this.step === 'revealed' || this.step === 'peeking' || this.step === 'letter')) {
      // 倒下來的時候停止搖擺、漂浮
      const still = 1 - this.tipK
      // 慣性旋轉，慢慢停下來
      if (!this.spin.dragging && this.spin.vYaw) {
        this.spin.yaw += this.spin.vYaw * dt
        this.spin.vYaw *= Math.exp(-2.2 * dt)
        if (Math.abs(this.spin.vYaw) < 0.05) this.spin.vYaw = 0
      }
      // 正在轉的時候不要再加自動搖擺
      const sway = Math.sin(this.elapsed * 0.8) * 0.25 * still * (this.spin.dragging || this.spin.vYaw ? 0 : 1)
      this.bag.rotation.set(this.tipK * TIP + this.spin.pitch, this.spin.yaw + sway, 0)
      this.placeBag(1)
      this.bag.position.y += Math.sin(this.elapsed * 1.6) * 0.06 * still
    }
    // 盒子的暖光（最亮 14）會把包包內裡照成橘色：光越亮，內裡顏色越深
    if (this.bagModel) {
      const k = clamp((this.glow.intensity - 2) / 12, 0, 1)
      this.bagModel.lining.color.lerpColors(LINING, LINING_IN_GLOW, k)
    }
    this.updateSparks(dt)
    this.updateCamera()
    this.renderer.render(this.scene, this.camera)
  }
}

/**
 * 商品照是淺灰底：把接近底色的像素變透明（軟邊），再裁掉多餘的空白。
 * 用全域色鍵而不是 flood fill，提把圍起來的那塊底色也能去掉。
 */
function keyOutBackground(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth
  const h = img.naturalHeight
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d', { willReadFrequently: true })!
  g.drawImage(img, 0, 0)
  const data = g.getImageData(0, 0, w, h)
  const d = data.data
  const [br, bg, bb] = [d[0], d[1], d[2]]
  let minX = w
  let minY = h
  let maxX = 0
  let maxY = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const r = d[i]
      const gg = d[i + 1]
      const b = d[i + 2]
      const dist = Math.max(Math.abs(r - br), Math.abs(gg - bg), Math.abs(b - bb))
      let a = Math.min(1, Math.max(0, (dist - 6) / 34))
      // 商品照地上的灰色陰影：亮、又幾乎沒有彩度 → 也當成背景
      const lum = 0.299 * r + 0.587 * gg + 0.114 * b
      const sat = Math.max(r, gg, b) - Math.min(r, gg, b)
      if (lum > 140 && sat < 16) a = 0
      if (a > 0 && a < 1) {
        // 去掉邊緣混到的灰底（避免深色背景上出現白邊）
        d[i] = Math.min(255, Math.max(0, (r - (1 - a) * br) / a))
        d[i + 1] = Math.min(255, Math.max(0, (gg - (1 - a) * bg) / a))
        d[i + 2] = Math.min(255, Math.max(0, (b - (1 - a) * bb) / a))
      }
      d[i + 3] = a * 255
      if (a > 0.5) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  g.putImageData(data, 0, 0)
  if (maxX <= minX || maxY <= minY) return c
  const pad = 8
  const cx = Math.max(0, minX - pad)
  const cy = Math.max(0, minY - pad)
  const cw = Math.min(w, maxX + pad) - cx
  const ch = Math.min(h, maxY + pad) - cy
  const out = document.createElement('canvas')
  out.width = cw
  out.height = ch
  out.getContext('2d')!.drawImage(c, cx, cy, cw, ch, 0, 0, cw, ch)
  return out
}

function makeHaloTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255, 226, 180, 0.55)')
  grad.addColorStop(0.45, 'rgba(230, 180, 120, 0.22)')
  grad.addColorStop(1, 'rgba(200, 150, 90, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function toCanvas(img: HTMLImageElement) {
  const c = document.createElement('canvas')
  c.width = img.naturalWidth
  c.height = img.naturalHeight
  c.getContext('2d')!.drawImage(img, 0, 0)
  return c
}
