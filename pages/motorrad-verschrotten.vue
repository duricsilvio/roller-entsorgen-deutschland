<template>
  <CityLandingPage
    badge="Motorrad Verschrottung"
    heading="Motorrad Verschrotten – Kostenlos"
    subheading="Motorrad verschrotten lassen – komplett kostenlos. Wir holen Ihr altes, defektes oder nicht fahrbereites Motorrad ab und kümmern uns um die fachgerechte Verschrottung."
    service-title="Motorrad verschrotten lassen – kostenlos und unkompliziert"
    :service-description="serviceDescription"
    :vehicles="vehicles"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Motorrad Verschrotten',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/motorrad-verschrotten' }],
})

useSeoMeta({
  title: 'Motorrad Verschrotten Kostenlos | Gratis Abholung & Verschrottung',
  description: 'Motorrad verschrotten lassen – kostenlos! Gratis Abholung und fachgerechte Motorrad-Verschrottung deutschlandweit. Alle Marken & Modelle. Auch ohne Papiere. Jetzt Termin vereinbaren!',
  ogTitle: 'Motorrad Verschrotten Kostenlos | Gratis Abholung',
  ogDescription: 'Motorrad kostenlos verschrotten lassen. Deutschlandweite Abholung aller Marken.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/motorrad-verschrotten',
})

const vehicles = [
  { icon: 'mdi:motorbike-electric', title: 'Motorräder' },
  { icon: 'mdi:motorbike', title: 'Roller & Scooter' },
  { icon: 'mdi:moped', title: 'Mofas & Mopeds' },
  { icon: 'mdi:atv', title: 'Quads & ATVs' },
]

const serviceDescription = [
  'Sie wollen Ihr Motorrad verschrotten lassen und suchen eine günstige Lösung? Bei uns kostet die Motorrad-Verschrottung keinen Cent! Wir holen Ihr Motorrad kostenlos bei Ihnen ab und kümmern uns um die fachgerechte Verschrottung – deutschlandweit.',
  'Motorrad verschrotten statt verkaufen: Wenn Ihr Motorrad aufgrund von Motorschäden, Unfallschäden, starker Korrosion oder hohem Alter nicht mehr verkaufbar ist, ist die Verschrottung oft die einzige sinnvolle Option. Bei einem herkömmlichen Schrottplatz oder Verwerter zahlen Sie häufig 100-300€ für die Annahme. Bei uns ist dieser Service komplett kostenlos.',
  'Wir verschrotten alle Motorrad-Marken und -Typen: Honda, Yamaha, Kawasaki, Suzuki, BMW, KTM, Ducati, Harley-Davidson, Triumph, Aprilia und viele mehr. Ob Sportler, Naked Bike, Chopper, Enduro, Touring-Maschine oder Leichtkraftrad – alle werden angenommen.',
  'So funktioniert die Motorrad-Verschrottung: Nach Ihrer Anfrage vereinbaren wir einen Abholtermin. Wir kommen zu Ihnen, laden das Motorrad auf und transportieren es zu unserem Verwertungsbetrieb. Dort wird das Motorrad fachgerecht zerlegt: Schadstoffe werden sicher entsorgt, Metalle und andere Wertstoffe dem Recyclingkreislauf zugeführt.',
  'Häufige Gründe für eine Motorrad-Verschrottung: Motorschaden, bei dem die Reparatur teurer als der Fahrzeugwert wäre. Schwerer Unfallschaden mit Rahmenbruch. Durchgerostete Bauteile, die eine sichere Fahrt unmöglich machen. Fehlende Ersatzteile bei älteren Modellen. In all diesen Fällen sind wir der richtige Partner für Ihre kostenlose Motorrad-Verschrottung.',
]

const faqs = [
  {
    question: 'Was kostet es, ein Motorrad verschrotten zu lassen?',
    answer: 'Bei uns kostet die Motorrad-Verschrottung nichts. Die Abholung und fachgerechte Verschrottung sind komplett kostenlos – deutschlandweit.',
  },
  {
    question: 'Wo kann ich mein Motorrad verschrotten lassen?',
    answer: 'Am einfachsten über unseren kostenlosen Abholservice. Sie müssen Ihr Motorrad nicht selbst zum Schrottplatz bringen. Wir kommen zu Ihnen und holen das Motorrad direkt bei Ihnen ab.',
  },
  {
    question: 'Muss das Motorrad abgemeldet sein?',
    answer: 'Nein, wir holen auch angemeldete Motorräder ab. Wir empfehlen aber, das Motorrad vor der Verschrottung abzumelden, um laufende Versicherungskosten zu sparen.',
  },
  {
    question: 'Brauche ich den Fahrzeugbrief für die Verschrottung?',
    answer: 'Nein, wir verschrotten auch Motorräder ohne Fahrzeugpapiere. Falls die Papiere vorhanden sind, halten Sie diese bitte bereit.',
  },
  {
    question: 'Was passiert bei der Motorrad-Verschrottung?',
    answer: 'Das Motorrad wird fachgerecht zerlegt. Betriebsflüssigkeiten (Öl, Kühlmittel, Bremsflüssigkeit) werden sicher aufgefangen und entsorgt. Metalle wie Stahl, Aluminium und Kupfer werden recycelt. Kunststoffteile werden sortiert und soweit möglich wiederverwertet.',
  },
  {
    question: 'Werden auch große und schwere Motorräder abgeholt?',
    answer: 'Ja, wir holen Motorräder aller Gewichtsklassen ab – vom 125ccm Leichtkraftrad bis zur schweren Touring-Maschine. Unser Transportequipment ist für alle Größen ausgelegt.',
  },
]

const relatedLinks = [
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-verschrotten-kosten', label: 'Verschrottung Kosten' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-entsorgen-berlin', label: 'Roller entsorgen Berlin' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
