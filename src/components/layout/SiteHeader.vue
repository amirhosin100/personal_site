<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <header class="flex h-[104px] items-center justify-between border-b [border-bottom-style:solid] border-[#ddd] mobile:h-[82px]">
    <a
      class="group transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97] flex items-center gap-[9px] text-[26px] font-black mobile:gap-[5px] mobile:text-[20px] compact:gap-0 compact:text-[0px]"
      href="./"
      aria-label="صفحه اصلی امیرحسین"
    >
      <AppIcon name="code" :width="40" :height="36" class="transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transform-none motion-reduce:transition-none mobile:w-[28px] compact:w-[33px]" />
      امیرحسین
    </a>
    <nav class="flex items-center gap-[clamp(26px,4vw,66px)] mobile:gap-[15px]" aria-label="منوی اصلی">
      <a
        class="relative transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97] font-extrabold after:absolute after:top-[106%] after:right-[calc(50%-3px)] after:size-[6px] after:rounded-full after:bg-current after:content-[''] mobile:hidden"
        href="./"
        aria-current="page"
      >خانه</a>
      <button class="relative transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97]" popovertarget="projects">پروژه‌ها</button>
      <button class="relative transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97]" popovertarget="about">درباره من</button>
    </nav>
    <a
      class="group transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97] hover:-translate-y-0.5 hover:bg-ink hover:text-white flex items-center gap-[16px] rounded-[50px] border border-solid border-current px-[22px] py-[9px] font-[650] mobile:gap-[5px] mobile:px-[10px] mobile:py-[7px]"
      :href="profile.links.telegram"
    >
      تماس با من
      <AppIcon name="diagonal-arrow" :width="19" :height="19" class="transition-transform duration-300 group-hover:-translate-x-[3px] group-hover:-translate-y-[3px] motion-reduce:transform-none motion-reduce:transition-none" />
    </a>
  </header>
</template>
