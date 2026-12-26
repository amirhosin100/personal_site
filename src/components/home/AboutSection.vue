<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import TechnologyLogo from '@/components/ui/TechnologyLogo.vue'
import { profile } from '@/data/profile'
</script>

<template>
  <section
    id="about"
    class="about-section grid grid-cols-2 items-start gap-20 border-t border-solid border-border py-20 tablet:gap-10 mobile:grid-cols-1 mobile:gap-10 mobile:py-12"
    aria-labelledby="about-title"
    tabindex="-1"
  >
    <div>
      <h2 id="about-title" class="m-0 mb-6 text-section font-black"> درباره من</h2>
      <p class="m-0 whitespace-pre-line text-copy leading-copy font-normal text-muted">{{ profile.aboutText }}</p>
      <a
        class="group interactive mt-8 inline-flex items-center gap-3 border-0 border-b border-solid border-ink pb-2 font-action"
        :href="profile.links.telegram"
      >
       بیا صحبت کنیم
        <AppIcon name="diagonal-arrow" class="icon-motion icon-diagonal" />
      </a>
    </div>

    <div class="rounded-popover border border-solid border-border p-8 compact:p-5">
      <h3 id="skills-title" class="m-0 mb-2 text-brand-mobile font-bold">تخصص‌ها و ابزارها</h3>
      <p class="m-0 mb-6 text-muted">ابزار ها و تکنولوژی هایی که با آن‌ها کار می‌کنم</p>
      <ul
        class="m-0 grid list-none grid-cols-4 gap-3 p-0 tablet:grid-cols-3 mobile:grid-cols-4 compact:grid-cols-4"
        aria-labelledby="skills-title"
      >
        <li
          v-for="skill in profile.skills"
          :key="skill"
          class="technology-card flex min-h-20 items-center justify-center rounded-sm p-3"
          dir="ltr"
        >
          <TechnologyLogo :name="skill" />
        </li>
      </ul>
    </div>
  </section>
</template>
