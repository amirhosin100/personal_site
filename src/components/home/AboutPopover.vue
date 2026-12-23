<script setup>
import BasePopover from '@/components/ui/BasePopover.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <BasePopover id="about" title="درباره من">
    <p class="m-0 max-w-[24em] text-[clamp(16px,1.35vw,20px)] leading-[2] font-normal text-[#555]">{{ profile.biography }}</p>
    <a :href="profile.links.telegram">پیام در تلگرام ↖</a>
  </BasePopover>
</template>
