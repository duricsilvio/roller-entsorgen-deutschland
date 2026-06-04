<template>
  <CityLandingPage
    badge="Schrottroller & Motorroller"
    heading="Schrottroller Entsorgen – Kostenlos"
    subheading="Ihren Schrottroller, alten Motorroller oder defektes Moped kostenlos abholen und fachgerecht entsorgen lassen. Deutschlandweit und 100% kostenlos."
    service-title="Schrottroller und Motorroller kostenlos entsorgen"
    :service-description="serviceDescription"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Schrottroller Entsorgen',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/schrottroller-entsorgen' }],
})

useSeoMeta({
  title: 'Schrottroller Entsorgen Kostenlos | Gratis Abholung & Verschrottung',
  description: 'Schrottroller kostenlos entsorgen lassen! Wir holen Ihren alten, kaputten Roller gratis ab – deutschlandweit. Alle Marken, ohne Papiere, 0€ Kosten. Jetzt Termin vereinbaren!',
  ogTitle: 'Schrottroller Entsorgen | Kostenlose Abholung & Verschrottung',
  ogDescription: 'Schrottroller und Motorroller kostenlos entsorgen. Wir holen Ihren alten Roller ab – deutschlandweit.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/schrottroller-entsorgen',
})

const serviceDescription = [
  'Sie haben einen Schrottroller in der Garage stehen, der nur noch Platz wegnimmt? Oder einen alten Motorroller, der nicht mehr fahrbereit ist? Wir holen Ihren Schrottroller kostenlos ab und kümmern uns um die fachgerechte Entsorgung und Rollerverschrottung – deutschlandweit und ohne versteckte Kosten.',
  'Egal ob Ihr Roller komplett schrottreif ist, einen Unfallschaden oder Motorschaden hat – wir nehmen alle Schrottroller an. Auch Roller ohne Papiere, mit starkem Rost, unvollständig zerlegte Fahrzeuge oder Roller, die seit Jahren stillgelegt sind, holen wir kostenlos bei Ihnen ab. Vespa, Piaggio, Honda, Yamaha, Peugeot, Kymco, SYM, Aprilia, Gilera oder andere Marken – alle sind willkommen.',
  'Unser Service ist die bequeme Alternative zum Roller Schrottplatz: Sie müssen Ihren Schrottroller nicht selbst transportieren. Wir kommen direkt zu Ihnen nach Hause und laden den Roller auf. Die Entsorgung erfolgt umweltgerecht und zertifiziert. Anders als bei einem herkömmlichen Schrottplatz zahlen Sie bei uns keinen Cent – weder für die Abholung noch für die Verschrottung.',
  'Typische Anzeichen für einen Schrottroller: Der Motor springt nicht mehr an, starke Korrosion am Rahmen, fehlende oder defekte Teile, durchgerosteter Auspuff, gerissene Verkleidung oder ein Unfallschaden, der eine Reparatur unwirtschaftlich macht. In all diesen Fällen sind wir der richtige Ansprechpartner.',
  'Seit 1993 sind wir auf die Entsorgung von Motorrollern, Mofas und Motorrädern spezialisiert. Über 1000 Fahrzeuge haben wir bereits fachgerecht entsorgt. Profitieren Sie von unserer langjährigen Erfahrung und entsorgen Sie Ihren Schrottroller schnell, einfach und kostenlos.',
]

const faqs = [
  {
    question: 'Was ist ein Schrottroller?',
    answer: 'Als Schrottroller bezeichnet man einen Roller, der aufgrund seines Alters, Zustands oder schwerer Defekte nicht mehr fahrbereit oder reparaturwürdig ist. Typische Merkmale sind starke Korrosion, Motorschäden, Unfallschäden oder fehlende Teile.',
  },
  {
    question: 'Kann ich meinen Schrottroller kostenlos entsorgen lassen?',
    answer: 'Ja, bei Roller Entsorgen Deutschland ist die Entsorgung Ihres Schrottrollers komplett kostenlos. Wir holen das Fahrzeug bei Ihnen ab und entsorgen es fachgerecht – ohne jegliche Kosten für Sie.',
  },
  {
    question: 'Welche Motorroller nehmen Sie zur Entsorgung an?',
    answer: 'Wir nehmen alle Motorroller zur Entsorgung an – unabhängig von Marke, Modell, Alter oder Zustand. Ob Vespa, Piaggio, Honda, Yamaha, Peugeot, Kymco oder andere – alle sind willkommen.',
  },
  {
    question: 'Wie entsorge ich meinen alten Roller richtig?',
    answer: 'Am einfachsten und umweltfreundlichsten entsorgen Sie Ihren alten Roller über unseren kostenlosen Abholservice. Stellen Sie eine Anfrage, wir vereinbaren einen Termin und holen den Roller bei Ihnen ab. Wir kümmern uns um die fachgerechte Zerlegung und das Recycling.',
  },
  {
    question: 'Was passiert mit meinem Schrottroller nach der Abholung?',
    answer: 'Ihr Schrottroller wird fachgerecht zerlegt. Wertvolle Materialien wie Metalle werden recycelt und dem Rohstoffkreislauf zugeführt. Schadstoffe wie Altöl, Bremsflüssigkeit und Batterien werden sicher entsorgt.',
  },
  {
    question: 'Muss der Schrottroller abgemeldet sein?',
    answer: 'Nein, wir holen auch angemeldete Fahrzeuge ab. Allerdings empfehlen wir, den Roller vor der Entsorgung abzumelden, um laufende Versicherungskosten zu sparen. Falls der Roller nicht mehr angemeldet ist, ist das ebenfalls kein Problem.',
  },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/mofa-entsorgen', label: 'Mofa entsorgen' },
  { to: '/moped-entsorgen', label: 'Moped entsorgen' },
  { to: '/roller-entsorgen-berlin', label: 'Roller entsorgen Berlin' },
  { to: '/roller-entsorgen-koeln', label: 'Roller entsorgen Köln' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
