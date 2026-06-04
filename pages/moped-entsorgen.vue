<template>
  <CityLandingPage
    badge="Moped Entsorgung"
    heading="Moped Entsorgen – Kostenlos"
    subheading="Ihr altes Moped, Schrott-Moped oder defektes Kleinkraftrad kostenlos abholen und fachgerecht entsorgen lassen. Deutschlandweit und 100% kostenlos."
    service-title="Moped kostenlos entsorgen und verschrotten lassen"
    :service-description="serviceDescription"
    :vehicles="vehicles"
    :faqs="faqs"
    :related-links="relatedLinks"
  />
</template>

<script setup lang="ts">
useHead({
  title: 'Moped Entsorgen',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/moped-entsorgen' }],
})

useSeoMeta({
  title: 'Moped Entsorgen Kostenlos | Schrott Moped Abholen & Entsorgen',
  description: 'Moped entsorgen kostenlos! Altes Moped, Schrott-Moped oder Kleinkraftrad gratis abholen lassen. Deutschlandweite Abholung, alle Marken, auch ohne Papiere. Jetzt Termin vereinbaren!',
  ogTitle: 'Moped Entsorgen Kostenlos | Gratis Abholung Deutschlandweit',
  ogDescription: 'Altes Moped kostenlos entsorgen. Wir holen Ihr Schrott-Moped gratis ab – deutschlandweit.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/moped-entsorgen',
})

const vehicles = [
  { icon: 'mdi:moped', title: 'Mopeds (45 km/h)' },
  { icon: 'mdi:moped', title: 'Mofas (25 km/h)' },
  { icon: 'mdi:motorbike', title: 'Roller & Scooter' },
  { icon: 'mdi:motorbike-electric', title: 'Motorräder' },
]

const serviceDescription = [
  'Sie möchten Ihr altes Moped entsorgen? Ob Schrott-Moped, defektes Kleinkraftrad oder ein Moped, das seit Jahren ungenutzt herumsteht – wir holen es kostenlos bei Ihnen ab und kümmern uns um die fachgerechte Entsorgung. Deutschlandweit und ohne versteckte Kosten.',
  'Ein Moped ist ein Kleinkraftrad mit einer Höchstgeschwindigkeit von bis zu 45 km/h und einem Hubraum bis 50ccm. Im Gegensatz zum Mofa (max. 25 km/h) benötigt man für ein Moped mindestens einen AM-Führerschein. Egal ob Ihr Moped noch angemeldet ist oder nicht – wir entsorgen es kostenlos.',
  'Wir nehmen alle Moped-Marken an: Simson (S51, S50, Schwalbe, Star), Peugeot, Piaggio, Honda, Yamaha, Sachs, Kreidler, Hercules, MBK und alle anderen. Auch historische DDR-Mopeds wie die beliebte Simson Schwalbe, die nicht mehr restauriert werden können, holen wir ab.',
  'Der Zustand spielt keine Rolle: Motorschaden, Unfallschaden, durchgerostet, ohne Papiere, unvollständig oder seit Jahren nicht mehr TÜV-geprüft – wir nehmen alle Mopeds an. Sie müssen nur eine Anfrage stellen, und wir kümmern uns um den Rest.',
  'Die umweltgerechte Moped-Entsorgung ist uns wichtig. Betriebsflüssigkeiten, Batterien und Schadstoffe werden fachgerecht entsorgt. Metalle und verwertbare Materialien werden recycelt. So leisten wir gemeinsam einen Beitrag zum Umweltschutz.',
]

const faqs = [
  {
    question: 'Was kostet es, ein Moped entsorgen zu lassen?',
    answer: 'Bei Roller Entsorgen Deutschland ist die Moped-Entsorgung komplett kostenlos. Wir holen das Moped bei Ihnen ab und entsorgen es fachgerecht – ohne jegliche Kosten.',
  },
  {
    question: 'Kann ich ein Schrott-Moped kostenlos abholen lassen?',
    answer: 'Ja, wir holen Schrott-Mopeds in jedem Zustand kostenlos ab. Egal ob durchgerostet, mit Motorschaden, ohne Motor oder seit Jahren stillgelegt.',
  },
  {
    question: 'Werden auch Simson-Mopeds entsorgt?',
    answer: 'Ja, wir entsorgen auch Simson-Mopeds (S51, S50, Schwalbe, Star etc.). Beachten Sie aber: Gut erhaltene Simson-Modelle können oft noch zu guten Preisen verkauft werden. Wir entsorgen vor allem Fahrzeuge, die nicht mehr restaurierbar sind.',
  },
  {
    question: 'Was ist der Unterschied zwischen Moped und Mofa?',
    answer: 'Ein Moped fährt bis 45 km/h und braucht mindestens den AM-Führerschein (ab 16 Jahre). Ein Mofa fährt max. 25 km/h und kann mit einer Prüfbescheinigung (ab 15 Jahre) gefahren werden. Wir entsorgen beides kostenlos.',
  },
  {
    question: 'Brauche ich Papiere für die Moped-Entsorgung?',
    answer: 'Nein, wir entsorgen auch Mopeds ohne Fahrzeugpapiere. Falls die Papiere vorhanden sind, halten Sie diese bitte bereit.',
  },
  {
    question: 'Muss das Moped abgemeldet sein?',
    answer: 'Nein, wir holen auch angemeldete Mopeds ab. Wir empfehlen aber, das Moped vor der Entsorgung abzumelden, um laufende Versicherungskosten zu sparen.',
  },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/mofa-entsorgen', label: 'Mofa entsorgen' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
