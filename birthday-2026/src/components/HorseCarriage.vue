<script setup lang="ts">
// Coach 經典馬車 logo（官方圖去背後的單色剪影），用 CSS mask 上色，顏色跟著 currentColor
import emblem from '@/assets/horse-carriage.png'

const props = defineProps<{ size?: number }>()
const ASPECT = 180 / 414
</script>

<template>
  <span
    class="emblem"
    aria-hidden="true"
    :style="{
      width: `${props.size ?? 80}px`,
      height: `${(props.size ?? 80) * ASPECT}px`,
      '--emblem': `url(${emblem})`,
    }"
  />
</template>

<style scoped>
.emblem {
  display: block;
  background: currentColor;
  -webkit-mask: var(--emblem) center / contain no-repeat;
  mask: var(--emblem) center / contain no-repeat;
}
</style>
