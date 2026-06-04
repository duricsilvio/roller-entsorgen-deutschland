<template>
  <footer class="bg-ink text-sand-300">
    <!-- Top CTA strip -->
    <div class="container-custom -mt-16 sm:-mt-20 relative z-10">
      <div class="bg-gradient-to-br from-brand-600 to-brand-700 rounded-4xl p-6 sm:p-10 shadow-lift text-center">
        <h2 class="text-2xl sm:text-3xl md:text-4xl text-white mb-3">Alten Roller loswerden – heute noch.</h2>
        <p class="text-brand-100 text-sm sm:text-base max-w-xl mx-auto mb-6">
          Kostenlose Abholung in ganz Deutschland. Kein Papierkram, keine versteckten Kosten.
        </p>
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <NuxtLink to="/kontakt" class="btn-sun btn-lg">
            <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
            Gratis Anfrage stellen
          </NuxtLink>
          <a href="tel:+4915234575602" class="btn bg-white/10 text-white hover:bg-white/20 border border-white/20 btn-lg">
            <Icon name="mdi:phone" class="w-5 h-5" />
            +49 1523 4575602
          </a>
        </div>
      </div>
    </div>

    <!-- Main footer -->
    <div class="container-custom pt-16 sm:pt-20 pb-10">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <!-- Brand -->
        <div class="col-span-2 lg:col-span-1">
          <div class="flex items-center gap-2.5 mb-4">
            <span class="flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-600">
              <Icon name="mdi:scooter" class="w-6 h-6 text-white" />
            </span>
            <span class="leading-none">
              <span class="block text-base font-extrabold text-white tracking-tight">Roller Entsorgen</span>
              <span class="block text-[11px] font-extrabold text-brand-400 tracking-[0.22em]">DEUTSCHLAND</span>
            </span>
          </div>
          <p class="text-sand-400/80 text-sm leading-relaxed">
            Seit 1993 Ihr zuverlässiger Partner für die kostenlose Entsorgung von Rollern, Mofas und Motorrädern – deutschlandweit.
          </p>
          <div class="flex flex-wrap gap-2 mt-4">
            <span class="badge bg-white/10 text-sand-200">Seit 1993</span>
            <span class="badge bg-white/10 text-sand-200">100% Kostenlos</span>
            <span class="badge bg-white/10 text-sand-200">Deutschlandweit</span>
          </div>
        </div>

        <!-- Navigation -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">Navigation</h3>
          <ul class="space-y-2.5">
            <li v-for="link in quickLinks" :key="link.to">
              <NuxtLink :to="link.to" class="text-sand-400/80 hover:text-brand-400 transition-colors text-sm">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">Leistungen</h3>
          <ul class="space-y-2.5">
            <li v-for="link in serviceLinks" :key="link.to">
              <NuxtLink :to="link.to" class="text-sand-400/80 hover:text-brand-400 transition-colors text-sm">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white text-sm font-bold uppercase tracking-wider mb-4">Kontakt</h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <Icon name="mdi:map-marker" class="w-5 h-5 text-brand-400 mt-0.5 flex-shrink-0" />
              <span class="text-sand-400/80 text-sm">Tilsiter Str. 5/1<br>70374 Stuttgart-Bad Cannstatt</span>
            </li>
            <li>
              <a href="tel:+4915234575602" class="flex items-center gap-3 text-sand-400/80 hover:text-brand-400 transition-colors">
                <Icon name="mdi:phone" class="w-5 h-5 text-brand-400" />
                <span class="text-sm">+49 1523 4575602</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@roller-entsorgen.de" class="flex items-center gap-3 text-sand-400/80 hover:text-brand-400 transition-colors">
                <Icon name="mdi:email" class="w-5 h-5 text-brand-400" />
                <span class="text-sm break-all">info@roller-entsorgen.de</span>
              </a>
            </li>
          </ul>
          <ul class="flex gap-4 mt-4 pt-4 border-t border-white/10">
            <li><NuxtLink to="/impressum" class="text-sand-400/70 hover:text-brand-400 transition-colors text-xs">Impressum</NuxtLink></li>
            <li><NuxtLink to="/datenschutz" class="text-sand-400/70 hover:text-brand-400 transition-colors text-xs">Datenschutz</NuxtLink></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/10">
      <div class="container-custom py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p class="text-sand-400/60 text-xs text-center">© {{ currentYear }} Roller Entsorgen Deutschland. Alle Rechte vorbehalten.</p>
        <p class="text-sand-400/60 text-xs flex items-center gap-1.5">
          <Icon name="mdi:leaf" class="w-4 h-4 text-brand-400" />
          Umweltgerechte Entsorgung & Recycling
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()

const quickLinks = [
  { to: '/', label: 'Startseite' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/service', label: 'Service' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/hauptquartier', label: 'Standort' },
  { to: '/kontakt', label: 'Kontakt' },
]

const serviceLinks = [
  { to: '/roller-entsorgen-kostenlos', label: 'Roller entsorgen kostenlos' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/motorrad-verschrotten', label: 'Motorrad verschrotten' },
  { to: '/mofa-entsorgen', label: 'Mofa entsorgen' },
  { to: '/moped-entsorgen', label: 'Moped entsorgen' },
  { to: '/e-roller-entsorgen', label: 'E-Roller entsorgen' },
  { to: '/roller-verschrotten-kosten', label: 'Verschrottung Kosten' },
]
</script>
