<template>
  <CityLandingPage
    badge="Standort Hamburg & Umgebung"
    heading="Roller Entsorgen in Hamburg"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Hamburg und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Hamburg"
    :service-description="serviceDescription"
    city-name="Hamburg"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Hamburg',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-hamburg' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Hamburg | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Hamburg kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad in Hamburg abholen lassen. Kostenlose Entsorgung in Hamburg und Umgebung. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Hamburg | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Hamburg und der Metropolregion.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-hamburg',
})

const serviceDescription = [
  'Sie möchten Ihren alten Roller in Hamburg entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung direkt in Hamburg und der gesamten Metropolregion.',
  'Hamburg ist Deutschlands zweitgrößte Stadt und hat als Hafenstadt eine hohe Dichte an Zweirädern. Wenn Ihr Roller nicht mehr fahrbereit ist, holen wir ihn kostenlos bei Ihnen ab – egal ob in der Hamburger Innenstadt, Altona, Eimsbüttel, Wandsbek, Bergedorf oder Harburg.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Nutzen Sie unseren bequemen Abholservice statt den Roller selbst zum Schrottplatz zu transportieren. Wir kommen direkt zu Ihnen und kümmern uns um alles – kostenlos und umweltgerecht.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Hamburg?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Hamburg und holen Ihren Roller kostenlos bei Ihnen ab.',
  },
  {
    question: 'In welchen Hamburger Bezirken holen Sie ab?',
    answer: 'Wir holen in allen Hamburger Bezirken ab: Hamburg-Mitte, Altona, Eimsbüttel, Hamburg-Nord, Wandsbek, Bergedorf und Harburg – inklusive aller Stadtteile.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Hamburg?',
    answer: 'Die Abholung und Entsorgung ist komplett kostenlos. Keine Anfahrtskosten, keine Entsorgungsgebühr.',
  },
  {
    question: 'Holen Sie auch im Hamburger Umland ab?',
    answer: 'Ja, wir holen auch in Norderstedt, Pinneberg, Ahrensburg, Lüneburg, Buxtehude, Elmshorn und der gesamten Metropolregion kostenlos ab.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere?',
    answer: 'Nein, wir entsorgen auch Roller ohne Fahrzeugpapiere. Falls vorhanden, halten Sie diese bitte bereit.',
  },
]

const surroundingAreas = [
  { name: 'Norderstedt' },
  { name: 'Pinneberg' },
  { name: 'Ahrensburg' },
  { name: 'Lüneburg' },
  { name: 'Buxtehude' },
  { name: 'Elmshorn' },
  { name: 'Wedel' },
  { name: 'Geesthacht' },
  { name: 'Neumünster' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-entsorgen-berlin', label: 'Roller entsorgen Berlin' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
