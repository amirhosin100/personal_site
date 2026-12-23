<script setup>
import { nextTick, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const isMenuOpen = ref(false)
const header = useTemplateRef('header')
const menuToggle = useTemplateRef('menuToggle')
const navigation = useTemplateRef('navigation')

async function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value

  if (isMenuOpen.value) {
    await nextTick()
    navigation.value?.querySelector('a')?.focus()
  }
}

function closeMenu(restoreFocus = false) {
  if (!isMenuOpen.value) return

  isMenuOpen.value = false

  if (restoreFocus) menuToggle.value?.focus()
}

function handleOutsideClick(event) {
  if (!header.value?.contains(event.target)) closeMenu()
}

function handleResize() {
  // Read the CSS state so the mobile breakpoint stays defined in base.css.
  if (menuToggle.value && getComputedStyle(menuToggle.value).display === 'none') {
    closeMenu()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', handleOutsideClick)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', handleOutsideClick)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <header
    ref="header"
    class="site-header flex items-center justify-between"
    @keydown.esc="closeMenu(true)"
  >
    <a
      class="group interactive flex items-center gap-2.25 text-brand font-black mobile:gap-1.25 mobile:text-brand-mobile compact:gap-0"
      href="./"
      aria-label="صفحه اصلی امیرحسین"
    >
      <AppIcon name="code" class="icon-motion icon-code mobile:w-7 compact:w-8.25" />
      <span class="compact:hidden">امیرحسین</span>
    </a>

    <nav
      ref="navigation"
      id="site-navigation"
      class="site-nav"
      :class="{ 'site-nav-open': isMenuOpen }"
      aria-label="منوی اصلی"
      @click="closeMenu(true)"
    >
      <div class="nav-links">
        <a class="interactive nav-current" href="./" aria-current="page">خانه</a>
        <BaseButton popovertarget="projects">پروژه‌ها</BaseButton>
        <BaseButton popovertarget="about">درباره من</BaseButton>
      </div>

      <div class="flex items-center gap-3 mobile:gap-2">
        <BaseButton variant="outline">ورود</BaseButton>
        <BaseButton variant="solid">ثبت‌نام</BaseButton>
      </div>
    </nav>

    <button
      ref="menuToggle"
      type="button"
      class="interactive menu-toggle"
      aria-controls="site-navigation"
      :aria-expanded="isMenuOpen"
      :aria-label="isMenuOpen ? 'بستن منو' : 'باز کردن منو'"
      @click="toggleMenu"
    >
      <AppIcon :name="isMenuOpen ? 'close' : 'menu'" />
    </button>
  </header>
</template>
