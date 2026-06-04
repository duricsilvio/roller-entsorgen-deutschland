<template>
  <CityLandingPage
    badge="Mofa & Kleinkraftrad Entsorgung"
    heading="Mofa Entsorgen – Kostenlos"
    subheading="Ihr altes Mofa, Schrott-Mofa oder defektes Kleinkraftrad kostenlos abholen und fachgerecht entsorgen lassen. Deutschlandweit und 100% kostenlos."
    service-title="Mofa kostenlos entsorgen lassen"
    :service-description="serviceDescription"
    :vehicles="vehicles"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Mofa Entsorgen',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/mofa-entsorgen' }],
})

useSeoMeta({
  title: 'Mofa Entsorgen Kostenlos | Schrott Mofa Abholen & Entsorgen',
  description: 'Mofa entsorgen kostenlos! Altes Mofa, Schrott-Mofa oder defektes Kleinkraftrad gratis abholen lassen. Alle Marken, auch ohne Papiere. Deutschlandweite Abholung. Jetzt Termin vereinbaren!',
  ogTitle: 'Mofa Entsorgen Kostenlos | Gratis Abholung Deutschlandweit',
  ogDescription: 'Altes Mofa kostenlos entsorgen. Wir holen Ihr Schrott-Mofa gratis ab – deutschlandweit.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/mofa-entsorgen',
})

const vehicles = [
  { icon: 'mdi:moped', title: 'Mofas (25 km/h)' },
  { icon: 'mdi:motorbike', title: 'Roller & Scooter' },
  { icon: 'mdi:motorbike-electric', title: 'Motorräder' },
  { icon: 'mdi:atv', title: 'Mopeds (45 km/h)' },
]

const serviceDescription = [
  'Sie haben ein altes Mofa im Keller oder in der Garage stehen, das nur noch Platz wegnimmt? Vielleicht ein Schrott-Mofa, das seit Jahren nicht mehr gefahren wurde? Wir holen Ihr Mofa kostenlos ab und kümmern uns um die fachgerechte Entsorgung – egal wo in Deutschland.',
  'Mofas sind Kleinkrafträder mit einer Höchstgeschwindigkeit von 25 km/h und einem Hubraum bis 50ccm. Ob Ihr Mofa einen Motorschaden hat, durchgerostet ist, einen Unfallschaden aufweist oder einfach nicht mehr anspringt – wir nehmen alle Mofas in jedem Zustand kostenlos an.',
  'Wir entsorgen alle Mofa-Marken: Piaggio Ciao, Peugeot, Hercules, Kreidler, Puch Maxi, Zündapp, Sachs, Simson, Honda, Yamaha, Vespa und viele mehr. Auch seltene oder alte Modelle, die nicht mehr restauriert werden können, holen wir gerne ab.',
  'Die fachgerechte Entsorgung eines Mofas ist wichtig: Schadstoffe wie Altöl, Benzinreste, Bremsflüssigkeit und Batterien müssen sicher entsorgt werden. Metalle wie Stahl und Aluminium werden recycelt. Wir stellen sicher, dass alles umweltgerecht geschieht.',
  'Warum kostenlos? Unser Geschäftsmodell basiert auf der Wiederverwertung der Materialien. Die Rohstoffe aus Ihrem alten Mofa haben einen Wert, der unsere Kosten für Abholung und Entsorgung deckt. So profitieren Sie von einem komplett kostenlosen Service.',
]

const faqs = [
  {
    question: 'Was kostet es, ein Mofa entsorgen zu lassen?',
    answer: 'Bei Roller Entsorgen Deutschland ist die Mofa-Entsorgung komplett kostenlos. Wir holen das Mofa bei Ihnen ab und entsorgen es fachgerecht – ohne jegliche Kosten für Sie.',
  },
  {
    question: 'Kann ich ein Schrott-Mofa kostenlos abholen lassen?',
    answer: 'Ja, wir holen Schrott-Mofas in jedem Zustand kostenlos ab. Egal ob durchgerostet, ohne Motor, zerlegte Teile oder seit Jahren stillgelegt – wir nehmen alles an.',
  },
  {
    question: 'Welche Mofa-Marken werden akzeptiert?',
    answer: 'Wir akzeptieren alle Mofa-Marken: Piaggio, Peugeot, Hercules, Kreidler, Puch, Zündapp, Sachs, Simson, Honda, Yamaha und alle anderen. Marke und Modell spielen keine Rolle.',
  },
  {
    question: 'Brauche ich Papiere für die Mofa-Entsorgung?',
    answer: 'Nein, wir entsorgen auch Mofas ohne Fahrzeugpapiere. Falls die Papiere vorhanden sind, halten Sie diese bitte bereit – das vereinfacht den Prozess.',
  },
  {
    question: 'Wie entsorge ich mein altes Mofa richtig?',
    answer: 'Am einfachsten über unseren kostenlosen Abholservice. Stellen Sie eine Anfrage, wir vereinbaren einen Termin und holen das Mofa bei Ihnen ab. Wir kümmern uns um die fachgerechte Zerlegung und das umweltgerechte Recycling.',
  },
  {
    question: 'Was ist der Unterschied zwischen Mofa und Moped?',
    answer: 'Ein Mofa (Motorfahrrad) hat eine Höchstgeschwindigkeit von 25 km/h und darf ab 15 Jahren mit Prüfbescheinigung gefahren werden. Ein Moped fährt bis 45 km/h und benötigt einen Führerschein. Wir entsorgen beide Fahrzeugtypen kostenlos.',
  },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/moped-entsorgen', label: 'Moped entsorgen' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
