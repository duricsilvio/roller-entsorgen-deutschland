<template>
  <div>
    <HomeHero />
    <HomeProcessSteps />
    <HomeServices />

    <!-- SEO Content Section -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-10">
            <span class="badge-brand mb-4"><Icon name="mdi:information" class="w-4 h-4" /> Gut zu wissen</span>
            <h2>Roller entsorgen – <span class="highlight">alles Wichtige</span></h2>
          </div>

          <div class="card mb-6">
            <div class="text-ink-soft text-sm sm:text-base space-y-4 leading-relaxed">
              <p>
                Einen alten Roller zu entsorgen kann kompliziert und teuer sein – muss es aber nicht.
                Bei <strong class="text-ink">Roller Entsorgen Deutschland</strong> holen wir Ihren Schrottroller,
                Unfallroller, Mofa, Moped oder Motorrad <strong class="text-ink">komplett kostenlos</strong> bei
                Ihnen ab. Deutschlandweit, ohne versteckte Kosten, seit 1993.
              </p>
              <p>
                Viele Besitzer stehen vor der Frage: <em>Wo kann ich meinen alten Roller entsorgen?</em>
                Die Optionen sind oft unbefriedigend: Der Schrottplatz verlangt 50-150€ für die Annahme,
                Entsorgungsbetriebe mit Abholung nehmen 100-300€, und den Roller selbst zu transportieren
                ist bei einem nicht fahrbereiten Fahrzeug schwierig. Unsere Lösung: Wir kommen zu Ihnen,
                laden den Roller auf und entsorgen ihn fachgerecht – für 0€.
              </p>
              <h3 class="text-lg sm:text-xl text-ink pt-2">Welche Fahrzeuge entsorgen wir?</h3>
              <p>
                Wir entsorgen alle Arten von Zweirädern: <NuxtLink to="/schrottroller-entsorgen" class="text-brand-700 font-semibold hover:underline">Schrottroller</NuxtLink>
                und Motorroller aller Marken, <NuxtLink to="/mofa-entsorgen" class="text-brand-700 font-semibold hover:underline">Mofas</NuxtLink>
                und <NuxtLink to="/moped-entsorgen" class="text-brand-700 font-semibold hover:underline">Mopeds</NuxtLink> bis 50ccm,
                <NuxtLink to="/motorrad-entsorgen" class="text-brand-700 font-semibold hover:underline">Motorräder</NuxtLink> aller Größen
                und sogar <NuxtLink to="/e-roller-entsorgen" class="text-brand-700 font-semibold hover:underline">E-Roller</NuxtLink> mit
                fachgerechter Batterie-Entsorgung. Der Zustand spielt keine Rolle: schrottreif, verunfallt,
                Motorschaden, nicht fahrbereit, ohne Papiere – wir nehmen alles an.
              </p>
              <h3 class="text-lg sm:text-xl text-ink pt-2">Umweltgerechte Entsorgung</h3>
              <p>
                Jedes Fahrzeug wird fachgerecht zerlegt und die Materialien dem Recyclingkreislauf zugeführt.
                Schadstoffe wie Altöl, Bremsflüssigkeit, Kühlmittel und Batterien werden sicher entsorgt.
                Metalle wie Stahl, Aluminium und Kupfer werden recycelt. So leisten wir gemeinsam einen
                Beitrag zum Umweltschutz – und Sie werden Ihren alten Roller los, ohne einen Cent zu bezahlen.
              </p>
              <h3 class="text-lg sm:text-xl text-ink pt-2">Deutschlandweit aktiv</h3>
              <p>
                Unser Service ist nicht auf eine Region beschränkt. Wir holen Roller und Motorräder in
                ganz Deutschland ab – von
                <NuxtLink to="/roller-entsorgen-berlin" class="text-brand-700 font-semibold hover:underline">Berlin</NuxtLink> bis
                <NuxtLink to="/roller-entsorgen-muenchen" class="text-brand-700 font-semibold hover:underline">München</NuxtLink>,
                von <NuxtLink to="/roller-entsorgen-hamburg" class="text-brand-700 font-semibold hover:underline">Hamburg</NuxtLink> bis
                <NuxtLink to="/roller-entsorgen-stuttgart" class="text-brand-700 font-semibold hover:underline">Stuttgart</NuxtLink>,
                von <NuxtLink to="/roller-entsorgen-koeln" class="text-brand-700 font-semibold hover:underline">Köln</NuxtLink> bis
                <NuxtLink to="/roller-entsorgen-frankfurt" class="text-brand-700 font-semibold hover:underline">Frankfurt</NuxtLink>.
                Egal ob Großstadt oder ländliche Region – wir sind für Sie da.
              </p>
            </div>
          </div>

          <!-- FAQ Section -->
          <div class="card">
            <h2 class="text-2xl sm:text-3xl mb-5">Häufig gestellte Fragen</h2>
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
      </div>
    </section>

    <HomeCTA />
  </div>
</template>

<script setup lang="ts">
useHead({
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de' }],
})

const faqs = [
  {
    question: 'Wo kann ich meinen alten Roller entsorgen?',
    answer: 'Am einfachsten über unseren kostenlosen Abholservice. Stellen Sie eine Anfrage und wir holen den Roller direkt bei Ihnen zu Hause ab – kostenlos und deutschlandweit. Sie sparen sich den Transport zum Schrottplatz und die damit verbundenen Kosten.',
  },
  {
    question: 'Was kostet es, einen Roller zu verschrotten?',
    answer: 'Bei uns kostet es nichts – 0€. Auf einem herkömmlichen Schrottplatz zahlen Sie 50-150€, bei Entsorgungsbetrieben mit Abholung sogar 100-300€. Bei Roller Entsorgen Deutschland ist der gesamte Service kostenlos.',
  },
  {
    question: 'Kann man einen Roller ohne Papiere entsorgen?',
    answer: 'Ja, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls die Papiere vorhanden sind, halten Sie diese bitte bereit – das vereinfacht den Prozess. Aber auch ohne Papiere holen wir Ihr Fahrzeug kostenlos ab.',
  },
  {
    question: 'Welche Fahrzeuge werden kostenlos abgeholt?',
    answer: 'Wir holen Roller, Scooter, Mofas, Mopeds, Motorräder, E-Roller und Quads kostenlos ab. Der Zustand spielt keine Rolle: schrottreif, Unfallschaden, Motorschaden, nicht fahrbereit – alles wird angenommen.',
  },
  {
    question: 'Wie schnell wird mein Roller abgeholt?',
    answer: 'In der Regel können wir innerhalb weniger Tage nach Ihrer Anfrage einen Abholtermin vereinbaren. In manchen Regionen sogar schon am nächsten Tag.',
  },
  {
    question: 'Ist die Abholung wirklich deutschlandweit?',
    answer: 'Ja, wir holen in ganz Deutschland ab – in allen 16 Bundesländern. Ob Großstadt oder ländliche Region, wir kommen zu Ihnen.',
  },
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
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
])

useSeoMeta({
  title: 'Roller Entsorgen Kostenlos | Gratis Abholung & Entsorgung Deutschlandweit',
  description: 'Roller entsorgen kostenlos! Schrottroller, Motorrad, Mofa oder Moped gratis abholen und fachgerecht entsorgen lassen. Deutschlandweite Abholung – seit 1993. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Kostenlos | Gratis Abholung Deutschlandweit',
  ogDescription: 'Kostenlose Roller und Motorrad Entsorgung deutschlandweit. Schrottroller, Unfallroller oder Mofa kostenlos abholen lassen.',
  ogUrl: 'https://roller-entsorgen-deutschland.de',
})
</script>
