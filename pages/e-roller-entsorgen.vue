<template>
  <CityLandingPage
    badge="E-Roller & Elektro-Zweirad"
    heading="E-Roller Entsorgen – Kostenlos"
    subheading="Ihren Elektro-Roller, E-Scooter oder elektrisches Zweirad kostenlos abholen und fachgerecht entsorgen lassen. Deutschlandweit und 100% kostenlos."
    service-title="E-Roller und Elektro-Zweiräder kostenlos entsorgen"
    :service-description="serviceDescription"
    :vehicles="vehicles"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'E-Roller Entsorgen',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/e-roller-entsorgen' }],
})

useSeoMeta({
  title: 'E-Roller Entsorgen Kostenlos | Elektro-Roller Entsorgung & Abholung',
  description: 'E-Roller entsorgen kostenlos! Elektro-Roller, E-Scooter und elektrische Zweiräder gratis abholen lassen. Fachgerechte Batterie-Entsorgung inklusive. Deutschlandweit. Jetzt Termin vereinbaren!',
  ogTitle: 'E-Roller Entsorgen Kostenlos | Gratis Abholung & Entsorgung',
  ogDescription: 'E-Roller und Elektro-Scooter kostenlos entsorgen. Fachgerechte Batterie-Entsorgung inklusive.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/e-roller-entsorgen',
})

const vehicles = [
  { icon: 'mdi:motorbike-electric', title: 'E-Roller' },
  { icon: 'mdi:scooter-electric', title: 'E-Scooter' },
  { icon: 'mdi:motorbike', title: 'Roller & Scooter' },
  { icon: 'mdi:moped', title: 'E-Mofas & E-Mopeds' },
]

const serviceDescription = [
  'E-Roller und Elektro-Scooter werden immer beliebter – aber was tun, wenn das Fahrzeug defekt ist oder die Batterie nicht mehr lädt? Die Entsorgung eines E-Rollers ist komplexer als bei einem herkömmlichen Roller, da die Lithium-Ionen-Batterie fachgerecht entsorgt werden muss. Wir kümmern uns um alles – kostenlos.',
  'Die größte Herausforderung bei der E-Roller-Entsorgung ist die Batterie. Lithium-Ionen-Akkus sind Sondermüll und dürfen nicht einfach im Hausmüll oder auf dem Schrottplatz entsorgt werden. Unsere zertifizierten Partner sorgen für die fachgerechte Entsorgung oder das Recycling der Batterie.',
  'Wir entsorgen alle Arten von Elektro-Zweirädern: E-Roller (z.B. NIU, Niu, Vespa Elettrica, BMW CE), E-Scooter und Elektro-Tretroller, E-Mofas und E-Mopeds, sowie elektrische Leichtkrafträder. Auch E-Bikes mit defektem Akku nehmen wir auf Anfrage an.',
  'Typische Gründe für eine E-Roller-Entsorgung: Die Batterie hält nicht mehr und ein Ersatz-Akku ist teurer als das Fahrzeug. Der Controller oder Motor ist defekt. Das Fahrzeug wurde bei einem Unfall beschädigt. Der E-Roller ist veraltet und Ersatzteile sind nicht mehr verfügbar.',
  'Unser Service ist auch für E-Roller komplett kostenlos. Wir holen das Fahrzeug bei Ihnen ab, entsorgen die Batterie fachgerecht und recyceln die restlichen Materialien. Seit 1993 stehen wir für zuverlässige und umweltbewusste Entsorgung – jetzt auch für Elektro-Zweiräder.',
]

const faqs = [
  {
    question: 'Kann ich meinen E-Roller kostenlos entsorgen lassen?',
    answer: 'Ja, bei Roller Entsorgen Deutschland ist auch die Entsorgung von E-Rollern komplett kostenlos. Wir holen das Fahrzeug ab und kümmern uns um die fachgerechte Entsorgung inklusive Batterie.',
  },
  {
    question: 'Wie wird die Batterie eines E-Rollers entsorgt?',
    answer: 'Die Lithium-Ionen-Batterie wird von unseren zertifizierten Partnern fachgerecht recycelt oder entsorgt. Lithium-Ionen-Akkus sind Sondermüll und dürfen nicht im Hausmüll oder auf normalen Schrottplätzen entsorgt werden.',
  },
  {
    question: 'Welche E-Roller-Marken werden entsorgt?',
    answer: 'Wir entsorgen E-Roller aller Marken: NIU, Vespa, BMW, Piaggio, Kumpan, Unu, Silence, Super Soco, Govecs und alle anderen Hersteller.',
  },
  {
    question: 'Werden auch E-Scooter (Tretroller) entsorgt?',
    answer: 'Ja, wir entsorgen auch elektrische Tretroller (E-Scooter). Auch hier ist die fachgerechte Batterie-Entsorgung inklusive.',
  },
  {
    question: 'Was mache ich mit einem E-Roller mit defektem Akku?',
    answer: 'Wenn ein Ersatz-Akku wirtschaftlich nicht sinnvoll ist, entsorgen wir den E-Roller kostenlos für Sie. Wir holen das Fahrzeug ab und kümmern uns um die sichere Batterie-Entsorgung.',
  },
  {
    question: 'Ist die Entsorgung eines E-Rollers komplizierter als bei einem Benzin-Roller?',
    answer: 'Für Sie nicht – wir machen es genauso einfach. Der Unterschied liegt in der Batterie, die speziell behandelt werden muss. Darum kümmern wir uns. Sie stellen nur die Anfrage und wir erledigen den Rest.',
  },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/roller-entsorgen-kostenlos', label: 'Roller entsorgen kostenlos' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
