<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <header class="site-header flex items-center justify-between">
    <a
      class="group interactive flex items-center gap-2.25 text-brand font-black mobile:gap-1.25 mobile:text-brand-mobile compact:gap-0"
      href="./"
      aria-label="صفحه اصلی امیرحسین"
    >
      <AppIcon name="code" class="icon-motion icon-code mobile:w-7 compact:w-8.25" />
      <span class="compact:hidden">امیرحسین</span>
    </a>
    <nav class="site-nav flex items-center" aria-label="منوی اصلی">
      <a class="interactive nav-current" href="./" aria-current="page">خانه</a>
      <button type="button" class="interactive" popovertarget="projects">پروژه‌ها</button>
      <button type="button" class="interactive" popovertarget="about">درباره من</button>
    </nav>
    <a class="group interactive button-contact" :href="profile.links.telegram">
      تماس با من
      <AppIcon name="diagonal-arrow" class="icon-motion icon-diagonal" />
    </a>
  </header>
</template>
