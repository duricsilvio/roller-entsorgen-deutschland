<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:hand-heart" class="w-4 h-4 text-brand-600" /> Unsere Leistungen</span>
        <h1 class="mb-4">Unser <span class="highlight">Service</span></h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Kostenlose Abholung und umweltgerechte Entsorgung von Rollern, Mofas und Motorrädern.
        </p>
      </div>
    </section>

    <!-- Vehicle Types -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <h2 class="text-center mb-8 sm:mb-10">Fahrzeuge, die wir entsorgen</h2>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-12 sm:mb-16">
          <div v-for="vehicle in vehicleTypes" :key="vehicle.title" class="card-hover text-center p-5 sm:p-6">
            <span class="inline-flex w-14 h-14 rounded-2xl bg-brand-50 items-center justify-center mb-3">
              <Icon :name="vehicle.icon" class="w-7 h-7 text-brand-600" />
            </span>
            <h3 class="text-base sm:text-lg mb-1">{{ vehicle.title }}</h3>
            <p class="text-ink-muted text-xs sm:text-sm hidden sm:block">{{ vehicle.description }}</p>
          </div>
        </div>

        <!-- Conditions Accepted -->
        <div class="card mb-12 sm:mb-16">
          <h2 class="text-center mb-8">Welche Zustände akzeptieren wir?</h2>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div v-for="condition in conditions" :key="condition.title" class="flex items-start gap-3">
              <span class="w-9 h-9 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon name="mdi:check" class="w-5 h-5 text-brand-600" />
              </span>
              <div>
                <h4 class="font-bold text-ink text-sm sm:text-base">{{ condition.title }}</h4>
                <p class="text-xs sm:text-sm text-ink-muted hidden sm:block">{{ condition.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- How It Works -->
        <div class="mb-12 sm:mb-16">
          <h2 class="text-center mb-8 sm:mb-10">So funktioniert es</h2>
          <div class="grid md:grid-cols-3 gap-5 sm:gap-6">
            <div v-for="(step, index) in howItWorks" :key="step.title" class="card-hover">
              <span class="relative inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-600 text-white font-extrabold text-lg shadow-soft mb-4">
                {{ index + 1 }}
              </span>
              <h3 class="text-lg mb-2">{{ step.title }}</h3>
              <p class="text-ink-soft text-sm leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>

        <!-- Environmental Promise -->
        <div class="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-700 to-brand-600 text-white p-6 sm:p-10 md:p-12">
          <div class="absolute inset-0 dot-grid opacity-10"></div>
          <div class="grid md:grid-cols-2 gap-8 items-center relative">
            <div class="order-2 md:order-1">
              <h2 class="text-white mb-4 text-center md:text-left">Umweltgerechte Entsorgung</h2>
              <p class="text-brand-100 text-sm sm:text-base mb-6 text-center md:text-left">
                Wir legen größten Wert auf Nachhaltigkeit. Alle Fahrzeuge werden fachgerecht zerlegt
                und die Materialien dem Recyclingkreislauf zugeführt.
              </p>
              <ul class="space-y-3">
                <li v-for="point in ecoPoints" :key="point" class="flex items-center gap-3">
                  <span class="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:check" class="w-4 h-4 text-sun-300" />
                  </span>
                  <span class="text-sm sm:text-base text-brand-50">{{ point }}</span>
                </li>
              </ul>
            </div>
            <div class="flex justify-center order-1 md:order-2">
              <span class="inline-flex w-32 h-32 sm:w-40 sm:h-40 rounded-4xl bg-white/10 backdrop-blur-sm border border-white/20 items-center justify-center">
                <Icon name="mdi:leaf" class="w-16 h-16 sm:w-20 sm:h-20 text-white/90" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section bg-white">
      <div class="container-custom max-w-4xl">
        <h2 class="text-center mb-8 sm:mb-10">Häufig gestellte Fragen</h2>
        <div class="space-y-3">
          <div v-for="(faq, index) in faqs" :key="index" class="bg-sand-100 border border-sand-200 rounded-2xl overflow-hidden">
            <button @click="toggleFaq(index)" class="w-full flex items-center justify-between text-left p-4 sm:p-5 gap-4">
              <h3 class="font-bold text-sm sm:text-base md:text-lg text-ink">{{ faq.question }}</h3>
              <span class="w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <Icon :name="openFaq === index ? 'mdi:minus' : 'mdi:plus'" class="w-4 h-4 text-brand-600" />
              </span>
            </button>
            <div v-show="openFaq === index" class="px-4 sm:px-5 pb-4 sm:pb-5 text-ink-soft text-sm sm:text-base leading-relaxed">
              {{ faq.answer }}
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
  title: 'Service',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/service' }],
})

