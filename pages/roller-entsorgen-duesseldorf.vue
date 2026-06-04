<template>
  <CityLandingPage
    badge="Standort Düsseldorf & Umgebung"
    heading="Roller Entsorgen in Düsseldorf"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Düsseldorf und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Düsseldorf"
    :service-description="serviceDescription"
    city-name="Düsseldorf"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Düsseldorf',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-duesseldorf' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Düsseldorf | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Düsseldorf kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad abholen lassen. Kostenlose Entsorgung in Düsseldorf und Umgebung. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Düsseldorf | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Düsseldorf und dem Rheinland.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-duesseldorf',
})

const serviceDescription = [
  'Sie suchen eine Möglichkeit, Ihren alten Roller in Düsseldorf zu entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Düsseldorf und der Region.',
  'Unser Service deckt ganz Düsseldorf ab – von der Altstadt über Bilk und Flingern bis nach Gerresheim, Kaiserswerth und Benrath. Wir kommen direkt zu Ihnen und holen Ihren Roller kostenlos ab.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Düsseldorf liegt zentral im Rheinland – wir holen auch in den umliegenden Städten wie Neuss, Ratingen, Mettmann, Hilden und Erkrath kostenlos ab.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Düsseldorf?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Düsseldorf und holen Ihren Roller kostenlos ab.',
  },
  {
    question: 'In welchen Düsseldorfer Stadtteilen holen Sie ab?',
    answer: 'Wir holen in allen Düsseldorfer Stadtteilen ab: Altstadt, Carlstadt, Bilk, Flingern, Gerresheim, Kaiserswerth, Benrath, Eller, Oberkassel, Pempelfort, Derendorf und allen weiteren.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Düsseldorf?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Umland von Düsseldorf ab?',
    answer: 'Ja, wir holen auch in Neuss, Ratingen, Mettmann, Hilden, Erkrath, Krefeld, Duisburg und der gesamten Region ab.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere?',
    answer: 'Nein, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls vorhanden, halten Sie diese bitte bereit.',
  },
]

const surroundingAreas = [
  { name: 'Neuss' },
  { name: 'Ratingen' },
  { name: 'Mettmann' },
  { name: 'Hilden' },
  { name: 'Erkrath' },
  { name: 'Krefeld' },
  { name: 'Duisburg' },
  { name: 'Mönchengladbach' },
  { name: 'Wuppertal' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/roller-entsorgen-koeln', label: 'Roller entsorgen Köln' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
