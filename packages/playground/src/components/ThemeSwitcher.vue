<script setup lang="ts">
import { useTheme } from '../composables/useTheme'

const { mode, colorScheme, toggleMode, setScheme } = useTheme()

const schemes = ['green', 'blue', 'rose', 'neutral'] as const
const schemeColors: Record<string, string> = {
  green: '#4FC08D',
  blue: '#42b0ff',
  rose: '#f472b6',
  neutral: '#a0a0a0',
}
</script>

<template>
  <div class="theme-switcher">
    <button class="mode-toggle" :title="mode === 'light' ? 'Switch to dark' : 'Switch to light'" @click="toggleMode">
      {{ mode === 'light' ? '\u2600' : '\u263E' }}
    </button>
    <div class="scheme-dots">
      <button
        v-for="s in schemes"
        :key="s"
        class="scheme-dot"
        :class="{ active: colorScheme === s }"
        :style="{ background: schemeColors[s] }"
        :title="s"
        @click="setScheme(s)"
      />
    </div>
  </div>
</template>

<style scoped>
.theme-switcher {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mode-toggle {
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  color: var(--text);
  transition: background 0.15s;
}

.mode-toggle:hover {
  background: var(--border);
}

.scheme-dots {
  display: flex;
  align-items: center;
  gap: 4px;
}

.scheme-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
  transition:
    border-color 0.15s,
    transform 0.15s;
}

.scheme-dot:hover {
  transform: scale(1.2);
}

.scheme-dot.active {
  border-color: var(--text);
}
</style>
