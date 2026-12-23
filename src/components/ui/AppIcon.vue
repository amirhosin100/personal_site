<script>
const icons = {
  menu: { viewBox: '0 0 24 24', size: 'size-icon', path: 'M4 6h16M4 12h16M4 18h16' },
  close: { viewBox: '0 0 24 24', size: 'size-icon', path: 'M6 6l12 12M6 18 18 6' },
  code: { viewBox: '0 0 40 36', size: 'w-icon-code-width h-icon-code-height', path: 'M11 10 3 18l8 8m18-16 8 8-8 8M24 4l-8 28' },
  'diagonal-arrow': { viewBox: '0 0 24 24', size: 'size-icon-diagonal', path: 'M19 19 5 5M5 18V5h13' },
  'arrow-left': { viewBox: '0 0 24 24', size: 'size-icon-arrow', path: 'M22 12H2m8-8-8 8 8 8' },
  github: { viewBox: '0 0 16 16', size: 'size-icon-github', path: 'M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.88.31-1.6.82-2.16-.08-.2-.36-1.02.08-2.13 0 0 .67-.22 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.51.56.82 1.28.82 2.16 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z' },
}
</script>

<script setup>
defineProps({
  name: { type: String, required: true, validator: value => Object.hasOwn(icons, value) },
})
</script>

<template>
  <svg
    :viewBox="icons[name]?.viewBox"
    :class="icons[name]?.size ?? 'size-icon'"
    aria-hidden="true"
    focusable="false"
    :fill="name === 'github' ? 'currentColor' : 'none'"
    :stroke="name === 'github' ? undefined : 'currentColor'"
    :stroke-width="name === 'code' ? 3.5 : 1.7"
  >
    <path :d="icons[name]?.path" />
  </svg>
</template>
