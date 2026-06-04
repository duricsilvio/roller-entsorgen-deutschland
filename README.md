# Roller Entsorgen Deutschland

Marketing site for **https://roller-entsorgen-deutschland.de** — kostenlose,
deutschlandweite Abholung & Entsorgung von Rollern, Mofas und Motorrädern.

A redesigned sister site to `roller-entsorgen.de`: same business, content and contact
backend, but a deliberately different **bright light theme** (eco green + sunshine
orange, Plus Jakarta Sans) instead of the original dark "night" theme, with full SEO
adapted to the new domain.

## Tech stack
- **Nuxt 3** (Vue 3, Nitro server) + **Tailwind CSS**
- `@nuxt/icon`, `@nuxtjs/sitemap`, `@nuxtjs/robots`, `nuxt-schema-org`
- Contact form: `@vuelidate` validation + `nodemailer` (SMTP) with honeypot,
  time-trap and rate-limiting in `server/api/contact.post.ts`

## Local development
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build
```bash
npm run build      # outputs to .output/ (self-contained Nitro server)
node .output/server/index.mjs   # preview the production build
```

## Project layout
- `pages/` — routes, incl. 10 city landing pages + service pages (rich SEO content)
- `components/` — `layout/` (header, footer, mobile menu, floating CTA),
  `home/` (hero, process, services, CTA), `city/CityLandingPage.vue`, `forms/`
- `assets/css/main.css` + `tailwind.config.ts` — the design system
- `server/api/contact.post.ts` — contact form handler (SMTP send)
- `nginx/` — production nginx config reference

## Deployment
See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for the full, verified deployment guide
(server, ports, pm2, nginx, DNS, SSL, the env gotcha, and troubleshooting).

Quick version (routine update):
```powershell
git add . ; git commit -m "msg" ; git push
npm run build
scp -r .output root@84.252.123.127:/var/www/roller-entsorgen-deutschland/
```
```bash
# on server
pm2 restart roller-entsorgen-deutschland --update-env
```
