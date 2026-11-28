import { content } from '@/content'
import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { SIGNATURE_ASPECT, signatureDataUrl, whenFontsReady } from './three/materials'

// 老花暗紋（跟 3D 機台用同一套畫法），提供給 CSS 當背景；C 是用字型畫的，字型載入後會再畫一次
whenFontsReady(() => {
  const root = document.documentElement.style
  root.setProperty('--signature-dark', `url(${signatureDataUrl(240, { bg: null, mark: 'rgba(234, 209, 147, 0.09)' })})`)
  root.setProperty('--signature-light', `url(${signatureDataUrl(240, { bg: null, mark: 'rgba(58, 29, 18, 0.05)' })})`)
  root.setProperty('--signature-aspect', String(SIGNATURE_ASPECT))
})

// 防止 iOS 雙指縮放
document.addEventListener('gesturestart', (e) => e.preventDefault())

createApp(App).mount('#app')

// 娃娃機的物理引擎比較大：畫面出來後就先在背景下載、初始化
if (content.clawPhysics) void import('@/three/clawPhysics').then((m) => m.initPhysics())
