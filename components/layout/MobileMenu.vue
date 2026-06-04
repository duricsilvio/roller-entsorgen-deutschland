<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isOpen" class="fixed inset-0 z-[100] lg:hidden">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-sand-50" @click="$emit('close')"></div>

        <div class="relative h-full w-full flex flex-col overflow-hidden">
          <!-- Header -->
          <div class="flex items-center justify-between p-4 border-b border-sand-200">
            <NuxtLink to="/" class="flex items-center gap-2.5" @click="$emit('close')">
              <span class="flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-600 shadow-soft">
                <Icon name="mdi:scooter" class="w-6 h-6 text-white" />
              </span>
              <span class="leading-none">
                <span class="block text-base font-extrabold text-ink tracking-tight">Roller Entsorgen</span>
                <span class="block text-[11px] font-extrabold text-brand-600 tracking-[0.22em]">DEUTSCHLAND</span>
              </span>
            </NuxtLink>
            <button
              @click="$emit('close')"
              class="w-11 h-11 flex items-center justify-center rounded-2xl bg-white border-2 border-sand-200 text-ink active:scale-95 transition-transform"
              aria-label="Menü schließen"
            >
              <Icon name="mdi:close" class="w-5 h-5" />
            </button>
          </div>

          <!-- Navigation -->
          <nav class="flex-1 overflow-y-auto py-6 px-4">
            <div class="space-y-2.5">
              <NuxtLink
                v-for="link in navLinksWithIcons"
                :key="link.to"
                :to="link.to"
                class="flex items-center gap-4 py-4 px-5 text-lg font-bold rounded-3xl border-2 transition-all"
                :class="isActive(link.to)
                  ? 'bg-brand-600 text-white border-brand-600 shadow-soft'
                  : 'bg-white text-ink border-sand-200 active:scale-[0.99]'"
                @click="$emit('close')"
              >
                <span
                  class="w-11 h-11 rounded-2xl flex items-center justify-center"
                  :class="isActive(link.to) ? 'bg-white/20' : 'bg-brand-50'"
                >
                  <Icon :name="link.icon" class="w-5 h-5" :class="isActive(link.to) ? 'text-white' : 'text-brand-600'" />
                </span>
                <span>{{ link.label }}</span>
                <Icon name="mdi:chevron-right" class="w-5 h-5 ml-auto opacity-60" />
              </NuxtLink>
            </div>
          </nav>

          <!-- Bottom CTA -->
          <div class="p-4 border-t border-sand-200 space-y-3 bg-sand-50">
            <NuxtLink
              to="/kontakt"
              class="btn-sun w-full btn-lg"
              @click="$emit('close')"
            >
              <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
              Jetzt gratis abholen
            </NuxtLink>
            <div class="flex gap-3">
              <a href="tel:+4915234575602" class="btn-ghost flex-1">
                <Icon name="mdi:phone" class="w-5 h-5 text-brand-600" />
                Anrufen
              </a>
              <a href="mailto:info@roller-entsorgen.de" class="btn-ghost flex-1">
                <Icon name="mdi:email" class="w-5 h-5 text-brand-600" />
                E-Mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface NavLink {
  to: string
  label: string
}

const props = defineProps<{
  isOpen: boolean
  navLinks: NavLink[]
}>()

defineEmits<{ close: [] }>()

const route = useRoute()

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const navLinksWithIcons = computed(() => {
  const icons: Record<string, string> = {
    '/': 'mdi:home-variant',
    '/ueber-uns': 'mdi:account-group',
    '/service': 'mdi:hand-heart',
    '/galerie': 'mdi:image-multiple',
    '/hauptquartier': 'mdi:map-marker',
    '/kontakt': 'mdi:email-fast',
  }
  return props.navLinks.map(link => ({ ...link, icon: icons[link.to] || 'mdi:link-variant' }))
})

watch(() => props.isOpen, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : ''
})
onUnmounted(() => { document.body.style.overflow = '' })
</script>
