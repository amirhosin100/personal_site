<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <aside
    :id="id"
    popover
    :aria-label="title"
    class="max-h-[85svh] w-[min(92%,480px)] rounded-[20px] border-none p-[28px] backdrop:bg-[#0009] [&_a]:mt-[14px] [&_a]:flex [&_a]:flex-wrap [&_a]:justify-between [&_a]:gap-[6px] [&_a]:border-t [&_a]:[border-top-style:solid] [&_a]:border-[#ddd] [&_a]:pt-[14px]"
  >
    <button class="float-left [font:30px_Arial]" :popovertarget="id" popovertargetaction="hide" aria-label="بستن">×</button>
    <h2 class="mt-0 mr-0 mb-[20px] ml-0">{{ title }}</h2>
    <slot />
  </aside>
</template>
