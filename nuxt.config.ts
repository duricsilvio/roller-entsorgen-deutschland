// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-schema-org',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'de' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Roller Entsorgen Deutschland | Kostenlose Abholung & Entsorgung deutschlandweit',
      meta: [
        { name: 'description', content: 'Roller kostenlos entsorgen lassen – deutschlandweit. Schrottroller, Unfallroller, Mofa, Moped oder Motorrad gratis abholen und umweltgerecht verschrotten. Seit 1993 Ihr Partner für die Zweirad-Entsorgung in ganz Deutschland.' },
        { name: 'keywords', content: 'Roller entsorgen, Roller entsorgen Deutschland, Roller entsorgen kostenlos, Roller Entsorgung, Schrottroller entsorgen, Motorrad entsorgen, Motorrad verschrotten, Mofa entsorgen, Moped entsorgen, Motorroller entsorgen, Roller verschrotten, E-Roller entsorgen' },
        { property: 'og:title', content: 'Roller Entsorgen Deutschland | Kostenlose Abholung deutschlandweit' },
        { property: 'og:description', content: 'Roller, Mofa oder Motorrad gratis entsorgen lassen. Wir holen Ihren Schrottroller oder Unfallroller kostenlos in ganz Deutschland ab.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://roller-entsorgen-deutschland.de' },
        { property: 'og:locale', content: 'de_DE' },
        { property: 'og:image', content: 'https://roller-entsorgen-deutschland.de/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Roller Entsorgen Deutschland – Kostenlose Abholung deutschlandweit' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Roller Entsorgen Deutschland | Kostenlose Abholung' },
        { name: 'twitter:description', content: 'Kostenlose Roller und Motorrad Entsorgung deutschlandweit. Seit 1993.' },
        { name: 'twitter:image', content: 'https://roller-entsorgen-deutschland.de/og-image.png' },
        { name: 'robots', content: 'index, follow' },
        { name: 'author', content: 'Roller Entsorgen Deutschland' },
        { name: 'theme-color', content: '#16a34a' },
        { name: 'geo.region', content: 'DE' },
        { name: 'geo.placename', content: 'Deutschland' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://roller-entsorgen-deutschland.de',
    name: 'Roller Entsorgen Deutschland',
  },

  sitemap: {
    strictNuxtContentPaths: true,
  },

  robots: {
    sitemap: '/sitemap.xml',
  },

  schemaOrg: {
    identity: {
      type: 'LocalBusiness',
      name: 'Roller Entsorgen Deutschland',
      description: 'Kostenlose Roller und Motorrad Entsorgung deutschlandweit. Schrottroller, Unfallroller oder Mofa kostenlos abholen lassen. Seit 1993.',
      url: 'https://roller-entsorgen-deutschland.de',
      logo: 'https://roller-entsorgen-deutschland.de/logo.svg',
      telephone: '+49 1523 4575602',
      email: 'info@roller-entsorgen.de',
      address: {
        streetAddress: 'Tilsiter Str. 5/1',
        addressLocality: 'Stuttgart-Bad Cannstatt',
        postalCode: '70374',
        addressRegion: 'Baden-Württemberg',
        addressCountry: 'DE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 48.8047,
        longitude: 9.2169,
      },
      foundingDate: '1993',
      priceRange: 'Kostenlos',
      openingHours: 'Mo-Fr 08:00-18:00',
      areaServed: [
        { '@type': 'Country', name: 'Germany' },
        { '@type': 'City', name: 'Berlin' },
        { '@type': 'City', name: 'Hamburg' },
        { '@type': 'City', name: 'München' },
        { '@type': 'City', name: 'Köln' },
        { '@type': 'City', name: 'Frankfurt am Main' },
        { '@type': 'City', name: 'Stuttgart' },
        { '@type': 'City', name: 'Düsseldorf' },
        { '@type': 'City', name: 'Dortmund' },
        { '@type': 'City', name: 'Hannover' },
        { '@type': 'City', name: 'Nürnberg' },
      ],
    },
  },

  runtimeConfig: {
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    contactEmail: process.env.CONTACT_EMAIL || 'info@roller-entsorgen.de',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://roller-entsorgen-deutschland.de',
    },
  },

  nitro: {
    compressPublicAssets: true,
  },

  compatibilityDate: '2024-11-01',
})
