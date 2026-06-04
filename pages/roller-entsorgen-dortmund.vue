<template>
  <CityLandingPage
    badge="Standort Dortmund & Umgebung"
    heading="Roller Entsorgen in Dortmund"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Dortmund und dem Ruhrgebiet. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Dortmund"
    :service-description="serviceDescription"
    city-name="Dortmund"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Dortmund',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-dortmund' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Dortmund | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Dortmund kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad abholen lassen. Kostenlose Entsorgung in Dortmund und dem Ruhrgebiet. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Dortmund | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Dortmund und dem Ruhrgebiet.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-dortmund',
})

const serviceDescription = [
  'Sie möchten Ihren alten Roller in Dortmund entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Dortmund und dem gesamten Ruhrgebiet.',
  'Dortmund liegt mitten im Ruhrgebiet – Deutschlands größtem Ballungsraum. Ob in der Innenstadt, Hörde, Hombruch, Brackel, Aplerbeck oder Scharnhorst – wir kommen zu Ihnen und holen Ihren Roller kostenlos ab.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Das Ruhrgebiet bietet mit seinen vielen Nachbarstädten kurze Wege. Wir holen auch in Bochum, Essen, Hagen, Unna, Lünen, Witten und der gesamten Region kostenlos ab.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Dortmund?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Dortmund und holen Ihren Roller kostenlos ab.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Dortmund?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Ruhrgebiet ab?',
    answer: 'Ja, wir holen in allen Städten des Ruhrgebiets ab: Bochum, Essen, Hagen, Unna, Lünen, Witten, Gelsenkirchen, Herne und der gesamten Region.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere?',
    answer: 'Nein, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls vorhanden, halten Sie diese bitte bereit.',
  },
  {
    question: 'Welche Fahrzeuge werden abgeholt?',
    answer: 'Wir holen Roller, Scooter, Mofas, Mopeds, Motorräder und Quads in jedem Zustand ab – alle Marken und Modelle.',
  },
]

const surroundingAreas = [
  { name: 'Bochum' },
  { name: 'Essen' },
  { name: 'Hagen' },
  { name: 'Unna' },
  { name: 'Lünen' },
  { name: 'Witten' },
  { name: 'Gelsenkirchen' },
  { name: 'Herne' },
  { name: 'Iserlohn' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/roller-entsorgen-koeln', label: 'Roller entsorgen Köln' },
  { to: '/roller-entsorgen-duesseldorf', label: 'Roller entsorgen Düsseldorf' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
