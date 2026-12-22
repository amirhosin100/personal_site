<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import ProfilePortrait from './ProfilePortrait.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <section
    class="grid min-h-[calc(100svh-104px)] grid-cols-[48%_45%] items-center justify-between py-[60px] mobile:grid-cols-[100%] mobile:gap-[36px] mobile:px-0 mobile:pt-[40px] mobile:pb-[60px]"
    aria-labelledby="headline"
  >
    <div>
      <div class="flex items-center gap-[14px] text-[clamp(17px,1.5vw,22px)] before:h-px before:w-[40px] before:bg-current before:content-['']">
        {{ profile.greeting }}
      </div>
      <h1 id="headline" class="mx-0 my-[0.24em] text-[min(6vw,75px)] leading-[1.26] font-black mobile:text-[clamp(40px,12.5vw,66px)]">{{ profile.title[0] }}<br>{{ profile.title[1] }}</h1>
      <p class="m-0 max-w-[24em] text-[clamp(17px,1.5vw,22px)] leading-[2] font-normal text-[#555]">{{ profile.introduction }}</p>
      <div class="mt-[34px] flex items-center gap-[34px] tablet:gap-[18px] mobile:mt-[22px] mobile:gap-[24px] compact:gap-[15px]">
        <button
          class="flex items-center gap-[24px] rounded-[50px] bg-ink px-[28px] py-[14px] text-[18px] font-[650] text-white tablet:gap-[12px] tablet:px-[20px] tablet:py-[12px] tablet:text-[16px] compact:px-[14px]"
          popovertarget="projects"
        >
          مشاهده پروژه‌ها
          <AppIcon name="arrow-left" :width="22" :height="22" />
        </button>
        <a class="flex items-center gap-[9px] font-[650] mobile:gap-[6px]" :href="profile.links.github">
          <AppIcon name="github" :width="25" :height="25" />
          گیت‌هاب
        </a>
      </div>
    </div>
    <ProfilePortrait />
  </section>
</template>
