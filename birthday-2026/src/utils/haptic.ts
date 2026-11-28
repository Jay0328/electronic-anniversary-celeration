// iPhone Safari 不支援 navigator.vibrate。
// 非官方小技巧：iOS 18+ 點擊 <input type="checkbox" switch> 的 label 會觸發一下輕震動。
// 只在使用者點擊的當下呼叫才有效；不支援時就安靜地什麼都不做。

let label: HTMLLabelElement | null = null

export function haptic() {
  try {
    if (typeof navigator.vibrate === 'function') {
      navigator.vibrate(12)
      return
    }
    if (!label) {
      const input = document.createElement('input')
      input.type = 'checkbox'
      input.setAttribute('switch', '')
      input.id = '__haptic_switch'
      input.style.display = 'none'
      label = document.createElement('label')
      label.htmlFor = input.id
      label.style.display = 'none'
      document.body.append(input, label)
    }
    label.click()
  } catch {
    // ignore
  }
}
