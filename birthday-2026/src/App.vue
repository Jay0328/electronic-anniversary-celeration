<script setup lang="ts">
import { ref } from 'vue'
import IntroView from './components/IntroView.vue'
import ClawView from './components/ClawView.vue'
import GiftView from './components/GiftView.vue'

type Stage = 'intro' | 'claw' | 'gift'

// 測試用：網址加上 ?stage=claw 或 ?stage=gift 可以直接跳到那一段
const initial = new URLSearchParams(location.search).get('stage') as Stage | null
const stage = ref<Stage>(initial && ['intro', 'claw', 'gift'].includes(initial) ? initial : 'intro')
</script>

<template>
  <Transition name="fade" mode="out-in">
    <IntroView v-if="stage === 'intro'" @start="stage = 'claw'" />
    <ClawView v-else-if="stage === 'claw'" @won="stage = 'gift'" />
    <GiftView v-else />
  </Transition>
</template>
