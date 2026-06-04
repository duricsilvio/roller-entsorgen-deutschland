<template>
  <header
    class="sticky top-0 z-50 transition-all duration-300"
    :class="scrolled ? 'bg-white/90 backdrop-blur-md shadow-soft' : 'bg-sand-50'"
  >
    <nav class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2.5 group" aria-label="Startseite">
          <span class="relative flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-brand-600 shadow-soft transition-transform group-hover:-rotate-6">
            <Icon name="mdi:scooter" class="w-6 h-6 md:w-7 md:h-7 text-white" />
            <span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-sun-500 border-2 border-sand-50"></span>
          </span>
          <span class="leading-none">
            <span class="block text-base md:text-lg font-extrabold text-ink tracking-tight">Roller Entsorgen</span>
            <span class="block text-[11px] md:text-xs font-extrabold text-brand-600 tracking-[0.22em]">DEUTSCHLAND</span>
          </span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-4 py-2 rounded-full text-sm font-semibold text-ink-soft hover:text-brand-700 hover:bg-brand-50 transition-colors"
            active-class="text-brand-700 bg-brand-50"
          >
            {{ link.label }}
          </NuxtLink>
        </div>

        <!-- Desktop Actions -->
        <div class="hidden lg:flex items-center gap-3">
          <a href="tel:+4915234575602" class="flex items-center gap-2 text-sm font-bold text-ink hover:text-brand-700 transition-colors">
            <Icon name="mdi:phone" class="w-4 h-4 text-brand-600" />
            +49 1523 4575602
          </a>
          <NuxtLink to="/kontakt" class="btn-sun">
            <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
            Gratis abholen
          </NuxtLink>
        </div>

        <!-- Mobile Actions -->
        <div class="flex items-center gap-2 lg:hidden">
          <a
            href="tel:+4915234575602"
            class="w-11 h-11 flex items-center justify-center rounded-2xl bg-brand-600 text-white shadow-soft active:scale-95 transition-transform"
            aria-label="Anrufen"
          >
            <Icon name="mdi:phone" class="w-5 h-5" />
          </a>
          <button
            @click="toggleMobileMenu"
            class="w-11 h-11 flex items-center justify-center rounded-2xl bg-white border-2 border-sand-200 text-ink active:scale-95 transition-transform"
            aria-label="Menü öffnen"
          >
            <Icon :name="isMobileMenuOpen ? 'mdi:close' : 'mdi:menu'" class="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>

    <LayoutMobileMenu
      :is-open="isMobileMenuOpen"
      :nav-links="navLinks"
      @close="isMobileMenuOpen = false"
    />
  </header>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Startseite' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/service', label: 'Service' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/hauptquartier', label: 'Standort' },
  { to: '/kontakt', label: 'Kontakt' },
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Subtle elevation once the page is scrolled
const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 8 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

// Close mobile menu on route change
const route = useRoute()
watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})
</script>
