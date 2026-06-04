<template>
  <CityLandingPage
    badge="Standort Hannover & Umgebung"
    heading="Roller Entsorgen in Hannover"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Hannover und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Hannover"
    :service-description="serviceDescription"
    city-name="Hannover"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Hannover',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-hannover' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Hannover | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Hannover kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad abholen lassen. Kostenlose Entsorgung in Hannover und Umgebung. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Hannover | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Hannover und Niedersachsen.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-hannover',
})

const serviceDescription = [
  'Sie suchen eine Möglichkeit, Ihren alten Roller in Hannover zu entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Hannover und der Region.',
  'Ob in der Südstadt, Linden, List, Vahrenwald, Ricklingen oder einem anderen Stadtteil – wir kommen zu Ihnen und holen Ihren Roller kostenlos ab.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Hannover ist Niedersachsens Landeshauptstadt – wir holen auch in Braunschweig, Hildesheim, Celle, Langenhagen und der gesamten Region kostenlos ab.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Hannover?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Hannover und holen Ihren Roller kostenlos ab.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Hannover?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Umland von Hannover ab?',
    answer: 'Ja, wir holen auch in Braunschweig, Hildesheim, Celle, Langenhagen, Garbsen, Laatzen, Burgdorf und der gesamten Region ab.',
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
  { name: 'Braunschweig' },
  { name: 'Hildesheim' },
  { name: 'Celle' },
  { name: 'Langenhagen' },
  { name: 'Garbsen' },
  { name: 'Laatzen' },
  { name: 'Burgdorf' },
  { name: 'Hameln' },
  { name: 'Peine' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-entsorgen-hamburg', label: 'Roller entsorgen Hamburg' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
