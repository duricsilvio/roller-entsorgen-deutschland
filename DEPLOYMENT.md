# Deployment Guide — roller-entsorgen-deutschland.de

Complete reference for deploying and maintaining this site. Everything here has
been executed and verified live.

---

## 1. Overview / Architecture

- **Live URL:** https://roller-entsorgen-deutschland.de
- **Stack:** Nuxt 3 + Tailwind CSS, runs as a Nitro Node server.
- **Server:** `root@84.252.123.127` — Debian LXC container on Proxmox.
  - ZFS root filesystem, **1 GB RAM, no swap** (swap files do **not** work inside
    the LXC container — `swapon` rejects them as "holes").
  - Runs **6 sites total** side by side, each its own pm2 app + nginx server block:
    `bodycam-app` (3001 via /var/www/b…), `mibau` (3005), `motorrad-quad-entsorgung`
    (3002), `roller-entsorgen` (3000), `stuttgart-schrott` (3003), and **this site (3004)**.
- **GitHub repo:** https://github.com/duricsilvio/roller-entsorgen-deutschland (public)
- **Hosting model:** code is cloned into `/var/www/roller-entsorgen-deutschland`, but
  because RAM is too low to build on the server, the **build is produced locally and
  only `.output` is uploaded**.

### This site's coordinates
| Item | Value |
|------|-------|
| Web root | `/var/www/roller-entsorgen-deutschland` |
| pm2 app name | `roller-entsorgen-deutschland` |
| Port | **3004** (3000/3001/3002/3003/3005 were already taken) |
| nginx conf | `/etc/nginx/sites-available/roller-entsorgen-deutschland.conf` (symlinked into `sites-enabled/`) |
| SSL | Let's Encrypt via certbot (auto-renews); cert at `/etc/letsencrypt/live/roller-entsorgen-deutschland.de/` |
| SMTP | Namecheap Private Email `mail.privateemail.com:465` (SSL), user `info@roller-entsorgen.de` |

---

## 2. Routine update / redeploy (the normal flow)

Run on **Windows** (PowerShell, in the project folder):

```powershell
cd C:\Users\djuri\Desktop\Temp\roller\roller-entsorgen-deutschland
git add . ; git commit -m "your change" ; git push
npm run build
scp -r .output root@84.252.123.127:/var/www/roller-entsorgen-deutschland/
```

Then on the **server**:

```bash
pm2 restart roller-entsorgen-deutschland --update-env
```

A plain `pm2 restart` **keeps** the environment pm2 already captured, so SMTP +
PORT stay set. This is all that's needed for normal updates.

---

## 3. CRITICAL gotcha — production Nitro does NOT auto-read `.env`

`nuxt dev` reads `.env`, but the **built production server does not**. The SMTP
credentials and `PORT` must already be in the process environment, or:
- the contact form returns HTTP 500 (`SMTP configuration incomplete`), and
- the app binds to the default port 3000 → crashes with `EADDRINUSE` (collides with
  the existing roller-entsorgen site).

A plain `pm2 restart` is fine (env is remembered). But on a **fresh start** — after
`pm2 delete`, or if a reboot loses the pm2 dump — you must **source `.env` into the
shell first**:

```bash
cd /var/www/roller-entsorgen-deutschland
set -a; . ./.env; set +a      # export every var from .env into the shell
pm2 start .output/server/index.mjs --name roller-entsorgen-deutschland --update-env
pm2 save
```

`.env` contains `PORT=3004` and the `NUXT_SMTP_*` vars, so sourcing it sets both.

Verify the env loaded:
```bash
pm2 env $(pm2 id roller-entsorgen-deutschland | tr -d '[]') | grep -iE "NUXT_SMTP|NUXT_CONTACT|^PORT"
```
Expect: `NUXT_SMTP_HOST: mail.privateemail.com`, `NUXT_SMTP_PORT: 465`,
`NUXT_SMTP_USER: info@roller-entsorgen.de`, `PORT: 3004`.

---

## 4. The server `.env` file

Lives at `/var/www/roller-entsorgen-deutschland/.env` (chmod 600, NOT in git).
Uses **NUXT_-prefixed** names because `server/api/contact.post.ts` checks
`process.env.NUXT_SMTP_*` first. Port 465 = SSL (the code does `secure: port === 465`).

```
NUXT_SMTP_HOST=mail.privateemail.com
NUXT_SMTP_PORT=465
NUXT_SMTP_USER=info@roller-entsorgen.de
NUXT_SMTP_PASS=<the mailbox password>
NUXT_CONTACT_EMAIL=info@roller-entsorgen.de
NUXT_PUBLIC_SITE_URL=https://roller-entsorgen-deutschland.de
PORT=3004
```

---

## 5. First-time setup (already done — for reference / disaster recovery)

### 5a. Swap attempt (FAILED — do not retry)
1 GB RAM with no swap. `npm ci` got OOM-killed. Swap files fail on ZFS/LXC
(`swapon: skipping - it appears to have holes`). **Conclusion: never build on the
server.** Build locally, upload `.output`.

### 5b. Clone on server
```bash
cd /var/www
git clone https://github.com/duricsilvio/roller-entsorgen-deutschland.git
```
(`.output`, `.nuxt`, `node_modules`, `.env` are gitignored, so only source arrives.)

