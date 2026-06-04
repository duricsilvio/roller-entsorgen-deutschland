<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:email-fast" class="w-4 h-4 text-brand-600" /> Kostenlose Anfrage</span>
        <h1 class="mb-4">Roller <span class="highlight">gratis</span> abholen lassen</h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Füllen Sie das Formular aus – wir melden uns schnellstmöglich mit einem Abholtermin bei Ihnen.
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <!-- Form -->
          <div class="lg:col-span-2 order-2 lg:order-1">
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5 sm:mb-6">Entsorgungsanfrage</h2>
              <FormsDisposalRequestForm />
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6 order-1 lg:order-2">
            <div class="card bg-gradient-to-br from-brand-700 to-brand-600 border-brand-700 text-white">
              <h3 class="text-white text-lg mb-4">Schneller Kontakt</h3>
              <div class="grid grid-cols-1 gap-4">
                <a href="tel:+4915234575602" class="flex items-center gap-3 text-brand-50 hover:text-white transition-colors">
                  <span class="w-11 h-11 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:phone" class="w-5 h-5 text-white" />
                  </span>
                  <span>
                    <span class="block text-xs text-brand-200">Telefon</span>
                    <span class="block font-bold text-white">+49 1523 4575602</span>
                  </span>
                </a>
                <a href="mailto:info@roller-entsorgen.de" class="flex items-center gap-3 text-brand-50 hover:text-white transition-colors">
                  <span class="w-11 h-11 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:email" class="w-5 h-5 text-white" />
                  </span>
                  <span class="min-w-0">
                    <span class="block text-xs text-brand-200">E-Mail</span>
                    <span class="block font-bold text-white text-sm break-all">info@roller-entsorgen.de</span>
                  </span>
                </a>
              </div>
            </div>

            <div class="card hidden lg:block">
              <h3 class="text-lg mb-4">Ihre Vorteile</h3>
              <ul class="space-y-3">
                <li v-for="b in benefits" :key="b" class="flex items-start gap-3">
                  <span class="mt-0.5 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:check" class="w-3.5 h-3.5 text-brand-600" />
                  </span>
                  <span class="text-ink-soft text-sm">{{ b }}</span>
                </li>
              </ul>
            </div>

            <div class="card bg-sun-50 border-sun-200 hidden lg:block">
              <h3 class="text-lg mb-4">Häufige Fragen</h3>
              <div class="space-y-4">
                <div>
                  <p class="font-bold text-ink text-sm">Ist der Service wirklich kostenlos?</p>
                  <p class="text-ink-soft text-sm">Ja, 100% kostenlos. Keine versteckten Kosten.</p>
                </div>
                <div>
                  <p class="font-bold text-ink text-sm">Brauche ich Fahrzeugpapiere?</p>
                  <p class="text-ink-soft text-sm">Nein, wir holen auch Fahrzeuge ohne Papiere ab.</p>
                </div>
                <div>
                  <p class="font-bold text-ink text-sm">Wie schnell erfolgt die Abholung?</p>
                  <p class="text-ink-soft text-sm">In der Regel innerhalb weniger Tage nach Terminvereinbarung.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Kontakt',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/kontakt' }],
})

useSeoMeta({
  title: 'Kontakt | Roller Entsorgen Deutschland',
  description: 'Stellen Sie jetzt Ihre kostenlose Entsorgungsanfrage. Wir holen Ihren Roller, Mofa oder Motorrad deutschlandweit kostenlos ab.',
  ogTitle: 'Kontakt | Roller Entsorgen Deutschland',
  ogDescription: 'Stellen Sie jetzt Ihre kostenlose Entsorgungsanfrage für Ihren Roller, Mofa oder Motorrad.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/kontakt',
})

const benefits = [
  '100% kostenlose Abholung',
  'Deutschlandweiter Service',
  'Schnelle Terminvereinbarung',
  'Umweltgerechte Entsorgung',
  'Alle Marken & Zustände',
]
</script>