useSeoMeta({
  title: 'Service | Roller Entsorgen Deutschland',
  description: 'Kostenlose Abholung und umweltgerechte Entsorgung von Rollern, Mofas und Motorrädern. Erfahren Sie mehr über unsere Leistungen.',
  ogTitle: 'Service | Roller Entsorgen Deutschland',
  ogDescription: 'Kostenlose Abholung und umweltgerechte Entsorgung von Rollern, Mofas und Motorrädern.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/service',
})

const vehicleTypes = [
  { icon: 'mdi:scooter', title: 'Roller & Scooter', description: 'Alle Marken und Modelle, egal welcher Zustand.' },
  { icon: 'mdi:moped', title: 'Mofas & Mopeds', description: 'Kleinkrafträder bis 50ccm.' },
  { icon: 'mdi:motorbike', title: 'Motorräder', description: 'Auch größere Maschinen nehmen wir an.' },
  { icon: 'mdi:atv', title: 'Quads & ATVs', description: 'Geländefahrzeuge aller Art.' },
]

const conditions = [
  { title: 'Schrottreif', description: 'Alte, nicht mehr fahrtüchtige Fahrzeuge' },
  { title: 'Unfallschaden', description: 'Verunfallte Roller mit Totalschaden' },
  { title: 'Motorschaden', description: 'Fahrzeuge mit defektem Motor' },
  { title: 'Nicht fahrbereit', description: 'Stillgelegte oder abgemeldete Fahrzeuge' },
  { title: 'Ohne Papiere', description: 'Auch ohne Fahrzeugbrief möglich' },
  { title: 'Rostig/Verwittert', description: 'Fahrzeuge mit Korrosionsschäden' },
  { title: 'Unvollständig', description: 'Teilweise zerlegte Fahrzeuge' },
  { title: 'Sonstige Defekte', description: 'Alle anderen Schäden' },
]

const howItWorks = [
  { title: 'Anfrage stellen', description: 'Füllen Sie unser Formular aus oder rufen Sie uns an. Geben Sie die wichtigsten Informationen zu Ihrem Fahrzeug an.' },
  { title: 'Termin vereinbaren', description: 'Wir kontaktieren Sie schnellstmöglich und vereinbaren einen für Sie passenden Abholtermin.' },
  { title: 'Abholung & Entsorgung', description: 'Wir holen Ihr Fahrzeug ab und kümmern uns um die fachgerechte, umweltfreundliche Entsorgung.' },
]

const ecoPoints = [
  'Fachgerechte Demontage',
  'Sichere Entsorgung von Schadstoffen',
  'Maximale Wiederverwertung',
  'Zertifizierte Entsorgungspartner',
]

const faqs = [
  { question: 'Ist die Abholung wirklich kostenlos?', answer: 'Ja, die Abholung und Entsorgung Ihres Rollers, Mofas oder Motorrads ist für Sie komplett kostenlos. Es entstehen keine versteckten Kosten oder Gebühren.' },
  { question: 'Welche Fahrzeuge werden abgeholt?', answer: 'Wir holen Roller, Scooter, Mofas, Mopeds, Motorräder und Quads ab. Der Zustand spielt keine Rolle – auch schrottreife, verunfallte oder nicht fahrbare Fahrzeuge werden abgeholt.' },
  { question: 'Brauche ich Fahrzeugpapiere für die Entsorgung?', answer: 'Nein, wir holen auch Fahrzeuge ohne Papiere ab. Falls vorhanden, sollten Sie die Papiere aber bereithalten, da dies den Prozess vereinfacht.' },
  { question: 'Wie schnell erfolgt die Abholung?', answer: 'In der Regel können wir Ihr Fahrzeug innerhalb weniger Tage abholen. Nach Ihrer Anfrage kontaktieren wir Sie schnellstmöglich, um einen passenden Termin zu vereinbaren.' },
  { question: 'In welchen Regionen holen Sie ab?', answer: 'Wir bieten unseren kostenlosen Abholservice deutschlandweit an. Egal ob in einer Großstadt oder auf dem Land – wir kommen zu Ihnen.' },
  { question: 'Was passiert mit meinem Fahrzeug nach der Abholung?', answer: 'Ihr Fahrzeug wird fachgerecht zerlegt und die Materialien werden dem Recyclingkreislauf zugeführt. Schadstoffe werden sicher entsorgt. So leisten wir einen Beitrag zum Umweltschutz.' },
]

const openFaq = ref<number | null>(null)
const toggleFaq = (index: number) => {
  openFaq.value = openFaq.value === index ? null : index
}

useSchemaOrg([
  {
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
])
</script>
