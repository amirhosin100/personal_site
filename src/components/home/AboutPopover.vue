<script setup>
import BasePopover from '@/components/ui/BasePopover.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <BasePopover id="about" title="درباره من">
    <p class="body-copy">{{ profile.biography }}</p>
    <a :href="profile.links.telegram">پیام در تلگرام ↖</a>
  </BasePopover>
</template>
