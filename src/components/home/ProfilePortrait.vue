<script setup>
import portrait from '@/assets/images/amirhossein.webp'
import { profile } from '@/data/profile'
</script>

<template>
  <figure class="portrait group motion-safe:animate-enter-portrait relative mx-auto my-0">
    <img
      class="portrait-motion block h-auto w-full rounded-portrait grayscale"
      :src="portrait"
      width="1254"
      height="1254"
      :alt="profile.name"
      fetchpriority="high"
    >
    <figcaption
      class="portrait-caption portrait-motion absolute flex items-center gap-3 font-mono text-action-tablet text-surface"
      dir="ltr"
    >
      <span class="text-brand-mobile font-bold" aria-hidden="true">&gt;_</span> @{{ profile.username }}
    </figcaption>
  </figure>
</template>
