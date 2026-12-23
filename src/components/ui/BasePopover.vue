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
    class="opacity-0 translate-y-[14px] scale-[0.97] transition-[opacity,transform,display,overlay] transition-discrete duration-300 ease-out [&:popover-open]:opacity-100 [&:popover-open]:translate-y-0 [&:popover-open]:scale-100 starting:[&:popover-open]:opacity-0 starting:[&:popover-open]:translate-y-[14px] starting:[&:popover-open]:scale-[0.97] motion-reduce:transition-none motion-reduce:transform-none [&_a]:rounded [&_a]:transition [&_a]:duration-200 [&_a:hover]:bg-[#f5f5f5] [&_a:hover]:-translate-x-[3px] [&_a:active]:scale-[0.97] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-6 motion-reduce:[&_a]:transition-none motion-reduce:[&_a]:transform-none max-h-[85svh] w-[min(92%,480px)] rounded-[20px] border-none p-[28px] backdrop:bg-transparent backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 [&:popover-open]:backdrop:bg-[#0009] starting:[&:popover-open]:backdrop:bg-transparent motion-reduce:backdrop:transition-none [&_a]:mt-[14px] [&_a]:flex [&_a]:flex-wrap [&_a]:justify-between [&_a]:gap-[6px] [&_a]:border-t [&_a]:[border-top-style:solid] [&_a]:border-[#ddd] [&_a]:pt-[14px]"
  >
    <button class="transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-current motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.97] grid size-9 place-items-center rounded-full hover:rotate-90 hover:bg-[#eee] float-left [font:30px_Arial]" :popovertarget="id" popovertargetaction="hide" aria-label="بستن">×</button>
    <h2 class="mt-0 mr-0 mb-[20px] ml-0">{{ title }}</h2>
    <slot />
  </aside>
</template>
