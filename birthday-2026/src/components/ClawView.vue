<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { ClawMachineScene, type ClawEvent } from '@/three/clawMachine'
import { haptic } from '@/utils/haptic'
import { sfx, unlockAudio } from '@/utils/sfx'
import HorseCarriage from './HorseCarriage.vue'
import { content } from '@/content'

const emit = defineEmits<{ won: [] }>()

type Dir = 'up' | 'down' | 'left' | 'right'
const DIRS: { dir: Dir; rotate: number }[] = [
  { dir: 'up', rotate: 0 },
  { dir: 'left', rotate: -90 },
  { dir: 'right', rotate: 90 },
  { dir: 'down', rotate: 180 },
]

const host = ref<HTMLDivElement>()
const busy = ref(false)
const won = ref(false)
const attempts = ref(0)
const message = ref('')
const messageTone = ref<'info' | 'fail' | 'win'>('info')
const messageKey = ref(0)
const viewName = ref('FRONT')
const held = new Set<Dir>()
let scene: ClawMachineScene | null = null

function say(text: string, tone: 'info' | 'fail' | 'win') {
  message.value = text
  messageTone.value = tone
  messageKey.value++
}

function onEvent(e: ClawEvent) {
  switch (e.type) {
    case 'busy':
      busy.value = e.busy
      break
    case 'attempt':
      attempts.value = e.count
      break
    case 'message':
      say(e.text, e.tone)
      break
    case 'won':
      won.value = true
      setTimeout(() => emit('won'), 2200)
      break
  }
}

function updateMove() {
  const dx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0)
  const dz = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0)
  scene?.setMove(dx, dz)
}

function press(dir: Dir, e: PointerEvent) {
  unlockAudio()
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
  held.add(dir)
  haptic()
  sfx.click()
  updateMove()
}

function release(dir: Dir) {
  held.delete(dir)
  updateMove()
}

function grab() {
  if (busy.value || won.value) return
  unlockAudio()
  haptic()
  held.clear()
  updateMove()
  message.value = ''
  void scene?.grab()
}

function switchView() {
  unlockAudio()
  haptic()
  sfx.click()
  if (scene) viewName.value = scene.cycleView()
}

// 鍵盤操作（電腦上測試用）：方向鍵移動、空白鍵或 Enter 抓
const KEY_DIRS: Record<string, Dir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }
function onKeyDown(e: KeyboardEvent) {
  const dir = KEY_DIRS[e.key]
  if (dir) {
    e.preventDefault()
    if (busy.value || e.repeat) return
    held.add(dir)
    updateMove()
  } else if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault()
    grab()
  }
}
function onKeyUp(e: KeyboardEvent) {
  const dir = KEY_DIRS[e.key]
  if (dir) release(dir)
}

onMounted(() => {
  scene = new ClawMachineScene(host.value!, onEvent)
  if (import.meta.env.DEV) (window as unknown as { __claw: unknown }).__claw = scene
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('keyup', onKeyUp)
  scene?.dispose()
})
</script>

<template>
  <main class="claw">
    <div ref="host" class="stage" />

    <header class="hud">
      <span class="badge">
        <small>TRY</small>
        {{ String(attempts).padStart(2, '0') }}
      </span>
      <button class="badge view-btn" @click="switchView">
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M3 8h3l2-3h8l2 3h3v11H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          <circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="1.6" />
        </svg>
        {{ viewName }}
      </button>
    </header>

    <Transition name="pop" mode="out-in">
      <div v-if="message" :key="messageKey" class="toast" :class="messageTone">{{ message }}</div>
    </Transition>

    <section class="panel leather-panel">
      <div class="dpad">
        <button
          v-for="d in DIRS"
          :key="d.dir"
          :class="['key', d.dir]"
          :disabled="busy"
          :aria-label="d.dir"
          @pointerdown.prevent="press(d.dir, $event)"
          @pointerup="release(d.dir)"
          @pointercancel="release(d.dir)"
          @lostpointercapture="release(d.dir)"
          @contextmenu.prevent
        >
          <svg viewBox="0 0 24 24" width="20" height="20" :style="{ transform: `rotate(${d.rotate}deg)` }" aria-hidden="true">
            <path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <span class="dpad-center" />
      </div>
      <button class="grab" :disabled="busy" aria-label="grab" @click="grab">
        <HorseCarriage :size="86" />
      </button>
    </section>

    <Transition name="fade">
      <div v-if="won" class="win-overlay">
        <p class="win-est">{{ content.script.winOverlay.kicker }}</p>
        <p class="win-title brass-text">{{ content.script.winOverlay.title }}</p>
        <span class="win-rule" />
        <small>{{ content.script.winOverlay.sub }}</small>
      </div>
    </Transition>
  </main>
</template>

<style scoped>
.claw {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--espresso);
}
.stage {
  position: relative;
  flex: 1;
  min-height: 0;
}

