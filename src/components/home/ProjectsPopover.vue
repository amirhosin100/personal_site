<script setup>
import BasePopover from '@/components/ui/BasePopover.vue'
import { projects } from '@/data/projects'
import { profile } from '@/data/profile'
</script>

<template>
  <BasePopover id="projects" title="پروژه‌های منتخب">
    <a v-for="project in projects" :key="project.name" :href="project.url">
      <b>{{ project.name }}</b>
      {{ project.description }} ↖
    </a>
    <a :href="profile.links.repositories">همهٔ پروژه‌ها در گیت‌هاب ↖</a>
  </BasePopover>
</template>
