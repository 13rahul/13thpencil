# 13th Pencil — 13thpencil.com

Production website for **13th Pencil**, a creative and innovation company.
The public page keeps the original HTML structure, CSS and canvas animations.
A Next.js admin CMS lets the studio edit each homepage section without touching that front-end.

---

## Technology stack

| Layer | Details |
|---|---|
| Public site | Next.js 15 App Router, server-rendered markup matching the approved page |
| Look and motion | `public/assets/css/styles.css` and `public/assets/js/site.js` (unchanged animation engine) |
| Admin | `/login` and `/admin` — section editors patterned on the ForexPilot admin shell |
| Database | **MySQL** via Prisma (`users`, `site_settings`, `page_sections`) |
| Auth | HttpOnly JWT cookie (`AUTH_SECRET`), one seeded admin user |

The approved frozen design still lives at `reference/approved-single-file.html`.

---

## Local setup

Needs **Node 20+** and **MySQL** (XAMPP / WAMP / Hostinger MySQL all work).

```bash
cp .env.example .env
```

Create the database, then put the URL in `.env`:

```sql
CREATE DATABASE thirteenth_pencil CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

```
SITE_URL="https://13thpencil.com"
DATABASE_URL="mysql://USER:PASSWORD@127.0.0.1:3306/thirteenth_pencil"
AUTH_SECRET="a-long-random-secret"
ADMIN_EMAIL="hello@13thpencil.com"
ADMIN_PASSWORD="ChangeMe13!"
```

```bash
npm install
npm run db:setup
npm run dev
```

- Public site: http://localhost:5173
- Admin: http://localhost:5173/login

`db:setup` runs migrations and seeds the current homepage copy plus the admin user. Re-running seed does **not** overwrite copy the client has already saved.

---

## What the client can edit

| Admin path | Edits |
|---|---|
| `/admin` | Dashboard of all editable areas |
| `/admin/settings` | SEO, emails, nav labels, footer, loader caption |
| `/admin/home/hero` … `/contact` | Each homepage section |
| `/admin/not-found` | 404 page |

Capability slugs (`strategy`, `creative`, `ai`, `experiences`, `growth`) stay fixed so the canvas animations still hook up. Marquee words, canvas captions and contact rotating phrases are injected into `site.js` via `#site-content`.

If MySQL is down, the public site still renders the seeded default copy.

---

## Auto-deploy (Hostinger Node.js has no GitHub auto-deploy)

Hostinger’s Node.js Git import is a **one-time upload**. It does not rebuild when you push to GitHub. The permanent fix is this repo’s GitHub Action: every push to `main` copies the site over SSH and runs `npm ci`, Prisma migrate, and `npm run build`.

### One-time setup

1. In hPanel: **Advanced → SSH Access → Enable** (password login is not enough if the shell is `nologin`).
2. In the Node.js app, copy the **application root** path.
3. In GitHub: **Settings → Secrets and variables → Actions**, add:

| Secret | Example |
|---|---|
| `HOSTINGER_HOST` | `145.79.4.103` |
| `HOSTINGER_PORT` | `65002` |
| `HOSTINGER_USERNAME` | `u258786982` |
| `HOSTINGER_PASSWORD` | SSH password |
| `HOSTINGER_APP_PATH` | application root from hPanel |

4. Keep site env vars in the **Node.js app Environment** panel (`SITE_URL`, `DATABASE_URL`, `AUTH_SECRET`, SMTP). Do not put `.env` in Git.
5. Push to `main`, or run **Actions → Deploy to Hostinger → Run workflow**. After the first successful Action, click **Restart** once in the Node.js app if the homepage still looks old.

After that, each GitHub push is the deploy. No zip.

---

## Staging (client preview next to live)

| Branch | URL | Workflow | Database |
|---|---|---|---|
| `main` | https://13thpencil.com (live) | `deploy-hostinger.yml` | live DB |
| `staging` | https://staging.13thpencil.com (password-protected) | `deploy-staging.yml` | staging DB |

Pushing to `staging` never touches live. Staging asks for a browser login, sends `X-Robots-Tag: noindex, nofollow` on every response, and `/robots.txt` disallows everything.

### One-time setup

1. hPanel → **Domains → Subdomains**: create `staging.13thpencil.com`.
2. **Websites → Add Website → Node.js web app → Import Git repository** for the subdomain. Use this repo and branch **`staging`**, with the same settings as live (install `npm ci`, build `npm run build`, start `npm run start -- -p $PORT`).
3. Create a second MySQL database and user, e.g. `thirteenth_pencil_staging`. Never point staging at the live database.
4. In the staging Node.js app's **Environment** panel:

```
STAGING=1
STAGING_USER=13thpencil
STAGING_PASSWORD=pick-a-password-to-share-with-the-client
SITE_URL=https://staging.13thpencil.com
DATABASE_URL=mysql://STAGING_USER:PASSWORD@HOST:3306/STAGING_DATABASE
AUTH_SECRET=a-different-long-random-secret
ADMIN_EMAIL=hello@13thpencil.com
ADMIN_PASSWORD=staging-admin-password
LEAD_NOTIFY_EMAIL=an-internal-test-inbox@13thpencil.com
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=hello@13thpencil.com
SMTP_PASS=mailbox-password
SMTP_FROM=13th Pencil Staging <hello@13thpencil.com>
```

If `STAGING=1` is set but `STAGING_USER` / `STAGING_PASSWORD` are missing, the whole site stays locked.

5. Over SSH, in the staging app root (`.../staging.13thpencil.com/current/nodejs`), run once:

```bash
npx prisma migrate deploy
npm run db:seed
```

6. GitHub → **Settings → Secrets and variables → Actions**: add `HOSTINGER_STAGING_APP_PATH`, the staging app's upload folder (the staging equivalent of `HOSTINGER_APP_PATH`; the workflow deploys into `$(dirname path)/current/nodejs`). The host, port, username and password secrets are shared with live.
7. Push to `staging`, or run **Actions → Deploy to Hostinger (staging) → Run workflow**. Click **Restart** once in the staging Node.js app after the first run.

### Day to day

- Work on `staging` and push. The client compares https://13thpencil.com with https://staging.13thpencil.com.
- After a deploy that adds Prisma migrations, run `npx prisma migrate deploy` in the staging app root.

### Going live

```bash
git checkout main
git merge staging
git push origin main
```

The live workflow deploys `main`. Run `npx prisma migrate deploy` on the live app if the release includes new migrations.

### Rollback

Run `git revert -m 1 <merge-commit>` on `main` and push; the live workflow redeploys the previous version. Staging is unaffected.

---

## Hostinger (Node.js web app + GitHub)

1. Create a **private** GitHub repo and push this folder (`main`).
2. In Hostinger hPanel create a **MySQL** database and user. Note host, name, user, password.
3. **Websites → Add Website → Node.js web app → Import Git repository**.
4. Confirm auto-detected settings:

| Setting | Value |
|---|---|
| Node.js | **20** |
| Install | `npm ci` |
| Build | `npm run build` |
| Start | `npm run start -- -p $PORT` |

If Hostinger fails with `EACCES` / `permission denied, scandir`, re-upload `13thpencil-hostinger.zip`. The build now fixes directory permissions before `next build`.

If the Hostinger build fails with `EACCES` / `permission denied, scandir`, the `npm run build` script now fixes directory permissions first. Re-upload the zip after that change.

5. Environment variables in the Hostinger app settings:

```
SITE_URL=https://13thpencil.com
DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DATABASE
AUTH_SECRET=long-random-production-secret
ADMIN_EMAIL=hello@13thpencil.com
ADMIN_PASSWORD=strong-password-you-will-change
LEAD_NOTIFY_EMAIL=prabu@13thpencil.com
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=hello@13thpencil.com
SMTP_PASS=mailbox-password
SMTP_FROM=13th Pencil <hello@13thpencil.com>
```

Live URLs after DNS is pointed at the app:

- Public site: https://13thpencil.com
- Admin: https://13thpencil.com/login (`hello@13thpencil.com` / the `ADMIN_PASSWORD` you seeded)
- `www.13thpencil.com` redirects to the apex host

6. After the first successful deploy, run migrations and seed once (Hostinger Node.js terminal / SSH):

```bash
npx prisma migrate deploy
npx tsx prisma/seed.ts
```

Or add `prisma migrate deploy` to the Hostinger build command:

```
prisma migrate deploy && prisma generate && next build
```

Then seed **once** so existing client edits are never reset.

7. Point `13thpencil.com` at the Node.js app. Change the admin password after first login.

---

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Local Next.js on port 5173 |
| `npm run build` | `prisma generate` + production build |
| `npm start` | Hostinger / production server |
| `npm run db:setup` | Migrate + seed |
| `npm run icons` | Rebuild favicon / OG PNGs from the SVG brand files |

---

## Project structure

```
app/(site)/page.tsx          public homepage
app/not-found.tsx            branded 404
app/login/                   admin login
app/admin/                   dashboard and section editors
app/api/auth/                login, logout, session
lib/default-content.ts       approved copy (seed + DB fallback)
lib/content.ts               MySQL read/write with merge
public/assets/               original CSS, JS, brand files
prisma/schema.prisma         MySQL models
reference/                   approved single-file design + original HTML
```

---

## Pre-launch

See `PRE-LAUNCH-CHECKLIST.md` for mailboxes, DNS, fonts, work placeholders, analytics and legal. Those items are unchanged.

The visual system (tokens, breakpoints, accessibility, animation notes) is still described in the original handoff comments inside `public/assets/css/styles.css` and `public/assets/js/site.js`.