/* ---- HUD ---- */
.hud {
  position: absolute;
  top: calc(env(safe-area-inset-top) + 10px);
  left: 12px;
  right: 12px;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid rgba(201, 163, 90, 0.55);
  background: rgba(26, 15, 10, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  font-family: var(--serif-en);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--brass-light);
}
.badge small {
  font-size: 11px;
  letter-spacing: 0.3em;
  opacity: 0.75;
}
.view-btn {
  pointer-events: auto;
  font-size: 12px;
  letter-spacing: 0.22em;
}
.view-btn:active {
  transform: scale(0.95);
}

/* ---- 提示訊息 ---- */
.toast {
  position: absolute;
  left: 50%;
  bottom: calc(222px + env(safe-area-inset-bottom));
  transform: translateX(-50%);
  width: max-content;
  max-width: calc(100% - 40px);
  padding: 11px 20px;
  border-radius: 4px;
  border-top: 2px solid var(--brass);
  background: rgba(242, 235, 224, 0.96);
  color: var(--chocolate);
  font-family: var(--serif-tc);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
  pointer-events: none;
}
.toast.fail {
  border-top-color: var(--heritage-red);
  color: var(--heritage-red);
}
.toast.win {
  background: var(--chocolate);
  color: var(--brass-light);
  font-size: 18px;
}
.pop-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.pop-leave-active {
  transition: all 0.15s ease;
}
.pop-enter-from {
  opacity: 0;
  transform: translate(-50%, 10px);
}
.pop-leave-to {
  opacity: 0;
}

/* ---- 操作面板 ---- */
.panel {
  flex: none;
  height: calc(204px + env(safe-area-inset-bottom));
  padding: 20px 30px calc(env(safe-area-inset-bottom) + 18px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 26px 26px 0 0;
  border-top: 2px solid var(--brass);
  box-shadow: 0 -14px 34px rgba(0, 0, 0, 0.5);
}
.panel::after {
  bottom: -20px; /* 車縫線只畫上面三邊 */
}
.dpad {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 50px);
  grid-template-rows: repeat(3, 50px);
  gap: 5px;
  z-index: 1;
}
.dpad-center {
  grid-area: 2 / 2;
  align-self: center;
  justify-self: center;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fbecbd, var(--brass) 60%, var(--brass-dark));
}
.key {
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 12px;
  color: var(--brass-dark);
  background: linear-gradient(180deg, #fbf6ee 0%, var(--chalk) 60%, var(--cream) 100%);
  box-shadow:
    inset 0 0 0 1px rgba(140, 109, 47, 0.35),
    0 4px 0 #b9a68c,
    0 6px 12px rgba(0, 0, 0, 0.35);
  touch-action: none;
}
.key svg {
  display: block;
}
.key:active:not(:disabled) {
  transform: translateY(3px);
  box-shadow:
    inset 0 0 0 1px rgba(140, 109, 47, 0.35),
    0 1px 0 #b9a68c;
}
.key:disabled,
.grab:disabled {
  opacity: 0.5;
}
.up {
  grid-area: 1 / 2;
}
.left {
  grid-area: 2 / 1;
}
.right {
  grid-area: 2 / 3;
}
.down {
  grid-area: 3 / 2;
}
.grab {
  position: relative;
  z-index: 1;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  color: #4a3410;
  background: radial-gradient(circle at 35% 28%, #fdf0c4 0%, #e2c27a 38%, var(--brass) 62%, #9a7735 100%);
  box-shadow:
    inset 0 0 0 5px rgba(255, 240, 200, 0.35),
    inset 0 0 0 7px rgba(140, 109, 47, 0.5),
    0 7px 0 #6e521f,
    0 12px 24px rgba(0, 0, 0, 0.5);
  transition: transform 0.08s;
}
.grab:active:not(:disabled) {
  transform: translateY(5px);
  box-shadow:
    inset 0 0 0 5px rgba(255, 240, 200, 0.35),
    inset 0 0 0 7px rgba(140, 109, 47, 0.5),
    0 2px 0 #6e521f;
}
.grab > * {
  margin-top: -2px;
  filter: drop-shadow(0 1px 0 rgba(255, 240, 200, 0.45));
}

/* ---- 抓到了（class 不能叫 .win：提示泡泡的 tone 也叫 win，會吃到這裡的全螢幕樣式） ---- */
.win-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(26, 15, 10, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  font-family: var(--serif-tc);
}
.win-est {
  margin: 0;
  font-family: var(--serif-en);
  font-size: 12px;
  letter-spacing: 0.5em;
  color: var(--brass-light);
  opacity: 0.8;
}
.win-title {
  margin: 10px 0 0;
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 0.2em;
  margin-right: -0.2em;
  animation: rise 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.win-rule {
  width: 56px;
  height: 1px;
  margin: 14px 0;
  background: var(--brass);
}
.win-overlay small {
  font-size: 14px;
  letter-spacing: 0.2em;
  color: var(--cream);
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.9);
  }
}
</style>
