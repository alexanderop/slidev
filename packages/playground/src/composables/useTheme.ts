import { computed, ref, watchEffect } from 'vue'

type Mode = 'light' | 'dark'
type ColorScheme = 'green' | 'blue' | 'rose' | 'neutral'

const mode = ref<Mode>((localStorage.getItem('slidev-playground-mode') as Mode) || 'light')
const colorScheme = ref<ColorScheme>((localStorage.getItem('slidev-playground-scheme') as ColorScheme) || 'green')

watchEffect(() => {
  localStorage.setItem('slidev-playground-mode', mode.value)
  localStorage.setItem('slidev-playground-scheme', colorScheme.value)
})

const themeClass = computed(() => `theme-${mode.value} scheme-${colorScheme.value}`)

export function useTheme() {
  function toggleMode() {
    mode.value = mode.value === 'light' ? 'dark' : 'light'
  }
  function setScheme(s: ColorScheme) {
    colorScheme.value = s
  }
  return { mode, colorScheme, themeClass, toggleMode, setScheme }
}
