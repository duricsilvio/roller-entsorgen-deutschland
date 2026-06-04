<template>
  <CityLandingPage
    badge="Standort Köln & Umgebung"
    heading="Roller Entsorgen in Köln"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Köln und Umgebung. Schnelle Abholung direkt bei Ihnen – 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Köln"
    :service-description="serviceDescription"
    city-name="Köln"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Köln',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-koeln' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Köln | Kostenlose Abholung & Verschrottung',
  description: 'Roller entsorgen in Köln kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad in Köln abholen und verschrotten lassen. Roller Schrottplatz Köln – kostenlose Entsorgung.',
  ogTitle: 'Roller Entsorgen Köln | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Köln. Schrottroller, Unfallroller oder Mofa abholen lassen.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-koeln',
})

const serviceDescription = [
  'Sie suchen eine Möglichkeit, Ihren alten Roller in Köln zu entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und fachgerechte Verschrottung Ihres Rollers direkt in Köln und Umgebung.',
  'Unser deutschlandweites Netzwerk ermöglicht es uns, auch in Köln und dem gesamten Rheinland schnelle und kostenlose Abholtermine anzubieten. Egal ob in der Kölner Innenstadt, Ehrenfeld, Nippes, Mülheim oder einem anderen Stadtteil – wir kommen zu Ihnen.',
  'Ihr Roller ist schrottreif, hat einen Unfallschaden oder Motorschaden? Kein Problem! Wir holen alle Roller, Mofas, Mopeds und Motorräder in jedem Zustand kostenlos ab. Auch Fahrzeuge ohne Papiere nehmen wir an.',
  'Als Alternative zum Roller Schrottplatz in Köln bieten wir Ihnen den komfortablen Service direkt vor Ihrer Haustür. Sie müssen Ihren Roller nicht selbst transportieren – wir kümmern uns um alles.',
]

const faqs = [
  {
    question: 'Wie funktioniert die kostenlose Roller Entsorgung in Köln?',
    answer: 'Stellen Sie einfach eine Anfrage über unser Formular oder rufen Sie uns an. Wir vereinbaren einen Abholtermin in Köln und holen Ihren Roller kostenlos bei Ihnen ab.',
  },
  {
    question: 'In welchen Kölner Stadtteilen holen Sie ab?',
    answer: 'Wir holen in allen Kölner Stadtteilen ab: Innenstadt, Ehrenfeld, Nippes, Mülheim, Kalk, Porz, Chorweiler, Lindenthal, Rodenkirchen und allen weiteren Bezirken.',
  },
  {
    question: 'Was kostet die Roller Verschrottung in Köln?',
    answer: 'Die Abholung und Verschrottung Ihres Rollers in Köln ist für Sie komplett kostenlos. Es entstehen keine Kosten – weder für die Anfahrt noch für die Entsorgung.',
  },
  {
    question: 'Gibt es einen Roller Schrottplatz in Köln?',
    answer: 'Statt Ihren Roller selbst zu einem Schrottplatz in Köln zu bringen, können Sie unseren kostenlosen Abholservice nutzen. Wir kommen direkt zu Ihnen und holen den Roller ab.',
  },
  {
    question: 'Holen Sie auch im Umland von Köln ab?',
    answer: 'Ja, wir holen auch in Bonn, Leverkusen, Bergisch Gladbach, Düsseldorf, Troisdorf, Brühl und der gesamten Region kostenlos ab.',
  },
]

const surroundingAreas = [
  { name: 'Bonn' },
  { name: 'Leverkusen' },
  { name: 'Bergisch Gladbach' },
  { name: 'Düsseldorf' },
  { name: 'Troisdorf' },
  { name: 'Brühl' },
  { name: 'Frechen' },
  { name: 'Hürth' },
  { name: 'Pulheim' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-entsorgen-duesseldorf', label: 'Roller entsorgen Düsseldorf' },
  { to: '/roller-entsorgen-dortmund', label: 'Roller entsorgen Dortmund' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
