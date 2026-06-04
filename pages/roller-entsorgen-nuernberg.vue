<template>
  <CityLandingPage
    badge="Standort Nürnberg & Umgebung"
    heading="Roller Entsorgen in Nürnberg"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Nürnberg und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Nürnberg"
    :service-description="serviceDescription"
    city-name="Nürnberg"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Nürnberg',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-nuernberg' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Nürnberg | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Nürnberg kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad abholen lassen. Kostenlose Entsorgung in Nürnberg und der Metropolregion. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Nürnberg | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Nürnberg und Mittelfranken.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-nuernberg',
})

const serviceDescription = [
  'Sie suchen eine Möglichkeit, Ihren alten Roller in Nürnberg zu entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Nürnberg und der Metropolregion.',
  'Ob in der Altstadt, Gostenhof, Maxfeld, Langwasser, Ziegelstein oder einem anderen Nürnberger Stadtteil – wir kommen zu Ihnen und holen Ihren Roller kostenlos ab.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Die Metropolregion Nürnberg umfasst viele Städte. Wir holen auch in Fürth, Erlangen, Schwabach, Herzogenaurach, Bamberg und der gesamten Region kostenlos ab.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Nürnberg?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Nürnberg und holen Ihren Roller kostenlos ab.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Nürnberg?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch in Fürth und Erlangen ab?',
    answer: 'Ja, wir holen auch in Fürth, Erlangen, Schwabach, Herzogenaurach, Bamberg und der gesamten Metropolregion ab.',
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
  { name: 'Fürth' },
  { name: 'Erlangen' },
  { name: 'Schwabach' },
  { name: 'Herzogenaurach' },
  { name: 'Bamberg' },
  { name: 'Ansbach' },
  { name: 'Zirndorf' },
  { name: 'Lauf a.d.Pegnitz' },
  { name: 'Roth' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/roller-entsorgen-muenchen', label: 'Roller entsorgen München' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
