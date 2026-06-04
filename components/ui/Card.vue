<template>
  <div
    :class="[
      'bg-white rounded-xl shadow-lg transition-shadow duration-200',
      hover ? 'hover:shadow-xl' : '',
      padding ? paddingClasses[padding] : 'p-6 md:p-8',
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  hover: true,
  padding: 'md',
})

const paddingClasses: Record<string, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6 md:p-8',
  lg: 'p-8 md:p-12',
}
</script>
