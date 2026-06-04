<template>
  <section class="section bg-sand-50">
    <div class="container-custom">
      <div class="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
        <span class="badge-sun mb-4"><Icon name="mdi:lightning-bolt" class="w-4 h-4" /> So einfach geht's</span>
        <h2 class="mb-4">In <span class="highlight">3 Schritten</span> rollerfrei</h2>
        <p class="text-ink-soft text-base sm:text-lg">
          Kein Transport, kein Schrottplatz, kein Papierkram. Sie melden sich – wir kümmern uns um den Rest.
        </p>
      </div>

      <div class="grid md:grid-cols-3 gap-5 sm:gap-6 relative">
        <!-- connecting dashed line on desktop -->
        <div class="hidden md:block absolute top-16 left-[16%] right-[16%] h-px border-t-2 border-dashed border-brand-300"></div>

        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="card-hover relative text-center md:text-left"
        >
          <div class="flex items-center gap-4 mb-4">
            <span class="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-600 text-white shadow-soft">
              <Icon :name="step.icon" class="w-7 h-7" />
              <span class="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-sun-500 text-white text-sm font-extrabold flex items-center justify-center border-2 border-white">
                {{ index + 1 }}
              </span>
            </span>
            <h3 class="md:text-xl">{{ step.title }}</h3>
          </div>
          <p class="text-ink-soft text-sm sm:text-base leading-relaxed">{{ step.description }}</p>
        </div>
      </div>

      <div class="text-center mt-10 sm:mt-12">
        <NuxtLink to="/kontakt" class="btn-sun btn-lg">
          <Icon name="mdi:arrow-right-circle" class="w-5 h-5" />
          Jetzt Abholung starten
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    icon: 'mdi:message-text',
    title: 'Anfrage senden',
    description: 'Formular ausfüllen oder anrufen. Marke, Zustand und Abholort genügen – in 2 Minuten erledigt.',
  },
  {
    icon: 'mdi:calendar-check',
    title: 'Termin erhalten',
    description: 'Wir melden uns kurzfristig und stimmen einen Abholtermin ab, der in Ihren Alltag passt.',
  },
  {
    icon: 'mdi:truck-check',
    title: 'Gratis abholen',
    description: 'Unser Team holt das Fahrzeug ab und entsorgt es fachgerecht und umweltfreundlich – 0 €.',
  },
]
</script>
