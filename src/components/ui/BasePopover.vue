<script setup>
import AppIcon from './AppIcon.vue'
import BaseButton from './BaseButton.vue'

defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <aside :id="id" popover :aria-labelledby="`${id}-title`" class="popover">
    <BaseButton
      class="popover-close"
      :popovertarget="id"
      popovertargetaction="hide"
      aria-label="بستن"
      autofocus
    >
      <AppIcon name="close" class="popover-close-icon" />
    </BaseButton>
    <h2 :id="`${id}-title`" class="m-0 mb-5">{{ title }}</h2>
    <slot />
  </aside>
</template>
