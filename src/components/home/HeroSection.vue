<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProfilePortrait from './ProfilePortrait.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <section
    class="hero grid items-center justify-between py-15 mobile:gap-9 mobile:px-0 mobile:pt-10 mobile:pb-15"
    aria-labelledby="headline"
  >
    <div class="motion-safe:animate-enter-page">
      <div class="flex items-center gap-3.5 text-greeting before:h-px before:w-10 before:bg-current before:content-['']">
        سلام من {{ profile.name  }} هستم
      </div>
      <h2
        id="headline"
        class="headline mx-0 text-headline leading-headline font-black mobile:text-headline-mobile"
      >
        {{ profile.title[0] }}<br>
        {{ profile.title[1] }}
      </h2>
      <p class="body-copy">{{ profile.introduction }}</p>
      <div class="mt-8.5 flex items-center gap-8.5 tablet:gap-4.5 mobile:mt-5.5 mobile:gap-6 compact:gap-3.75">
        <BaseButton variant="primary" popovertarget="projects">
          مشاهده پروژه‌ها
          <AppIcon name="arrow-left" class="icon-motion icon-arrow" />
        </BaseButton>
        <a
          class="group interactive flex items-center gap-2.25 font-action mobile:gap-1.5"
          :href="profile.links.github"
        >
          <AppIcon name="github" class="icon-motion icon-github" />
          گیت‌هاب
        </a>
      </div>
    </div>
    <ProfilePortrait />
  </section>
</template>
