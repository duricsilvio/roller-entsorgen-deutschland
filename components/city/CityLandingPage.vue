<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20">
        <div class="max-w-3xl">
          <span class="eyebrow mb-5">
            <Icon name="mdi:map-marker" class="w-4 h-4 text-brand-600" />
            {{ badge }}
          </span>
          <h1 class="text-balance mb-4">{{ heading }}</h1>
          <p class="text-base sm:text-lg text-ink-soft max-w-2xl mb-7">{{ subheading }}</p>
          <div class="flex flex-col sm:flex-row gap-3">
            <NuxtLink to="/kontakt" class="btn-sun btn-lg">
              <Icon name="mdi:scooter" class="w-5 h-5" />
              Jetzt gratis abholen
            </NuxtLink>
            <a href="tel:+4915234575602" class="btn-ghost btn-lg">
              <Icon name="mdi:phone" class="w-5 h-5 text-brand-600" />
              Anrufen
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <!-- Content Area -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Service Description -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-4">{{ serviceTitle }}</h2>
              <div class="text-ink-soft text-sm sm:text-base space-y-4 leading-relaxed">
                <p v-for="(paragraph, i) in serviceDescription" :key="i">{{ paragraph }}</p>
              </div>
            </div>

            <!-- What We Pick Up -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5">Welche Fahrzeuge entsorgen wir{{ cityInfix }}?</h2>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  v-for="vehicle in vehicles"
                  :key="vehicle.title"
                  class="text-center p-4 bg-sand-100 border border-sand-200 rounded-2xl"
                >
                  <span class="inline-flex w-11 h-11 rounded-xl bg-brand-100 items-center justify-center mb-2">
                    <Icon :name="vehicle.icon" class="w-6 h-6 text-brand-600" />
                  </span>
                  <p class="text-xs sm:text-sm font-bold text-ink">{{ vehicle.title }}</p>
                </div>
              </div>
            </div>

            <!-- How It Works -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5">So funktioniert die Abholung{{ cityInfix }}</h2>
              <div class="space-y-2">
                <div v-for="(step, index) in steps" :key="step.title" class="flex gap-4">
                  <div class="flex flex-col items-center">
                    <span class="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-extrabold shadow-soft flex-shrink-0">
                      {{ index + 1 }}
                    </span>
                    <div v-if="index < steps.length - 1" class="w-0.5 flex-1 min-h-[1.5rem] bg-brand-200 my-1"></div>
                  </div>
                  <div class="flex-1 pb-5">
                    <h3 class="text-base sm:text-lg mb-1">{{ step.title }}</h3>
                    <p class="text-sm text-ink-soft leading-relaxed">{{ step.description }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- FAQ Section -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5">Häufige Fragen{{ citySuffix }}</h2>
              <div class="space-y-3">
                <div
                  v-for="(faq, index) in faqs"
                  :key="index"
                  class="bg-sand-100 border border-sand-200 rounded-2xl overflow-hidden"
                >
                  <button @click="toggleFaq(index)" class="w-full flex items-center justify-between text-left p-4 gap-4">
                    <h3 class="font-bold text-sm sm:text-base text-ink">{{ faq.question }}</h3>
                    <span class="w-7 h-7 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                      <Icon :name="openFaq === index ? 'mdi:minus' : 'mdi:plus'" class="w-4 h-4 text-brand-600" />
                    </span>
                  </button>
                  <div v-show="openFaq === index" class="px-4 pb-4 text-ink-soft text-sm leading-relaxed">
                    {{ faq.answer }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6 lg:sticky lg:top-24 self-start">
            <!-- CTA Card -->
            <div class="card bg-gradient-to-br from-brand-700 to-brand-600 border-brand-700 text-white">
              <h3 class="text-white text-xl mb-2">Roller entsorgen{{ cityInfix }}!</h3>
              <p class="text-brand-100 text-sm mb-5">Kostenlose Abholung – schnell und unkompliziert direkt bei Ihnen.</p>
              <div class="space-y-3">
                <NuxtLink to="/kontakt" class="btn-sun w-full">
                  <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
                  Anfrage stellen
                </NuxtLink>
                <a href="tel:+4915234575602" class="btn bg-white/10 text-white hover:bg-white/20 border border-white/20 w-full">
                  <Icon name="mdi:phone" class="w-5 h-5" />
                  Anrufen
                </a>
              </div>
            </div>

            <!-- Benefits -->
            <div class="card">
              <h3 class="text-lg mb-4">Ihre Vorteile</h3>
              <ul class="space-y-3">
                <li v-for="benefit in benefits" :key="benefit" class="flex items-start gap-3">
                  <span class="mt-0.5 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:check" class="w-3.5 h-3.5 text-brand-600" />
                  </span>
                  <span class="text-ink-soft text-sm">{{ benefit }}</span>
                </li>
              </ul>
            </div>

            <!-- Surrounding Areas -->
            <div v-if="surroundingAreas.length" class="card">
              <h3 class="text-lg mb-4">Auch in der Umgebung</h3>
              <div class="flex flex-wrap gap-2">
                <template v-for="area in surroundingAreas" :key="area.name">
                  <NuxtLink
                    v-if="area.to"
                    :to="area.to"
                    class="bg-sand-100 text-ink-soft hover:text-brand-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-sand-200 hover:border-brand-300 transition-colors"
                  >{{ area.name }}</NuxtLink>
                  <span
                    v-else
                    class="bg-sand-100 text-ink-soft px-3 py-1.5 rounded-full text-xs font-semibold border border-sand-200"
                  >{{ area.name }}</span>
                </template>
              </div>
            </div>

            <!-- Related links -->
            <div class="card">
              <h3 class="text-lg mb-4">Weitere Infos</h3>
              <ul class="space-y-2.5">
                <li v-for="link in relatedLinks" :key="link.to">
                  <NuxtLink :to="link.to" class="group flex items-center gap-2 text-ink-soft hover:text-brand-700 transition-colors text-sm font-semibold">
                    <Icon name="mdi:arrow-right" class="w-4 h-4 text-brand-500 group-hover:translate-x-0.5 transition-transform" />
                    {{ link.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- City list -->
    <HomeCTA />
  </div>
</template>

<script setup lang="ts">
interface FAQ { question: string; answer: string }
interface Vehicle { icon: string; title: string }
interface Step { title: string; description: string }
interface Area { name: string; to?: string }
interface RelatedLink { to: string; label: string }

const props = withDefaults(defineProps<{
  badge: string
  heading: string
  subheading: string
  serviceTitle: string
  serviceDescription: string[]
  cityName?: string
  vehicles?: Vehicle[]
  steps?: Step[]
  faqs: FAQ[]
  benefits?: string[]
  surroundingAreas?: Area[]
  relatedLinks?: RelatedLink[]
}>(), {
  vehicles: () => [
    { icon: 'mdi:scooter', title: 'Roller & Scooter' },
    { icon: 'mdi:moped', title: 'Mofas & Mopeds' },
    { icon: 'mdi:motorbike', title: 'Motorräder' },
    { icon: 'mdi:atv', title: 'Quads & ATVs' },
  ],
  steps: () => [
    {
      title: 'Anfrage stellen',
      description: 'Füllen Sie unser Formular aus oder rufen Sie uns an. Teilen Sie uns die Details zu Ihrem Fahrzeug mit.',
    },
    {
      title: 'Termin vereinbaren',
      description: 'Wir kontaktieren Sie schnellstmöglich und vereinbaren einen passenden Abholtermin.',
    },
    {
      title: 'Kostenlose Abholung & Entsorgung',
      description: 'Wir holen Ihr Fahrzeug ab und kümmern uns um die fachgerechte, umweltfreundliche Entsorgung.',
    },
  ],
  benefits: () => [
    '100% kostenlose Abholung',
    'Schnelle Terminvereinbarung',
    'Umweltgerechte Entsorgung',
    'Alle Marken & Zustände',
    'Über 30 Jahre Erfahrung',
    'Auch ohne Fahrzeugpapiere',
  ],
  surroundingAreas: () => [],
  relatedLinks: () => [
    { to: '/service', label: 'Alle Leistungen' },
    { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
    { to: '/kontakt', label: 'Kontakt aufnehmen' },
  ],
})

const cityInfix = computed(() => props.cityName ? ` in ${props.cityName}` : '')
const citySuffix = computed(() => props.cityName ? ` – ${props.cityName}` : '')

const openFaq = ref<number | null>(null)
const toggleFaq = (index: number) => {
  openFaq.value = openFaq.value === index ? null : index
}

useSchemaOrg([
  {
    '@type': 'FAQPage',
    mainEntity: props.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  },
])
</script>
