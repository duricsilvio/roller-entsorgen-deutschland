<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:image-multiple" class="w-4 h-4 text-brand-600" /> Unsere Arbeit</span>
        <h1 class="mb-4"><span class="highlight">Galerie</span></h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Eindrücke unserer Arbeit – entsorgte Roller, Mofas und Motorräder aus ganz Deutschland.
        </p>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          <button
            v-for="(image, index) in galleryImages"
            :key="image"
            @click="openLightbox(index)"
            class="aspect-square bg-white rounded-3xl overflow-hidden border border-sand-200 shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all group"
          >
            <img
              :src="image"
              :alt="`Roller Entsorgung Bild ${index + 1}`"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </button>
        </div>

        <!-- Lightbox -->
        <Teleport to="body">
          <Transition
            enter-active-class="transition-opacity duration-200"
            enter-from-class="opacity-0"
            enter-to-class="opacity-100"
            leave-active-class="transition-opacity duration-200"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <div
              v-if="lightboxOpen"
              class="fixed inset-0 z-[200] bg-ink/95 flex items-center justify-center p-4"
              @click="closeLightbox"
            >
              <button
                class="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 transition-colors"
                @click="closeLightbox"
              >
                <Icon name="mdi:close" class="w-6 h-6 text-white" />
              </button>
              <button
                class="absolute left-4 w-11 h-11 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 transition-colors"
                @click.stop="prevImage"
              >
                <Icon name="mdi:chevron-left" class="w-6 h-6 text-white" />
              </button>
              <button
                class="absolute right-4 w-11 h-11 flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 transition-colors"
                @click.stop="nextImage"
              >
                <Icon name="mdi:chevron-right" class="w-6 h-6 text-white" />
              </button>
              <img
                :src="galleryImages[currentImageIndex]"
                :alt="`Roller Entsorgung Bild ${currentImageIndex + 1}`"
                class="max-w-full max-h-[80vh] object-contain rounded-2xl"
                @click.stop
              />
              <div class="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-white/10 px-4 py-1.5 rounded-full">
                {{ currentImageIndex + 1 }} / {{ galleryImages.length }}
              </div>
            </div>
          </Transition>
        </Teleport>

        <!-- Types of Vehicles -->
        <div class="mt-12 sm:mt-16">
          <h2 class="text-center mb-8 sm:mb-10">Was wir entsorgen</h2>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            <div v-for="type in vehicleTypes" :key="type.title" class="card-hover text-center p-5 sm:p-6">
              <span class="inline-flex w-14 h-14 rounded-2xl bg-brand-50 items-center justify-center mb-3">
                <Icon :name="type.icon" class="w-7 h-7 text-brand-600" />
              </span>
              <h3 class="text-base sm:text-lg">{{ type.title }}</h3>
              <p class="text-xs sm:text-sm text-ink-muted mt-1">{{ type.count }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <HomeCTA />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Galerie',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/galerie' }],
})

useSeoMeta({
  title: 'Galerie | Roller Entsorgen Deutschland',
  description: 'Sehen Sie Bilder unserer entsorgten Roller, Mofas und Motorräder. Wir holen Ihr Fahrzeug deutschlandweit kostenlos ab.',
  ogTitle: 'Galerie | Roller Entsorgen Deutschland',
  ogDescription: 'Eindrücke unserer Arbeit – entsorgte Roller, Mofas und Motorräder.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/galerie',
})

const galleryImages = [
  '/images/galerie/gallery_1.webp',
  '/images/galerie/gallery_2.webp',
  '/images/galerie/gallery_3.webp',
  '/images/galerie/gallery_4.webp',
  '/images/galerie/gallery_5.webp',
  '/images/galerie/gallery_6.webp',
]

const lightboxOpen = ref(false)
const currentImageIndex = ref(0)

const openLightbox = (index: number) => {
  currentImageIndex.value = index
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % galleryImages.length
}

const prevImage = () => {
  currentImageIndex.value = (currentImageIndex.value - 1 + galleryImages.length) % galleryImages.length
}

onMounted(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (!lightboxOpen.value) return
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowRight') nextImage()
    if (e.key === 'ArrowLeft') prevImage()
  }
  window.addEventListener('keydown', handleKeydown)
  onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
})

const vehicleTypes = [
  { icon: 'mdi:scooter', title: 'Roller & Scooter', count: 'Alle Marken' },
  { icon: 'mdi:moped', title: 'Mofas & Mopeds', count: 'Bis 50ccm' },
  { icon: 'mdi:motorbike', title: 'Motorräder', count: 'Alle Größen' },
  { icon: 'mdi:atv', title: 'Quads', count: 'Auf Anfrage' },
]
</script>