### 5c. Upload the locally-built output
```powershell
# Windows
npm run build
scp -r .output root@84.252.123.127:/var/www/roller-entsorgen-deutschland/
```

### 5d. Create `.env` (section 4) then start pm2 (section 3 fresh-start sequence).

### 5e. nginx — HTTP-only first (so certbot can validate before the cert exists)
`/etc/nginx/sites-available/roller-entsorgen-deutschland.conf`, symlink into
`sites-enabled/`, `nginx -t`, `systemctl reload nginx`.

### 5f. DNS (Namecheap → Advanced DNS → Host Records)
Two A records, both → `84.252.123.127`:
| Type | Host | Value |
|------|------|-------|
| A | `@` | 84.252.123.127 |
| A | `www` | 84.252.123.127 |

Wait for propagation. Verify from the server:
```bash
dig +short roller-entsorgen-deutschland.de @8.8.8.8   # must return 84.252.123.127
```
(If a plain `dig` shows Namecheap parking IPs `172.x`, that's stale cache — query
the authoritative NS `@dns1.registrar-servers.com` to see the real records.)

### 5g. HTTPS — issue the cert (only AFTER global DNS propagation)
```bash
certbot --nginx -d roller-entsorgen-deutschland.de -d www.roller-entsorgen-deutschland.de \
        --redirect --agree-tos -m info@roller-entsorgen.de --no-eff-email
```
Certbot validates from multiple global points — if it fails with `NXDOMAIN /
secondary validation`, propagation isn't complete worldwide yet; just wait and rerun
the same command (failed attempts are harmless).

---

## 6. Final nginx config (currently live)

Certbot's auto-edit produced a broken/duplicated block, so the config was rewritten
clean. Current `/etc/nginx/sites-available/roller-entsorgen-deutschland.conf`:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name roller-entsorgen-deutschland.de www.roller-entsorgen-deutschland.de;
    return 301 https://roller-entsorgen-deutschland.de$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.roller-entsorgen-deutschland.de;
    ssl_certificate /etc/letsencrypt/live/roller-entsorgen-deutschland.de/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/roller-entsorgen-deutschland.de/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
    return 301 https://roller-entsorgen-deutschland.de$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name roller-entsorgen-deutschland.de;
    ssl_certificate /etc/letsencrypt/live/roller-entsorgen-deutschland.de/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/roller-entsorgen-deutschland.de/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "no-referrer" always;

    rewrite ^(.+)/$ $1 permanent;

    location / {
        limit_req zone=general burst=20 nodelay;
        proxy_pass http://127.0.0.1:3004;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

The fuller `nginx/roller-entsorgen-deutschland.conf` in this repo additionally has a
`gzip` block and `location ~*` rules that 444/410 WordPress-spam paths (matching
`roller-entsorgen.de`). They were trimmed from the live file only to avoid terminal
paste-mangling; add them back anytime via a heredoc if desired.

After any nginx change: `nginx -t && systemctl reload nginx` (reload is graceful, never
drops the other sites).

---

## 7. Testing the contact form (verified working)

Posts a valid payload to the local app. `_timestamp` is 5 s in the past because the
API rejects sub-3-second submissions as bot traffic.

```bash
curl -s -X POST http://127.0.0.1:3004/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "marke":"TEST Vespa","erstzulassung":"2015","zustand":"schrottreif",
    "adresse":"Teststraße 1","plz":"70374","ort":"Stuttgart",
    "name":"Test","email":"test@example.com","telefon":"0123456789",
    "nachricht":"Test.","datenschutz":true,
    "_timestamp": '"$(( $(date +%s%3N) - 5000 ))"'
  }'
```
Success → `{"success":true}` and mail arrives at `info@roller-entsorgen.de`.
If it 500s, read the cause: `pm2 logs roller-entsorgen-deutschland --lines 30 --nostream`.

---

## 8. Troubleshooting quick reference

| Symptom | Cause | Fix |
|---|---|---|
| Contact form 500, log says `SMTP configuration incomplete` | `.env` not loaded into process | Re-run the fresh-start sequence in section 3 |
| App `EADDRINUSE :::3000` in logs | `PORT` not set, defaulted to 3000 | Ensure `.env` sourced / `PORT=3004` in env |
| `curl http://127.0.0.1:3004` connection refused | app crashed on start | `pm2 logs roller-entsorgen-deutschland --lines 30 --nostream` |
| `dig` shows `172.x` IPs | stale DNS cache / parking | wait; check `@dns1.registrar-servers.com` for truth |
| certbot `NXDOMAIN secondary validation` | global DNS not propagated | wait, rerun same certbot command |
| `nginx -t` "unexpected end of file" | brace mismatch from bad paste | rewrite file via heredoc, recheck |

---

## 9. Security to-do (credentials exposed during setup chat)

Rotate when convenient and update wherever used:
1. **Namecheap Private Email password** for `info@roller-entsorgen.de` — used by BOTH
   this site and `roller-entsorgen.de`; update both `.env` files after rotating.
2. **GitHub PAT** for the `duricsilvio` account (was embedded in the roller-entsorgen
   git remote URL on the server).
