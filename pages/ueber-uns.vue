<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-hero-mesh">
      <div class="absolute inset-0 dot-grid opacity-40 pointer-events-none"></div>
      <div class="container-custom relative z-10 py-12 sm:py-16 md:py-20 text-center">
        <span class="eyebrow mb-5"><Icon name="mdi:account-group" class="w-4 h-4 text-brand-600" /> Seit 1993</span>
        <h1 class="mb-4">Über <span class="highlight">uns</span></h1>
        <p class="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto">
          Ihr zuverlässiger Partner für die kostenlose Roller-Entsorgung – deutschlandweit, seit über 30 Jahren.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <section class="section bg-sand-50">
      <div class="container-custom">
        <div class="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-16">
          <!-- Text -->
          <div>
            <span class="badge-brand mb-4"><Icon name="mdi:history" class="w-4 h-4" /> Unsere Geschichte</span>
            <h2 class="mb-5">Aus einem Familienbetrieb gewachsen</h2>
            <div class="space-y-4 text-ink-soft text-base leading-relaxed">
              <p>
                Seit über 30 Jahren sind wir im Bereich der Fahrzeugentsorgung tätig. Was 1993 als kleines
                Familienunternehmen in Stuttgart begann, hat sich zu einem deutschlandweit agierenden
                Entsorgungsservice entwickelt.
              </p>
              <p>
                Unsere Mission ist einfach: Wir möchten es Ihnen so leicht wie möglich machen, Ihr altes,
                kaputtes oder nicht mehr fahrtüchtiges Zweirad loszuwerden – und das komplett kostenlos.
              </p>
              <p>
                Dabei legen wir größten Wert auf umweltgerechte Entsorgung und nachhaltiges Recycling.
                Jedes Fahrzeug wird fachgerecht zerlegt und die verwertbaren Materialien dem Recyclingkreislauf zugeführt.
              </p>
            </div>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-2 gap-4">
            <div v-for="stat in stats" :key="stat.label" class="card-hover text-center">
              <div class="text-4xl sm:text-5xl font-extrabold text-brand-600 mb-2">{{ stat.value }}</div>
              <p class="text-ink-muted text-sm font-semibold">{{ stat.label }}</p>
            </div>
          </div>
        </div>

        <!-- Values -->
        <div class="relative overflow-hidden rounded-4xl bg-ink p-6 sm:p-10 md:p-12 text-white">
          <div class="absolute inset-0 dot-grid opacity-10"></div>
          <h2 class="text-white text-center mb-10 relative">Unsere Werte</h2>
          <div class="grid md:grid-cols-3 gap-8 relative">
            <div v-for="value in values" :key="value.title" class="text-center">
              <span class="inline-flex w-16 h-16 rounded-2xl bg-brand-600 items-center justify-center mb-4">
                <Icon :name="value.icon" class="w-8 h-8 text-white" />
              </span>
              <h3 class="text-white text-xl mb-2">{{ value.title }}</h3>
              <p class="text-sand-400/80 text-sm leading-relaxed">{{ value.description }}</p>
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
  title: 'Über uns',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/ueber-uns' }],
})

useSeoMeta({
  title: 'Über uns | Roller Entsorgen Deutschland – Seit 1993 Deutschlandweit',
  description: 'Seit 1993 Ihr Partner für kostenlose Roller & Motorrad Entsorgung deutschlandweit. Über 1000 Fahrzeuge entsorgt. Erfahren Sie mehr über unsere Geschichte, Mission und Werte.',
  ogTitle: 'Über uns | Roller Entsorgen Deutschland',
  ogDescription: 'Seit 1993 Ihr Partner für kostenlose Roller Entsorgung in ganz Deutschland.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/ueber-uns',
})

const stats = [
  { value: '30+', label: 'Jahre Erfahrung' },
  { value: '1000+', label: 'Entsorgte Fahrzeuge' },
  { value: '100%', label: 'Kostenlos' },
  { value: 'DE', label: 'Deutschlandweit' },
]

const values = [
  { icon: 'mdi:handshake', title: 'Zuverlässigkeit', description: 'Wir halten, was wir versprechen. Pünktliche Abholung und transparente Kommunikation.' },
  { icon: 'mdi:leaf', title: 'Nachhaltigkeit', description: 'Umweltgerechte Entsorgung und maximales Recycling sind unsere Priorität.' },
  { icon: 'mdi:account-heart', title: 'Kundenorientierung', description: 'Ihre Zufriedenheit steht an erster Stelle. Schnell, unkompliziert, kostenlos.' },
]
</script>
