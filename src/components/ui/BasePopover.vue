<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <aside :id="id" popover :aria-labelledby="`${id}-title`" class="popover">
    <button
      type="button"
      class="interactive popover-close"
      :popovertarget="id"
      popovertargetaction="hide"
      aria-label="بستن"
      autofocus
    >
      <AppIcon name="close" class="popover-close-icon" />
    </button>
    <h2 :id="`${id}-title`" class="mt-0 mr-0 mb-5 ml-0">{{ title }}</h2>
    <slot />
  </aside>
</template>
