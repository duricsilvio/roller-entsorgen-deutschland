<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:cash-remove" class="w-4 h-4 text-brand-600" /> 100% Kostenlos</span>
        <h1 class="mb-4">Roller verschrotten – <span class="highlight">Kosten</span></h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Was kostet es, einen Roller zu verschrotten? Bei uns ist die Antwort einfach: Nichts! Kostenlose Abholung und Entsorgung deutschlandweit.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <!-- Content -->
          <div class="lg:col-span-2 space-y-6">
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-4">Was kostet es, einen Roller zu entsorgen?</h2>
              <div class="text-ink-soft text-sm sm:text-base space-y-4 leading-relaxed">
                <p>
                  Viele Roller-Besitzer fragen sich: Was kostet es, einen alten Roller verschrotten zu lassen?
                  Die gute Nachricht: Bei Roller Entsorgen Deutschland fallen für Sie <strong class="text-ink">keinerlei Kosten</strong> an.
                  Wir holen Ihren Schrottroller, Unfallroller, Mofa oder Motorrad kostenlos bei Ihnen ab.
                </p>
                <p>
                  Anders als bei vielen Schrottplätzen oder Entsorgungsbetrieben, die teilweise hohe Gebühren für die
                  Annahme und Verschrottung verlangen, ist unser Service komplett kostenfrei. Das gilt sowohl für die
                  Abholung als auch für die fachgerechte Entsorgung Ihres Fahrzeugs.
                </p>
              </div>
            </div>

            <!-- Cost Comparison -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5">Kostenvergleich: Roller Entsorgung</h2>
              <div class="space-y-3">
                <div v-for="row in comparison" :key="row.label" class="flex items-center justify-between bg-sand-100 border border-sand-200 rounded-2xl p-4">
                  <div class="flex items-center gap-3">
                    <Icon name="mdi:close-circle" class="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span class="text-sm sm:text-base text-ink font-medium">{{ row.label }}</span>
                  </div>
                  <span class="text-red-500 font-bold text-sm sm:text-base whitespace-nowrap">{{ row.price }}</span>
                </div>
                <div class="flex items-center justify-between bg-brand-600 rounded-2xl p-4 shadow-soft">
                  <div class="flex items-center gap-3">
                    <Icon name="mdi:check-circle" class="w-5 h-5 text-white flex-shrink-0" />
                    <span class="text-sm sm:text-base text-white font-bold">Roller Entsorgen Deutschland</span>
                  </div>
                  <span class="text-white font-extrabold text-lg sm:text-xl">0 €</span>
                </div>
              </div>
            </div>

            <!-- Why Free -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-4">Warum ist die Roller Entsorgung bei uns kostenlos?</h2>
              <div class="text-ink-soft text-sm sm:text-base space-y-4 leading-relaxed">
                <p>
                  Unser Geschäftsmodell basiert auf dem Recycling und der Wiederverwertung von Fahrzeugteilen und Materialien.
                  Die gewonnenen Rohstoffe – Metalle, Kunststoffe und andere Wertstoffe – haben einen Marktwert, der die
                  Kosten für Abholung und Entsorgung deckt.
                </p>
                <p>
                  So profitieren alle Seiten: Sie werden Ihren alten Roller kostenlos los, und wir gewinnen wertvolle
                  Rohstoffe zurück. Gleichzeitig wird die Umwelt durch fachgerechtes Recycling geschont.
                </p>
              </div>
            </div>

            <!-- FAQ -->
            <div class="card">
              <h2 class="text-2xl sm:text-3xl mb-5">Häufige Fragen zu den Kosten</h2>
              <div class="space-y-3">
                <div v-for="(faq, index) in faqs" :key="index" class="bg-sand-100 border border-sand-200 rounded-2xl overflow-hidden">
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
            <div class="card bg-gradient-to-br from-brand-700 to-brand-600 border-brand-700 text-white text-center">
              <div class="text-5xl font-extrabold text-sun-300 mb-1">0 €</div>
              <p class="text-brand-100 text-sm mb-5">Keine Kosten. Garantiert.</p>
              <div class="space-y-3">
                <NuxtLink to="/kontakt" class="btn-sun w-full">
                  <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
                  Kostenlos entsorgen
                </NuxtLink>
                <a href="tel:+4915234575602" class="btn bg-white/10 text-white hover:bg-white/20 border border-white/20 w-full">
                  <Icon name="mdi:phone" class="w-5 h-5" />
                  Anrufen
                </a>
              </div>
            </div>

            <div class="card">
              <h3 class="text-lg mb-4">Inklusive Leistungen</h3>
              <ul class="space-y-3">
                <li v-for="item in included" :key="item" class="flex items-start gap-3">
                  <span class="mt-0.5 w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <Icon name="mdi:check" class="w-3.5 h-3.5 text-brand-600" />
                  </span>
                  <span class="text-ink-soft text-sm">{{ item }}</span>
                </li>
              </ul>
            </div>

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

    <HomeCTA />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Verschrotten Kosten',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-verschrotten-kosten' }],
})

