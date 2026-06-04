<template>
  <CityLandingPage
    badge="Standort Frankfurt & Umgebung"
    heading="Roller Entsorgen in Frankfurt"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Frankfurt am Main und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Frankfurt am Main"
    :service-description="serviceDescription"
    city-name="Frankfurt"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Frankfurt',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-frankfurt' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Frankfurt | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Frankfurt kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad in Frankfurt am Main abholen lassen. Kostenlose Entsorgung. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Frankfurt | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Frankfurt am Main und dem Rhein-Main-Gebiet.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-frankfurt',
})

const serviceDescription = [
  'Sie möchten Ihren alten Roller in Frankfurt am Main entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Frankfurt und dem gesamten Rhein-Main-Gebiet.',
  'Ob in Sachsenhausen, Bornheim, Bockenheim, Nordend, Höchst oder einem anderen Frankfurter Stadtteil – wir kommen zu Ihnen und holen Ihren Roller kostenlos ab. Unser Service ist die bequeme Alternative zum Schrottplatz.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Frankfurt liegt im Herzen des Rhein-Main-Gebiets. Wir holen auch in Offenbach, Wiesbaden, Mainz, Darmstadt, Hanau und der gesamten Region kostenlos ab.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Frankfurt?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Frankfurt und holen Ihren Roller kostenlos ab.',
  },
  {
    question: 'In welchen Frankfurter Stadtteilen holen Sie ab?',
    answer: 'Wir holen in allen Frankfurter Stadtteilen ab: Innenstadt, Sachsenhausen, Bornheim, Bockenheim, Nordend, Höchst, Bergen-Enkheim, Gallus, Fechenheim, Niederrad und allen weiteren.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Frankfurt?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Rhein-Main-Gebiet ab?',
    answer: 'Ja, wir holen auch in Offenbach, Wiesbaden, Mainz, Darmstadt, Hanau, Bad Homburg und der gesamten Region kostenlos ab.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere?',
    answer: 'Nein, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls vorhanden, halten Sie diese bitte bereit.',
  },
]

const surroundingAreas = [
  { name: 'Offenbach' },
  { name: 'Wiesbaden' },
  { name: 'Mainz' },
  { name: 'Darmstadt' },
  { name: 'Hanau' },
  { name: 'Bad Homburg' },
  { name: 'Rüsselsheim' },
  { name: 'Friedberg' },
  { name: 'Aschaffenburg' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-entsorgen-stuttgart', label: 'Roller entsorgen Stuttgart' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
