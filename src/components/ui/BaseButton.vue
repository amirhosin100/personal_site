<script setup>
defineProps({
  variant: {
    type: String,
    default: 'plain',
    validator: value => ['plain', 'primary', 'outline', 'solid'].includes(value),
  },
})

const variantClasses = {
  plain: '',
  primary: 'group button-primary',
  outline: 'button-auth button-outline',
  solid: 'button-auth button-solid',
}
</script>

<template>
  <button type="button" class="interactive" :class="variantClasses[variant]">
    <slot />
  </button>
</template>
