<script setup>
import html from '@/assets/icons/technologies/html5.svg'
import css from '@/assets/icons/technologies/css3.svg'
import javascript from '@/assets/icons/technologies/javascript.svg'
import tailwind from '@/assets/icons/technologies/tailwindcss.svg'
import vue from '@/assets/icons/technologies/vuejs.svg'
import python from '@/assets/icons/technologies/python.svg'
import django from '@/assets/icons/technologies/django.svg'
import postgresql from '@/assets/icons/technologies/postgresql.svg'
import redis from '@/assets/icons/technologies/redis.svg'
import docker from '@/assets/icons/technologies/docker.svg'
import nginx from '@/assets/icons/technologies/nginx.svg'
import linux from '@/assets/icons/technologies/linux.svg'
import git from '@/assets/icons/technologies/git.svg'
import oop from '@/assets/icons/technologies/oop.svg'
import github from '@/assets/icons/technologies/github.svg'
import postman from '@/assets/icons/technologies/postman.svg'

defineProps({
  name: { type: String, required: true },
})

const logos = {
  HTML: html,
  CSS: css,
  JavaScript: javascript,
  'Tailwind CSS': tailwind,
  'Vue.js': vue,
  Python: python,
  Django: django,
  PostgreSQL: postgresql,
  Redis: redis,
  Docker: docker,
  Nginx: nginx,
  Linux: linux,
  Git: git,
  OOP: oop,
  GitHub: github,
  Postman: postman,
}
</script>

<template>
  <img
    v-if="logos[name]"
    :src="logos[name]"
    :alt="name"
    :title="name"
    width="44"
    height="44"
    class="block size-11 object-contain"
    :class="{ 'rounded-full bg-surface': name === 'GitHub' }"
    decoding="async"
  >
  <span v-else dir="ltr">{{ name }}</span>
</template>
