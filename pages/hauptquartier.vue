<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:map-marker" class="w-4 h-4 text-brand-600" /> Stuttgart-Bad Cannstatt</span>
        <h1 class="mb-4">Unser <span class="highlight">Standort</span></h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Von hier koordinieren wir die kostenlose Roller-Entsorgung in ganz Deutschland.
        </p>
      </div>
    </section>

    <!-- Location Section -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          <!-- Contact Information -->
          <div class="order-2 lg:order-1">
            <h2 class="mb-6">Kontaktdaten</h2>

            <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 mb-6">
              <div class="card">
                <div class="flex items-start gap-4">
                  <span class="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:map-marker" class="w-6 h-6 text-brand-600" />
                  </span>
                  <div>
                    <h3 class="text-base lg:text-lg mb-1">Adresse</h3>
                    <p class="text-ink-soft text-sm">Tilsiter Str. 5/1<br>70374 Stuttgart-Bad Cannstatt<br>Deutschland</p>
                  </div>
                </div>
              </div>

              <div class="card">
                <div class="flex items-start gap-4">
                  <span class="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:phone" class="w-6 h-6 text-brand-600" />
                  </span>
                  <div>
                    <h3 class="text-base lg:text-lg mb-1">Telefon</h3>
                    <a href="tel:+4915234575602" class="text-brand-700 hover:text-brand-800 font-bold text-base lg:text-lg">+49 1523 4575602</a>
                  </div>
                </div>
              </div>

              <div class="card">
                <div class="flex items-start gap-4">
                  <span class="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:email" class="w-6 h-6 text-brand-600" />
                  </span>
                  <div class="min-w-0">
                    <h3 class="text-base lg:text-lg mb-1">E-Mail</h3>
                    <a href="mailto:info@roller-entsorgen.de" class="text-brand-700 hover:text-brand-800 font-bold text-sm break-all">info@roller-entsorgen.de</a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Coverage Info -->
            <div class="card bg-sun-50 border-sun-200">
              <h3 class="text-base lg:text-lg mb-3 flex items-center gap-2">
                <Icon name="mdi:truck-delivery" class="w-5 h-5 text-sun-600" />
                Deutschlandweiter Service
              </h3>
              <p class="text-ink-soft text-sm mb-4">
                Obwohl unser Hauptquartier in Stuttgart ist, bieten wir unsere kostenlose Abholung in ganz Deutschland an.
              </p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="region in regions"
                  :key="region"
                  class="bg-white text-ink-soft px-3 py-1 rounded-full text-xs font-semibold border border-sand-200"
                >{{ region }}</span>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div class="order-1 lg:order-2">
            <h2 class="mb-6">Anfahrt</h2>
            <div class="card p-0 overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=Tilsiter+Str.+5%2F1%2C+70374+Stuttgart-Bad+Cannstatt&output=embed"
                width="100%"
                height="300"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                class="w-full sm:h-[400px]"
              ></iframe>
            </div>
            <div class="mt-6 text-center">
              <a
                href="https://www.google.com/maps/dir//Tilsiter+Str.+5%2F1,+70374+Stuttgart-Bad+Cannstatt"
                target="_blank"
                rel="noopener"
                class="btn-ghost w-full sm:w-auto"
              >
                <Icon name="mdi:directions" class="w-5 h-5 text-brand-600" />
                Route planen
              </a>
            </div>
          </div>
        </div>

        <!-- History Section -->
        <div class="mt-12 sm:mt-16 card">
          <div class="grid md:grid-cols-2 gap-8 items-center">
            <div class="order-2 md:order-1">
              <span class="badge-brand mb-4"><Icon name="mdi:history" class="w-4 h-4" /> Seit 1993</span>
              <h2 class="mb-4 text-center md:text-left">Zuhause in Stuttgart</h2>
              <p class="text-ink-soft text-sm sm:text-base mb-4">
                Unser Unternehmen wurde 1993 in Stuttgart gegründet und ist seitdem kontinuierlich gewachsen.
                Was als lokaler Entsorgungsservice begann, ist heute ein deutschlandweites Netzwerk für die
                kostenlose Abholung von Rollern, Mofas und Motorrädern.
              </p>
              <p class="text-ink-soft text-sm sm:text-base hidden sm:block">
                Stuttgart ist nicht nur unser Firmensitz, sondern auch das operative Zentrum, von dem aus wir
                Abholungen in ganz Deutschland koordinieren.
              </p>
            </div>
            <div class="flex justify-center order-1 md:order-2">
              <div class="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-xs">
                <div v-for="s in stats" :key="s.label" class="bg-sand-100 border border-sand-200 rounded-3xl text-center p-4">
                  <div class="text-2xl sm:text-3xl font-extrabold text-brand-600">{{ s.value }}</div>
                  <p class="text-ink-muted text-xs sm:text-sm font-semibold">{{ s.label }}</p>
                </div>
              </div>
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
  title: 'Hauptquartier',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/hauptquartier' }],
})

useSeoMeta({
  title: 'Unser Standort | Roller Entsorgen Deutschland – Deutschlandweiter Service',
  description: 'Unser Standort in Stuttgart – von hier koordinieren wir die kostenlose Roller und Motorrad Entsorgung in ganz Deutschland. Tilsiter Str. 5/1, 70374 Stuttgart-Bad Cannstatt.',
  ogTitle: 'Unser Standort | Roller Entsorgen Deutschland',
  ogDescription: 'Von unserem Standort in Stuttgart koordinieren wir deutschlandweite Roller Entsorgung.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/hauptquartier',
})

const stats = [
  { value: '1993', label: 'Gegründet' },
  { value: '30+', label: 'Jahre Erfahrung' },
  { value: '16', label: 'Bundesländer' },
  { value: '100%', label: 'Kostenlos' },
]

const regions = [
  'Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg',
  'Hessen', 'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen',
  'Rheinland-Pfalz', 'Saarland', 'Sachsen', 'Sachsen-Anhalt', 'Schleswig-Holstein', 'Thüringen',
]
</script>
