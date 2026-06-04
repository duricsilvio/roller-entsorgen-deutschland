<template>
  <CityLandingPage
    badge="Motorrad Entsorgung"
    heading="Motorrad Entsorgen – Kostenlos"
    subheading="Ihr altes Motorrad kostenlos abholen und fachgerecht entsorgen oder verschrotten lassen. Deutschlandweit und 100% kostenlos."
    service-title="Motorrad kostenlos entsorgen und verschrotten lassen"
    :service-description="serviceDescription"
    :vehicles="vehicles"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Motorrad Entsorgen',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/motorrad-entsorgen' }],
})

useSeoMeta({
  title: 'Motorrad Entsorgen Kostenlos | Motorrad Verschrotten & Abholung Gratis',
  description: 'Motorrad entsorgen kostenlos! Motorrad verschrotten lassen – gratis Abholung deutschlandweit. Honda, Yamaha, BMW, Kawasaki & alle Marken. Auch ohne Papiere. Jetzt Termin vereinbaren!',
  ogTitle: 'Motorrad Entsorgen Kostenlos | Gratis Verschrottung Deutschlandweit',
  ogDescription: 'Motorrad kostenlos entsorgen und verschrotten lassen. Deutschlandweite Abholung aller Marken.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/motorrad-entsorgen',
})

const vehicles = [
  { icon: 'mdi:motorbike-electric', title: 'Motorräder' },
  { icon: 'mdi:motorbike', title: 'Roller & Scooter' },
  { icon: 'mdi:moped', title: 'Mofas & Mopeds' },
  { icon: 'mdi:atv', title: 'Quads & ATVs' },
]

const serviceDescription = [
  'Sie möchten Ihr altes Motorrad entsorgen oder verschrotten lassen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Motorrad Entsorgung – deutschlandweit und ohne versteckte Kosten. Egal ob 125ccm Leichtkraftrad oder schwere Reisemaschine.',
  'Egal ob Ihr Motorrad einen Motorschaden hat, verunfallt ist, nicht mehr fahrbereit oder einfach zu alt – wir holen es kostenlos bei Ihnen ab. Unser Service umfasst alle Motorrad-Marken und -Modelle: Honda, Yamaha, Kawasaki, Suzuki, BMW, KTM, Ducati, Harley-Davidson, Triumph, Aprilia, Husqvarna und viele mehr.',
  'Wo kann man ein Motorrad verschrotten lassen? Am einfachsten bei uns! Statt Ihr Motorrad selbst zu einem Schrottplatz für Motorräder zu transportieren (was bei einem nicht fahrbereiten Motorrad schwierig und teuer sein kann), kommen wir direkt zu Ihnen. Wir laden das Motorrad auf und kümmern uns um die fachgerechte Verschrottung. Bei einem herkömmlichen Schrottplatz zahlen Sie oft 100-300€ – bei uns ist alles kostenlos.',
  'Wir entsorgen alle Motorradtypen: Sportler, Naked Bikes, Chopper, Cruiser, Touring-Motorräder, Enduros, Supermotos, Café Racer, Scrambler und Motocross-Maschinen. Auch Oldtimer-Motorräder, die nicht mehr restauriert werden können, holen wir gerne kostenlos ab.',
  'Alle Motorräder werden umweltgerecht zerlegt und recycelt. Schadstoffe wie Altöl, Kühlflüssigkeit und Batterien werden sicher entsorgt. Verwertbare Materialien wie Stahl, Aluminium und Kupfer werden dem Recyclingkreislauf zugeführt. Seit 1993 stehen wir für zuverlässige und umweltbewusste Motorrad Entsorgung in ganz Deutschland.',
  'Häufig gefragt: Muss das Motorrad abgemeldet sein? Nein! Brauche ich Fahrzeugpapiere? Nein! Kostet die Abholung etwas? Nein! Wir machen es Ihnen so einfach wie möglich, Ihr altes Motorrad loszuwerden.',
]

const faqs = [
  {
    question: 'Was kostet es, ein Motorrad entsorgen zu lassen?',
    answer: 'Bei Roller Entsorgen Deutschland ist die Motorrad Entsorgung komplett kostenlos. Wir holen Ihr Motorrad kostenlos ab und entsorgen es fachgerecht – ohne jegliche Kosten für Sie.',
  },
  {
    question: 'Kann ich mein Motorrad verschrotten lassen?',
    answer: 'Ja, wir verschrotten Motorräder aller Marken und in jedem Zustand. Ob Honda, Yamaha, BMW, Kawasaki oder andere – wir holen Ihr Motorrad kostenlos ab und kümmern uns um die Verschrottung.',
  },
  {
    question: 'Wie funktioniert die Motorrad Entsorgung?',
    answer: 'Stellen Sie eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin und holen Ihr Motorrad kostenlos bei Ihnen ab. Anschließend wird es fachgerecht zerlegt und recycelt.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere für die Motorrad Entsorgung?',
    answer: 'Nein, wir entsorgen auch Motorräder ohne Fahrzeugpapiere. Falls die Papiere vorhanden sind, halten Sie diese bitte bereit – das vereinfacht den Prozess.',
  },
  {
    question: 'Muss das Motorrad abgemeldet sein?',
    answer: 'Nein, wir holen auch angemeldete Motorräder ab. Wir empfehlen jedoch, das Motorrad vor der Entsorgung abzumelden, um laufende Versicherungskosten zu sparen.',
  },
  {
    question: 'Werden auch größere Motorräder abgeholt?',
    answer: 'Ja, wir holen Motorräder aller Größen ab – vom 125ccm Leichtkraftrad bis zur schweren Tourmaschine. Auch Chopper, Sportler, Enduros und Naked Bikes nehmen wir an.',
  },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/motorrad-verschrotten', label: 'Motorrad verschrotten' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/mofa-entsorgen', label: 'Mofa entsorgen' },
  { to: '/roller-entsorgen-berlin', label: 'Roller entsorgen Berlin' },
  { to: '/roller-entsorgen-koeln', label: 'Roller entsorgen Köln' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
