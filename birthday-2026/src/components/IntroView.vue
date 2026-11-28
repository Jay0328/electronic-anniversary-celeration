<script setup lang="ts">
import { ref } from 'vue'
import { content } from '@/content'
import { sfx, unlockAudio } from '@/utils/sfx'
import { haptic } from '@/utils/haptic'
import HorseCarriage from './HorseCarriage.vue'

const emit = defineEmits<{ start: [] }>()
const inserting = ref(false)
const landed = ref(false)

// 動畫時間軸（跟 CSS 的 @keyframes turn / drop 對齊）：拿起 → 一邊轉成側面一邊開始往下 → 加速掉進孔裡
// 90% 時硬幣整枚剛好進到孔裡（ease-in 曲線算出來的）
const INSERT_MS = 1000
function insertCoin() {
  if (inserting.value) return
  unlockAudio()
  haptic()
  inserting.value = true
  setTimeout(() => {
    // 硬幣掉進去的瞬間：叮一聲、震一下、投幣孔亮一下
    sfx.coin()
    haptic()
    landed.value = true
  }, INSERT_MS * 0.9)
  setTimeout(() => emit('start'), INSERT_MS + 550)
}
</script>

<template>
  <main class="intro leather-bg">
    <p class="est">{{ content.intro.est }}</p>

    <!-- 掛在珠鍊上的皮革吊牌 -->
    <div class="hang">
      <div class="chain" />
      <div class="tag">
        <span class="grommet" />
        <span class="tag-title wordmark">{{ content.intro.title }}</span>
        <span class="tag-age wordmark brass-text">{{ content.intro.age }}</span>
      </div>
    </div>

    <!-- 點硬幣就開始 -->
    <div class="slot-wrap">
      <!-- 硬幣只會畫到投幣孔上緣為止：往下滑就像真的掉進孔裡 -->
      <div class="coin-clip">
        <!-- 外層負責上下漂浮；按下去時停在當下的位置，硬幣才不會先跳回原位再投 -->
        <div class="coin-float" :class="{ paused: inserting }">
          <button class="coin" :class="{ in: inserting }" :disabled="inserting" aria-label="投幣開始" @click="insertCoin">
            <HorseCarriage :size="50" />
          </button>
        </div>
      </div>
      <div class="slot" :class="{ hit: landed }"><div class="slot-hole" /></div>
    </div>
  </main>
</template>

<style scoped>
.intro {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: calc(env(safe-area-inset-top) + 16px) 24px calc(env(safe-area-inset-bottom) + 20px);
  text-align: center;
  overflow: hidden;
}
.leather-bg {
  background:
    radial-gradient(90% 60% at 50% 35%, rgba(255, 214, 160, 0.1), transparent 70%),
    var(--signature-dark) 0 0 / auto 84px,
    linear-gradient(180deg, #2a150d 0%, var(--espresso) 100%);
}
.est {
  margin: 0 0 18px;
  font-family: var(--serif-en);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: 0.5em;
  color: var(--brass-light);
  opacity: 0.8;
}

/* ---- 吊牌 ---- */
.hang {
  display: flex;
  flex-direction: column;
  align-items: center;
  transform-origin: 50% 0;
  animation: swing 4s ease-in-out infinite;
}
@keyframes swing {
  0%,
  100% {
    transform: rotate(-2.5deg);
  }
  50% {
    transform: rotate(2.5deg);
  }
}
.chain {
  width: 4px;
  height: 46px;
  background: radial-gradient(circle, var(--brass-light) 1.6px, transparent 2px) 0 0 / 4px 6px repeat-y;
}
.tag {
  position: relative;
  width: 196px;
  height: 250px;
  margin-top: -6px;
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 22px 22px 16px 16px;
  background:
    radial-gradient(120% 80% at 30% 15%, rgba(255, 220, 180, 0.16), transparent 60%),
    linear-gradient(160deg, #5a2c1c 0%, var(--brooklyn) 45%, #321810 100%);
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.35),
    inset 0 2px 0 rgba(255, 230, 200, 0.12),
    0 24px 50px rgba(0, 0, 0, 0.55);
}
.tag::after {
  content: '';
  position: absolute;
  inset: 9px;
  border: 1.5px dashed var(--stitch);
  border-radius: 16px 16px 11px 11px;
}
.grommet {
  position: absolute;
  top: 16px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--espresso);
  box-shadow:
    0 0 0 4px var(--brass),
    0 0 0 5px var(--brass-dark);
}
.tag-title {
  font-size: 20px;
  letter-spacing: 0.12em;
  color: var(--brass-light);
}
.tag-age {
  font-size: 78px;
  line-height: 1;
  margin-top: 10px;
  filter: drop-shadow(0 2px 0 rgba(0, 0, 0, 0.4));
}


