<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import ProjectsPopover from '@/components/home/ProjectsPopover.vue'
import AboutPopover from '@/components/home/AboutPopover.vue'
</script>

<template>
  <main id="main-content" tabindex="-1">
    <HeroSection />
  </main>
  <ProjectsPopover />
  <AboutPopover />
</template>
