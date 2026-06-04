<template>
  <CityLandingPage
    badge="Standort München & Umgebung"
    heading="Roller Entsorgen in München"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in München und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in München"
    :service-description="serviceDescription"
    city-name="München"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen München',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-muenchen' }],
})

useSeoMeta({
  title: 'Roller Entsorgen München | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in München kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad in München abholen lassen. Kostenlose Entsorgung in München und Umgebung. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen München | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in München und Oberbayern.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-muenchen',
})

const serviceDescription = [
  'Sie suchen eine Möglichkeit, Ihren alten Roller in München zu entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in München und der Region Oberbayern.',
  'München ist eine der motorradfreundlichsten Städte Deutschlands. Doch irgendwann wird auch das beste Zweirad alt. Wenn Ihr Roller nicht mehr fahrbereit ist, holen wir ihn kostenlos bei Ihnen ab – egal ob in Schwabing, Sendling, Bogenhausen, Pasing oder einem anderen Stadtteil.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Statt Ihren Roller selbst zum Wertstoffhof oder Schrottplatz zu bringen, nutzen Sie unseren bequemen Abholservice. Wir kommen zu Ihnen, laden den Roller auf und entsorgen ihn fachgerecht und umweltfreundlich.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in München?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in München und holen Ihren Roller kostenlos bei Ihnen ab.',
  },
  {
    question: 'In welchen Münchner Stadtteilen holen Sie ab?',
    answer: 'Wir holen in allen Münchner Stadtteilen ab: Altstadt-Lehel, Schwabing, Maxvorstadt, Sendling, Bogenhausen, Pasing, Laim, Haidhausen, Giesing, Moosach, Milbertshofen, Riem und allen weiteren.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in München?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Münchner Umland ab?',
    answer: 'Ja, wir holen auch in Freising, Dachau, Starnberg, Erding, Fürstenfeldbruck, Germering, Garching und der gesamten Region kostenlos ab.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere?',
    answer: 'Nein, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls vorhanden, halten Sie diese bitte bereit.',
  },
]

const surroundingAreas = [
  { name: 'Freising' },
  { name: 'Dachau' },
  { name: 'Starnberg' },
  { name: 'Erding' },
  { name: 'Fürstenfeldbruck' },
  { name: 'Germering' },
  { name: 'Garching' },
  { name: 'Unterschleißheim' },
  { name: 'Rosenheim' },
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