/* ---- 投幣 ---- */
.slot-wrap {
  position: relative;
  width: 140px;
  height: 170px;
  margin-top: 40px;
}
.slot {
  position: absolute;
  bottom: 0;
  left: 23px;
  width: 94px;
  height: 54px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  z-index: 2;
  background: linear-gradient(180deg, #4e2618, #2e160d);
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.4),
    0 0 0 2px var(--brass-dark),
    0 8px 18px rgba(0, 0, 0, 0.45);
}
.slot::after {
  content: '';
  position: absolute;
  inset: 5px;
  border: 1px dashed var(--stitch);
  border-radius: 8px;
}
.slot-hole {
  width: 8px;
  height: 30px;
  border-radius: 4px;
  background: #0b0604;
  box-shadow: 0 0 0 2px var(--brass);
}
/* 裁切框：底邊剛好在投幣孔上緣（slot 頂 116px + 12px），兩側和上方留空間給光暈 */
.coin-clip {
  position: absolute;
  left: -40px;
  right: -40px;
  top: -40px;
  height: 168px;
  overflow: hidden;
  pointer-events: none;
  z-index: 3;
}
.coin-float {
  position: absolute;
  left: 70px;
  top: 40px;
  width: 80px;
  height: 80px;
  animation: bob 1.6s ease-in-out infinite;
}
.coin-float.paused {
  animation-play-state: paused;
}
.coin {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #6e521f;
  background: radial-gradient(circle at 35% 30%, #fbecbd, #d6b062 55%, #9c7a3c);
  box-shadow:
    inset 0 0 0 3px rgba(140, 109, 47, 0.7),
    0 4px 0 #7a5d27;
  animation: glow 2.4s ease-in-out infinite;
  pointer-events: auto;
}
.coin > * {
  transition: opacity 0.2s;
}
/* 轉成側面時看到的硬幣邊緣（細細的直紋） */
.coin::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    repeating-linear-gradient(180deg, rgba(110, 82, 31, 0.55) 0 2px, rgba(255, 240, 200, 0.35) 2px 4px),
    linear-gradient(90deg, #a88540, #f1dc9f 50%, #a88540);
  opacity: 0;
}
.coin:active:not(:disabled) {
  transform: scale(0.94);
}
/* 轉向和下落分成兩條動畫（scale / translate 各自獨立），下落從頭到尾一路加速、中間不停頓 */
.coin.in {
  animation:
    turn 1s both,
    drop 1s both;
}
.coin.in > * {
  opacity: 0;
  transition: opacity 0.18s 0.14s; /* 等硬幣開始轉向才淡掉 */
}
.coin.in::after {
  animation: edge 1s both;
}
/* 讓硬幣看起來可以按：一圈淡淡的光暈 */
@keyframes glow {
  0%,
  100% {
    box-shadow:
      inset 0 0 0 3px rgba(140, 109, 47, 0.7),
      0 4px 0 #7a5d27,
      0 0 0 0 rgba(234, 209, 147, 0);
  }
  50% {
    box-shadow:
      inset 0 0 0 3px rgba(140, 109, 47, 0.7),
      0 4px 0 #7a5d27,
      0 0 26px 6px rgba(234, 209, 147, 0.35);
  }
}
@keyframes bob {
  50% {
    transform: translateY(-6px);
  }
}
/*
 * 投幣：拿起（放大一點）→ 轉成側面（變細）＋同時開始往下 → 越掉越快滑進孔裡
 * 硬幣上緣原本在 y=40，投幣孔上緣在 y=128：往下 88px 時整枚都進到孔裡了
 */
@keyframes turn {
  0% {
    scale: 1;
    animation-timing-function: cubic-bezier(0.2, 0.8, 0.3, 1);
  }
  15% {
    scale: 1.08;
    animation-timing-function: cubic-bezier(0.45, 0, 0.3, 1);
  }
  40%,
  100% {
    scale: 0.13 1;
  }
}
@keyframes drop {
  0% {
    translate: 0 0;
    animation-timing-function: cubic-bezier(0.2, 0.8, 0.3, 1);
  }
  15% {
    translate: 0 -12px;
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); /* ease-in cubic：像重力一樣越掉越快 */
  }
  100% {
    translate: 0 136px;
  }
}
@keyframes edge {
  0%,
  16% {
    opacity: 0;
  }
  38%,
  100% {
    opacity: 1;
  }
}
/* 硬幣掉進去：投幣孔亮一下、整個投幣座往下沉一點再彈回來 */
.slot.hit {
  animation: slot-hit 0.45s ease-out;
}
.slot.hit .slot-hole {
  animation: hole-flash 0.6s ease-out;
}
@keyframes slot-hit {
  30% {
    transform: translateY(3px);
  }
}
@keyframes hole-flash {
  0% {
    background: #fff3c4;
    box-shadow:
      0 0 0 2px var(--brass),
      0 0 18px 6px rgba(255, 220, 140, 0.7);
  }
  100% {
    background: #0b0604;
    box-shadow:
      0 0 0 2px var(--brass),
      0 0 0 0 rgba(255, 220, 140, 0);
  }
}
</style>
