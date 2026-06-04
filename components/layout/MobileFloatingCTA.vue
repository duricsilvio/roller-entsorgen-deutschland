<template>
  <Teleport to="body">
    <div
      v-if="isVisible"
      class="fixed bottom-3 left-3 right-3 z-40 lg:hidden safe-area-bottom"
    >
      <div class="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-sand-200 rounded-full p-1.5 shadow-lift">
        <a
          href="tel:+4915234575602"
          class="w-12 h-12 flex items-center justify-center bg-brand-600 text-white rounded-full active:scale-95 transition-transform flex-shrink-0"
          aria-label="Anrufen"
        >
          <Icon name="mdi:phone" class="w-5 h-5" />
        </a>
        <NuxtLink
          to="/kontakt"
          class="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-sun-500 hover:bg-sun-600 text-white font-bold text-sm rounded-full transition-colors"
        >
          <Icon name="mdi:scooter" class="w-5 h-5" />
          Kostenlos abholen lassen
        </NuxtLink>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const route = useRoute()
const isVisible = computed(() => route.path !== '/kontakt')
</script>

<style scoped>
.safe-area-bottom {
  padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 0.25rem);
}
</style>
