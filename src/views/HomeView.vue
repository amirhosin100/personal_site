<script setup>
import HeroSection from '@/components/home/HeroSection.vue'
import ProjectsPopover from '@/components/home/ProjectsPopover.vue'
import AboutSection from '@/components/home/AboutSection.vue'
</script>

<template>
  <main id="main-content" tabindex="-1">
    <HeroSection />
    <AboutSection />
  </main>
  <ProjectsPopover />
</template>
