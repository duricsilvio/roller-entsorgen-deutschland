<template>
  <section class="section bg-sand-100">
    <div class="container-custom">
      <div class="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
        <span class="badge-brand mb-4"><Icon name="mdi:map-marker-radius" class="w-4 h-4" /> Deutschlandweit aktiv</span>
        <h2 class="mb-4">Wir kommen <span class="highlight">zu Ihnen</span></h2>
        <p class="text-ink-soft text-base sm:text-lg">
          Von der Großstadt bis ins ländliche Umland – wählen Sie Ihre Region für lokale Infos zur Abholung.
        </p>
      </div>

      <!-- City grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
        <NuxtLink
          v-for="city in cities"
          :key="city.name"
          :to="city.to"
          class="group flex items-center gap-2.5 bg-white border border-sand-200 rounded-2xl px-4 py-3.5 hover:border-brand-300 hover:shadow-soft transition-all"
        >
          <span class="w-9 h-9 rounded-xl bg-brand-50 group-hover:bg-brand-600 flex items-center justify-center transition-colors flex-shrink-0">
            <Icon name="mdi:map-marker" class="w-4.5 h-4.5 text-brand-600 group-hover:text-white transition-colors" />
          </span>
          <span class="font-bold text-ink text-sm group-hover:text-brand-700 transition-colors">{{ city.name }}</span>
          <Icon name="mdi:arrow-right" class="w-4 h-4 text-ink-faint ml-auto group-hover:text-sun-500 group-hover:translate-x-0.5 transition-all" />
        </NuxtLink>
      </div>

      <p class="text-center text-ink-muted text-sm mt-8">
        Ihre Stadt nicht dabei?
        <NuxtLink to="/kontakt" class="font-bold text-brand-700 hover:underline">Wir holen trotzdem ab →</NuxtLink>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const cities = [
  { name: 'Berlin', to: '/roller-entsorgen-berlin' },
  { name: 'Hamburg', to: '/roller-entsorgen-hamburg' },
  { name: 'München', to: '/roller-entsorgen-muenchen' },
  { name: 'Köln', to: '/roller-entsorgen-koeln' },
  { name: 'Frankfurt', to: '/roller-entsorgen-frankfurt' },
  { name: 'Stuttgart', to: '/roller-entsorgen-stuttgart' },
  { name: 'Düsseldorf', to: '/roller-entsorgen-duesseldorf' },
  { name: 'Dortmund', to: '/roller-entsorgen-dortmund' },
  { name: 'Hannover', to: '/roller-entsorgen-hannover' },
  { name: 'Nürnberg', to: '/roller-entsorgen-nuernberg' },
]
</script>
