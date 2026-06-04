<template>
  <section class="relative overflow-hidden bg-hero-mesh">
    <!-- Soft dotted texture -->
    <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-10 pb-14 sm:pt-14 sm:pb-20 lg:py-24">
        <!-- Copy -->
        <div class="lg:col-span-6 text-center lg:text-left order-2 lg:order-1">
          <span class="eyebrow mb-5">
            <span class="flex h-2 w-2 rounded-full bg-brand-500"></span>
            Seit 1993 · Deutschlandweit im Einsatz
          </span>

          <h1 class="text-balance mb-4 sm:mb-5">
            Alten Roller
            <span class="highlight">kostenlos</span>
            entsorgen lassen.
          </h1>

          <p class="text-base sm:text-lg text-ink-soft max-w-xl mx-auto lg:mx-0 mb-7">
            Wir holen Ihren kaputten, verunfallten oder nicht fahrbereiten Roller, Mofa oder
            Motorrad direkt bei Ihnen ab – schnell, umweltgerecht und komplett gratis.
          </p>

          <!-- Trust pills -->
          <div class="flex flex-wrap justify-center lg:justify-start gap-2.5 mb-8">
            <span class="badge-brand"><Icon name="mdi:cash-remove" class="w-4 h-4" /> 0 € Kosten</span>
            <span class="badge-brand"><Icon name="mdi:leaf" class="w-4 h-4" /> Umweltgerecht</span>
            <span class="badge-brand"><Icon name="mdi:truck-fast" class="w-4 h-4" /> Schnelle Abholung</span>
            <span class="badge-brand"><Icon name="mdi:file-document-remove" class="w-4 h-4" /> Auch ohne Papiere</span>
          </div>

          <!-- CTAs -->
          <div class="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <NuxtLink to="/kontakt" class="btn-sun btn-lg">
              <Icon name="mdi:scooter" class="w-5 h-5" />
              Jetzt gratis abholen
            </NuxtLink>
            <a href="tel:+4915234575602" class="btn-ghost btn-lg">
              <Icon name="mdi:phone" class="w-5 h-5 text-brand-600" />
              Direkt anrufen
            </a>
          </div>

          <!-- Mini social proof -->
          <div class="flex items-center justify-center lg:justify-start gap-3 mt-7 text-sm text-ink-muted">
            <div class="flex -space-x-2">
              <span class="w-8 h-8 rounded-full bg-brand-200 border-2 border-white flex items-center justify-center text-brand-700"><Icon name="mdi:account" class="w-4 h-4" /></span>
              <span class="w-8 h-8 rounded-full bg-sun-200 border-2 border-white flex items-center justify-center text-sun-700"><Icon name="mdi:account" class="w-4 h-4" /></span>
              <span class="w-8 h-8 rounded-full bg-brand-300 border-2 border-white flex items-center justify-center text-brand-800"><Icon name="mdi:account" class="w-4 h-4" /></span>
            </div>
            <span><strong class="text-ink">1.000+</strong> Fahrzeuge abgeholt &amp; recycelt</span>
          </div>
        </div>

        <!-- Visual -->
        <div class="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div class="relative w-full max-w-md">
            <!-- Blobby backdrop -->
            <div class="absolute -inset-4 sm:-inset-6 bg-brand-200/50 rounded-[2.5rem] rotate-3"></div>

            <!-- Image card -->
            <div class="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border-4 border-white shadow-lift">
              <img
                src="/images/galerie/gallery_1.webp"
                alt="Kostenlose Roller Entsorgung – Abholung direkt vor Ort"
                class="w-full h-64 sm:h-80 lg:h-[26rem] object-cover"
              />
              <!-- 0€ sticker -->
              <div class="absolute top-4 left-4 bg-sun-500 text-white rounded-2xl px-4 py-2 shadow-sun -rotate-3 animate-bob">
                <span class="block text-2xl font-extrabold leading-none">0&nbsp;€</span>
                <span class="block text-[10px] font-bold uppercase tracking-wider">Abholung</span>
              </div>
            </div>

            <!-- Floating stat chip: response -->
            <div class="absolute -bottom-5 -left-3 sm:-left-6 bg-white rounded-2xl px-4 py-3 shadow-soft border border-sand-200 flex items-center gap-3 animate-float">
              <span class="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
                <Icon name="mdi:clock-fast" class="w-5 h-5 text-brand-600" />
              </span>
              <div class="leading-tight">
                <p class="text-sm font-extrabold text-ink">24–48 Std.</p>
                <p class="text-xs text-ink-muted">bis zur Abholung</p>
              </div>
            </div>

            <!-- Floating stat chip: years -->
            <div class="absolute -top-4 -right-2 sm:-right-5 bg-white rounded-2xl px-4 py-3 shadow-soft border border-sand-200 text-center">
              <p class="text-xl font-extrabold text-brand-600 leading-none">30+</p>
              <p class="text-[11px] text-ink-muted font-semibold">Jahre Erfahrung</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- City marquee strip -->
    <div class="relative bg-ink py-3 sm:py-4 overflow-hidden">
      <div class="flex w-max animate-marquee">
        <div v-for="n in 2" :key="n" class="flex items-center shrink-0">
          <template v-for="city in cities" :key="`${n}-${city}`">
            <span class="flex items-center gap-2 px-5 sm:px-7 text-sand-200 font-bold text-sm sm:text-base whitespace-nowrap">
              <Icon name="mdi:map-marker" class="w-4 h-4 text-brand-400" />
              {{ city }}
            </span>
            <span class="text-sun-500">•</span>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const cities = [
  'Berlin', 'Hamburg', 'München', 'Köln', 'Frankfurt', 'Stuttgart',
  'Düsseldorf', 'Dortmund', 'Hannover', 'Nürnberg', 'Bremen', 'Leipzig', 'Dresden',
]
</script>
