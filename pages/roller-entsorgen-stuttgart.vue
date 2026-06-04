<template>
  <CityLandingPage
    badge="Standort Stuttgart & Region"
    heading="Roller Entsorgen in Stuttgart"
    subheading="Kostenlose Roller, Mofa und Motorrad Entsorgung in Stuttgart und Umgebung. Wir holen Ihr Fahrzeug direkt bei Ihnen ab – schnell, zuverlässig und 100% kostenlos."
    service-title="Kostenlose Roller Entsorgung in Stuttgart"
    :service-description="serviceDescription"
    city-name="Stuttgart"
    :faqs="faqs"
    :surrounding-areas="surroundingAreas"
    :related-links="relatedLinks"
  />

</template>

<script setup lang="ts">
useHead({
  title: 'Roller Entsorgen Stuttgart',
  link: [{ rel: 'canonical', href: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-stuttgart' }],
})

useSeoMeta({
  title: 'Roller Entsorgen Stuttgart | Kostenlose Abholung & Entsorgung',
  description: 'Roller entsorgen in Stuttgart kostenlos! Schrottroller, Motorroller, Mofa oder Motorrad abholen lassen. Kostenlose Entsorgung in Stuttgart, Esslingen, Ludwigsburg, Böblingen & Umgebung. Seit 1993.',
  ogTitle: 'Roller Entsorgen Stuttgart | Kostenlose Abholung',
  ogDescription: 'Kostenlose Roller Entsorgung in Stuttgart und Umgebung. Schrottroller, Unfallroller oder Mofa abholen lassen.',
  ogUrl: 'https://roller-entsorgen-deutschland.de/roller-entsorgen-stuttgart',
})

const serviceDescription = [
  'Sie möchten Ihren alten Roller in Stuttgart entsorgen? Wir bieten Ihnen eine komplett kostenlose Abholung und umweltgerechte Entsorgung direkt vor Ihrer Haustür in Stuttgart und der gesamten Region Stuttgart.',
  'Unser Hauptsitz befindet sich in der Tilsiter Str. 5/1 in Stuttgart-Bad Cannstatt. Von hier aus koordinieren wir seit 1993 die kostenlose Abholung von Schrottrollern, Unfallrollern, Mofas und Motorrädern – nicht nur in Stuttgart, sondern in ganz Baden-Württemberg und deutschlandweit.',
  'Egal ob Ihr Roller schrottreif ist, einen Unfallschaden hat, einen Motorschaden aufweist oder einfach nicht mehr fahrbereit ist – wir holen ihn kostenlos bei Ihnen in Stuttgart ab. Auch Fahrzeuge ohne Papiere sind kein Problem.',
  'Alle abgeholten Fahrzeuge werden fachgerecht zerlegt und die Materialien dem Recyclingkreislauf zugeführt. Schadstoffe werden sicher entsorgt. So leisten wir gemeinsam einen wichtigen Beitrag zum Umweltschutz in Stuttgart und der Region.',
]

const faqs = [
  {
    question: 'Ist die Roller Entsorgung in Stuttgart wirklich kostenlos?',
    answer: 'Ja, die Abholung und Entsorgung Ihres Rollers in Stuttgart ist für Sie komplett kostenlos. Es entstehen keine versteckten Kosten oder Gebühren – weder für die Anfahrt noch für die Entsorgung.',
  },
  {
    question: 'In welchen Stuttgarter Stadtteilen holen Sie ab?',
    answer: 'Wir holen in allen Stuttgarter Stadtteilen ab: Bad Cannstatt, Stuttgart-Mitte, Stuttgart-Ost, Stuttgart-West, Stuttgart-Süd, Stuttgart-Nord, Vaihingen, Möhringen, Zuffenhausen, Feuerbach, Degerloch, Stammheim, Weilimdorf, Mühlhausen, Untertürkheim und allen weiteren Bezirken.',
  },
  {
    question: 'Wie schnell erfolgt die Abholung in Stuttgart?',
    answer: 'Da unser Hauptsitz in Stuttgart ist, können wir oft schon innerhalb von 1-2 Tagen nach Ihrer Anfrage den Roller abholen. Wir vereinbaren einen Termin, der in Ihren Zeitplan passt.',
  },
  {
    question: 'Holen Sie auch in der Umgebung von Stuttgart ab?',
    answer: 'Ja, wir holen auch in Esslingen, Ludwigsburg, Böblingen, Sindelfingen, Waiblingen, Leonberg, Filderstadt, Fellbach, Kornwestheim und der gesamten Region Stuttgart kostenlos ab.',
  },
  {
    question: 'Brauche ich Fahrzeugpapiere für die Entsorgung in Stuttgart?',
    answer: 'Nein, wir holen auch Roller ohne Fahrzeugpapiere ab. Falls Sie die Papiere noch haben, halten Sie diese bitte bereit – das vereinfacht den Prozess.',
  },
  {
    question: 'Welche Fahrzeuge werden in Stuttgart abgeholt?',
    answer: 'Wir holen Roller, Scooter, Mofas, Mopeds, Motorräder und Quads in jedem Zustand ab – schrottreif, verunfallt, mit Motorschaden oder nicht fahrbereit. Alle Marken und Modelle sind willkommen.',
  },
]

const surroundingAreas = [
  { name: 'Esslingen' },
  { name: 'Ludwigsburg' },
  { name: 'Böblingen' },
  { name: 'Sindelfingen' },
  { name: 'Waiblingen' },
  { name: 'Leonberg' },
  { name: 'Filderstadt' },
  { name: 'Fellbach' },
  { name: 'Kornwestheim' },
  { name: 'Göppingen' },
  { name: 'Reutlingen' },
  { name: 'Tübingen' },
]

const relatedLinks = [
  { to: '/service', label: 'Alle Leistungen' },
  { to: '/roller-verschrotten-kosten', label: 'Kosten & Preise' },
  { to: '/schrottroller-entsorgen', label: 'Schrottroller entsorgen' },
  { to: '/motorrad-entsorgen', label: 'Motorrad entsorgen' },
  { to: '/roller-entsorgen-muenchen', label: 'Roller entsorgen München' },
  { to: '/roller-entsorgen-frankfurt', label: 'Roller entsorgen Frankfurt' },
  { to: '/kontakt', label: 'Kontakt aufnehmen' },
]
</script>