useSeoMeta({
  title: 'Roller Verschrotten Kosten: 0€ | Kostenlose Roller & Motorrad Entsorgung',
  description: 'Was kostet Roller verschrotten? Bei uns 0€! Kostenlose Abholung & Entsorgung von Rollern, Mofas und Motorrädern. Keine versteckten Kosten. Preisvergleich & alle Infos hier.',
  ogTitle: 'Roller Verschrotten Kosten – 0€ bei Roller Entsorgen Deutschland',
  ogDescription: 'Roller verschrotten kostenlos! Keine Kosten für Abholung und Entsorgung. Deutschlandweit.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-verschrotten-kosten',
})

const comparison = [
  { label: 'Schrottplatz (Selbstanlieferung)', price: '50 – 150 €' },
  { label: 'Entsorgungsbetrieb mit Abholung', price: '100 – 300 €' },
  { label: 'Abmeldung beim Straßenverkehrsamt', price: '5 – 15 €' },
]

const included = [
  'Kostenlose Abholung vor Ort',
  'Fachgerechte Verschrottung',
  'Umweltgerechte Entsorgung',
  'Keine Anfahrtskosten',
  'Keine versteckten Gebühren',
  'Auch ohne Fahrzeugpapiere',
]

const faqs = [
  { question: 'Was kostet es, einen Motorroller zu entsorgen?', answer: 'Bei Roller Entsorgen Deutschland ist die Entsorgung Ihres Motorrollers komplett kostenlos. Wir holen das Fahrzeug bei Ihnen ab und kümmern uns um die fachgerechte Entsorgung – ohne jegliche Kosten für Sie.' },
  { question: 'Muss ich für die Abholung bezahlen?', answer: 'Nein, die Abholung ist in unserem kostenlosen Service enthalten. Egal wo Sie in Deutschland wohnen, wir kommen zu Ihnen und holen den Roller kostenlos ab.' },
  { question: 'Gibt es versteckte Kosten bei der Roller Verschrottung?', answer: 'Nein, es gibt keine versteckten Kosten. Unser Service ist zu 100% kostenlos – von der Anfrage über die Abholung bis zur endgültigen Entsorgung.' },
  { question: 'Wie viel kostet es, einen Roller auf dem Schrottplatz abzugeben?', answer: 'Auf einem herkömmlichen Schrottplatz zahlen Sie in der Regel 50-150€ für die Annahme eines Rollers. Bei einem Entsorgungsbetrieb mit Abholung sogar 100-300€. Bei uns hingegen ist die Entsorgung komplett kostenlos, und Sie müssen den Roller nicht einmal selbst transportieren.' },
  { question: 'Was kostet eine Motorrad Entsorgung?', answer: 'Auch die Entsorgung von Motorrädern ist bei uns kostenlos. Wir holen Motorräder aller Marken und in jedem Zustand kostenfrei bei Ihnen ab.' },
  { question: 'Warum ist die Roller Verschrottung bei Ihnen kostenlos?', answer: 'Unser Geschäftsmodell basiert auf dem Recycling der Fahrzeugteile. Die gewonnenen Rohstoffe – Metalle, Kunststoffe und andere Wertstoffe – decken unsere Kosten. So profitieren Sie von einer kostenlosen Entsorgung, und wir gewinnen wertvolle Materialien zurück.' },
  { question: 'Was kostet die Abmeldung eines Rollers beim Straßenverkehrsamt?', answer: 'Die Abmeldung beim Straßenverkehrsamt kostet in der Regel 5-15€. Wir empfehlen, den Roller vor der Entsorgung abzumelden, um laufende Versicherungskosten zu sparen. Die Abmeldung ist aber keine Voraussetzung für unseren Service.' },
  { question: 'Was kostet es, ein Mofa oder Moped entsorgen zu lassen?', answer: 'Bei uns kostet die Entsorgung von Mofas und Mopeds ebenfalls nichts. Wir holen alle Zweiräder – vom Mofa über das Moped bis zum Motorrad – kostenlos bei Ihnen ab.' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-entsorgen-kostenlos', label: 'Roller entsorgen kostenlos' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/motorrad-verschrotten', label: 'Motorrad verschrotten' },
  { to: '/mofa-entsorgen', label: 'Mofa entsorgen' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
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
