<template>
  <section class="section bg-white">
    <div class="container-custom">
      <div class="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
        <span class="badge-brand mb-4"><Icon name="mdi:scooter" class="w-4 h-4" /> Unser Angebot</span>
        <h2 class="mb-4">Das holen wir <span class="highlight">kostenlos</span> ab</h2>
        <p class="text-ink-soft text-base sm:text-lg">
          Egal welche Marke, egal welcher Zustand – schrottreif, verunfallt oder einfach ausgedient.
        </p>
      </div>

      <!-- Vehicle cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">
        <div
          v-for="service in services"
          :key="service.title"
          class="group card-hover p-5 sm:p-6 text-center sm:text-left"
        >
          <span class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-50 group-hover:bg-brand-600 transition-colors mb-4 mx-auto sm:mx-0">
            <Icon :name="service.icon" class="w-7 h-7 text-brand-600 group-hover:text-white transition-colors" />
          </span>
          <h3 class="text-base sm:text-lg mb-1">{{ service.title }}</h3>
          <p class="text-ink-muted text-xs sm:text-sm hidden sm:block">{{ service.description }}</p>
        </div>
      </div>

      <!-- Why us split panel -->
      <div class="grid lg:grid-cols-5 gap-5 sm:gap-6">
        <!-- Big green feature panel -->
        <div class="lg:col-span-3 relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-700 to-brand-600 p-6 sm:p-10 text-white">
          <div class="absolute inset-0 dot-grid opacity-10"></div>
          <h3 class="text-white text-2xl sm:text-3xl mb-6 relative">Warum Roller Entsorgen Deutschland?</h3>
          <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-4 relative">
            <li v-for="feature in features" :key="feature" class="flex items-start gap-3">
              <span class="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                <Icon name="mdi:check" class="w-4 h-4 text-sun-300" />
              </span>
              <span class="text-brand-50 text-sm sm:text-base">{{ feature }}</span>
            </li>
          </ul>
        </div>

        <!-- 0€ highlight card -->
        <div class="lg:col-span-2 card flex flex-col items-center justify-center text-center bg-sun-50 border-sun-200">
          <span class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sun-500 text-white shadow-sun mb-4">
            <Icon name="mdi:hand-coin" class="w-8 h-8" />
          </span>
          <p class="text-5xl sm:text-6xl font-extrabold text-sun-600 leading-none">0&nbsp;€</p>
          <p class="text-lg font-bold text-ink mt-2">Komplett kostenlos</p>
          <p class="text-ink-muted text-sm mt-1 mb-6">Keine Anfahrt-, Transport- oder Entsorgungsgebühren.</p>
          <NuxtLink to="/kontakt" class="btn-sun w-full">
            <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
            Anfrage stellen
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  { icon: 'mdi:scooter', title: 'Schrottroller', description: 'Alte & nicht mehr fahrtüchtige Roller jeder Marke.' },
  { icon: 'mdi:car-emergency', title: 'Unfallroller', description: 'Verunfallte Fahrzeuge mit Totalschaden.' },
  { icon: 'mdi:moped', title: 'Mofas & Mopeds', description: 'Alle Arten von Kleinkrafträdern bis 50 ccm.' },
  { icon: 'mdi:motorbike', title: 'Motorräder', description: 'Auch größere Zweiräder nehmen wir an.' },
]

const features = [
  'Über 30 Jahre Erfahrung seit 1993',
  'Deutschlandweite Abholung vor Ort',
  'Umweltgerechte, zertifizierte Entsorgung',
  'Schnelle, unkomplizierte Abwicklung',
  'Keine Kosten für Sie – garantiert',
  'Alle Marken, Modelle & Zustände',
]
</script>
