<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { GiftScene, type GiftStep } from '@/three/giftScene'
import { content } from '@/content'
import { haptic } from '@/utils/haptic'
import { unlockAudio } from '@/utils/sfx'

const host = ref<HTMLDivElement>()
const step = ref<GiftStep>('ribbon')
const showPeekHint = ref(false)
let scene: GiftScene | null = null

const hint = computed(() => {
  switch (step.value) {
    case 'ribbon':
      return content.script.untieHint
    case 'lid':
      return content.script.openHint
    case 'revealed':
      return showPeekHint.value ? content.script.peekHint : ''
    default:
      return ''
  }
})

function onStep(s: GiftStep) {
  step.value = s
  if (s === 'revealed') setTimeout(() => (showPeekHint.value = step.value === 'revealed'), 1200)
  else showPeekHint.value = false
}

function backToBag() {
  unlockAudio()
  haptic()
  void scene?.backToBag()
}

// 拖曳 = 轉包包；手指沒怎麼移動才算「點」
let press: { x: number; y: number; lastX: number; lastY: number } | null = null
let dragged = false
function onPointerDown(e: PointerEvent) {
  press = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY }
  dragged = false
}
function onPointerMove(e: PointerEvent) {
  if (!press) return
  if (!dragged && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) dragged = true
  if (dragged) scene?.drag(e.clientX - press.lastX, e.clientY - press.lastY)
  press.lastX = e.clientX
  press.lastY = e.clientY
}
function onPointerUp() {
  press = null
  scene?.release()
}

function tap() {
  // 拖曳結束時瀏覽器也可能送出 click，不能當成點擊
  if (dragged) {
    dragged = false
    return
  }
  unlockAudio()
  if (step.value === 'ribbon' || step.value === 'lid' || step.value === 'revealed') haptic()
  void scene?.tap()
}

onMounted(() => {
  scene = new GiftScene(host.value!, content.bagImage, content.bagRemoveBackground, onStep)
  if (import.meta.env.DEV) (window as unknown as { __gift: unknown }).__gift = scene
})
onBeforeUnmount(() => scene?.dispose())
</script>

<template>
  <main class="gift" @click="tap" @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp">
    <div ref="host" class="stage" />
    <!-- type="transition"：提示文字自己有無限循環的呼吸動畫，不指定的話 Vue 會一直等動畫結束、舊提示消不掉 -->
    <Transition name="fade" mode="out-in" type="transition">
      <p v-if="hint" :key="hint" class="hint">{{ hint }}</p>
    </Transition>
    <!-- 信紙在 3D 裡攤開就是卡片本身（文字在 content.card） -->
    <Transition name="rise">
      <button v-if="step === 'letter'" class="back-btn" @click.stop="backToBag">{{ content.script.closeCard }}</button>
    </Transition>
  </main>
</template>

<style scoped>
.gift {
  position: absolute;
  inset: 0;
  background: var(--espresso);
  /* 拖曳轉包包時不要捲動 / 縮放頁面 */
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.stage {
  position: absolute;
  inset: 0;
}
.hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(env(safe-area-inset-bottom) + 56px);
  margin: 0;
  text-align: center;
  font-family: var(--serif-tc);
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.2em;
  color: var(--brass-light);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6);
  animation: breathe 1.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes breathe {
  50% {
    opacity: 0.55;
  }
}
.back-btn {
  position: absolute;
  left: 50%;
  bottom: calc(env(safe-area-inset-bottom) + 28px);
  transform: translateX(-50%);
  min-width: 200px;
  padding: 13px 30px;
  border: 1px solid var(--brass);
  border-radius: 999px;
  font-family: var(--serif-tc);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.25em;
  text-indent: 0.25em;
  color: var(--brass-light);
  background: rgba(26, 15, 10, 0.75);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
.rise-enter-active {
  transition: all 0.6s 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.rise-leave-active {
  transition: opacity 0.2s;
}
.rise-enter-from {
  opacity: 0;
  transform: translate(-50%, 24px);
}
.rise-leave-to {
  opacity: 0;
}
</style>
