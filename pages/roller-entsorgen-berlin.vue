<template>
  <CityLandingPage
    badge="Standort Berlin & Umgebung"
    heading="Roller Entsorgen in Berlin"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Berlin und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Berlin"
    :service-description="serviceDescription"
    city-name="Berlin"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Berlin',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-berlin' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Berlin | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Berlin kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad in Berlin abholen lassen. Alle Bezirke. Moped entsorgen Berlin – 0€ Kosten. Jetzt Termin vereinbaren!',
  ogTitle: 'Roller Entsorgen Berlin | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Berlin. Schrottroller, Unfallroller oder Mofa abholen lassen.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-berlin',
})

const serviceDescription = [
  'Sie möchten Ihren alten Roller in Berlin entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung Ihres Rollers direkt in Berlin – in allen Bezirken und auch im Umland.',
  'Berlin ist Deutschlands größte Stadt und hat eine hohe Dichte an Rollern und Zweirädern. Viele davon stehen irgendwann ungenutzt in Kellern, Garagen oder Hinterhöfen. Wir helfen Ihnen, sich von Ihrem alten Roller zu befreien – schnell, unkompliziert und kostenlos.',
  'Unser deutschlandweites Netzwerk ermöglicht es uns, auch in Berlin schnelle Abholtermine anzubieten. Egal ob in Mitte, Kreuzberg, Neukölln, Charlottenburg, Prenzlauer Berg oder einem anderen Bezirk – wir kommen zu Ihnen.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Berlin?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Berlin und holen Ihren Roller kostenlos bei Ihnen ab.',
  },
  {
    question: 'In welchen Berliner Bezirken holen Sie ab?',
    answer: 'Wir holen in allen 12 Berliner Bezirken ab: Mitte, Friedrichshain-Kreuzberg, Pankow, Charlottenburg-Wilmersdorf, Spandau, Steglitz-Zehlendorf, Tempelhof-Schöneberg, Neukölln, Treptow-Köpenick, Marzahn-Hellersdorf, Lichtenberg und Reinickendorf.',
  },
  {
    question: 'Was kostet die Roller Entsorgung in Berlin?',
    answer: 'Die Abholung und Entsorgung Ihres Rollers in Berlin ist komplett kostenlos. Es entstehen keine Kosten – weder für die Anfahrt noch für die Entsorgung.',
  },
  {
    question: 'Kann ich mein Moped in Berlin kostenlos entsorgen lassen?',
    answer: 'Ja, wir entsorgen auch Mopeds, Mofas und Motorräder in Berlin kostenlos. Alle Zweiräder werden abgeholt, unabhängig von Marke oder Zustand.',
  },
  {
    question: 'Holen Sie auch im Berliner Umland ab?',
    answer: 'Ja, wir holen auch in Potsdam, Brandenburg an der Havel, Oranienburg, Bernau, Erkner, Königs Wusterhausen und der gesamten Region kostenlos ab.',
  },
]

const surroundingAreas = [
  { name: 'Potsdam' },
  { name: 'Brandenburg a.d.H.' },
  { name: 'Oranienburg' },
  { name: 'Bernau' },
  { name: 'Erkner' },
  { name: 'Königs Wusterhausen' },
  { name: 'Falkensee' },
  { name: 'Hennigsdorf' },
  { name: 'Teltow' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/moped-entsorgen', label: 'Moped entsorgen' },
  { to: '/roller-entsorgen-hamburg', label: 'Roller entsorgen Hamburg' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
