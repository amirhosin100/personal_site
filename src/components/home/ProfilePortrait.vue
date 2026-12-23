<script setup>
import portrait from '@/assets/images/amirhossein.png'
import { profile } from '@/data/profile'
</script>

<template>
  <figure class="group motion-safe:animate-enter-page motion-safe:[animation-duration:800ms] relative mx-auto my-0 w-[90%] before:absolute before:bottom-[-6%] before:left-[-6%] before:-z-1 before:size-[38%] before:bg-[radial-gradient(#777_1px,transparent_1.5px)] before:bg-size-[14px_14px] before:bg-position-[0_0] before:content-[''] mobile:w-[86%] mobile:max-w-[430px]">
    <img class="transition duration-500 ease-out group-hover:-translate-y-[5px] motion-reduce:transform-none motion-reduce:transition-none block h-auto w-full rounded-[26px] grayscale" :src="portrait" width="460" height="460" :alt="profile.name">
    <figcaption class="transition-transform duration-500 group-hover:-translate-y-[5px] motion-reduce:transform-none motion-reduce:transition-none absolute bottom-[6%] left-[6%] flex items-center gap-[12px] text-white [font:16px_monospace]" dir="ltr"><span class="text-[20px] font-bold" aria-hidden="true">&gt;_</span> @{{ profile.username }}</figcaption>
  </figure>
</template>
