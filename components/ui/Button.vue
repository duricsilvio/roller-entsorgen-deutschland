<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="disabled || loading"
    :class="[
      'btn',
      variantClasses[variant],
      sizeClasses[size],
      { 'opacity-50 cursor-not-allowed': disabled || loading },
    ]"
  >
    <Icon
      v-if="loading"
      name="mdi:loading"
      class="animate-spin"
      :class="iconSizeClasses[size]"
    />
    <Icon
      v-else-if="icon"
      :name="icon"
      :class="iconSizeClasses[size]"
    />
    <slot />
  </component>
</template>

<script setup lang="ts">
const NuxtLink = resolveComponent('NuxtLink')

interface Props {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  icon?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
})

const variantClasses: Record<string, string> = {
  primary: 'bg-brand-600 text-white hover:bg-brand-700',
  secondary: 'bg-ink text-white hover:bg-ink-soft',
  accent: 'bg-sun-500 text-white hover:bg-sun-600',
  outline: 'border-2 border-brand-600 text-brand-700 hover:bg-brand-600 hover:text-white',
}

const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

const iconSizeClasses: Record<string, string> = {
  sm: 'w-4 h-4 mr-1.5',
  md: 'w-5 h-5 mr-2',
  lg: 'w-5 h-5 mr-2',
}
</script>
