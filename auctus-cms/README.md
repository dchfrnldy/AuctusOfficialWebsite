# Auctus CMS

Content management for [auctus.id](https://auctus.id), built on [Payload 3](https://payloadcms.com) (Next.js).
Editors manage case studies and journal articles here; contact form messages from the website land here as leads.

> **Status: working local demo, not production-ready yet.** See [Before production](#before-production).

## What is in it

| Area | Admin menu | Who can use it |
| --- | --- | --- |
| Case studies ("Our Archive"), industries | Konten | Super Admin, Admin |
| Journal articles, categories (drafts, scheduled publish) | Konten | Super Admin, Admin |
| Images (focal point, resized copies) | Konten | Super Admin, Admin |
| Leads from the contact form | Kotak masuk | Super Admin, Admin, Sales (Sales: read + status/notes only) |
| Users and roles | Pengaturan | Super Admin only |

Permissions are enforced on the server (`src/access.ts` and each collection), not only hidden in the UI.

The public website is a separate repo: [dchfrnldy/AuctusOfficialWebsite](https://github.com/dchfrnldy/AuctusOfficialWebsite)
(Vite + React, edited in Figma Make). Its CMS changes are on branch `cms/figma-make-rules`.

## How content reaches the website

1. An editor clicks **Publish** (or a scheduled publish time passes).
2. A hook (`src/site/syncContent.ts`) reads all *published* case studies and articles and writes
   `cases.json` and `posts.json` into `SITE_CONTENT_DIR`, and copies the images they use into `SITE_MEDIA_DIR`.
   Article bodies are converted to HTML here, with links and embeds allow-listed (`src/site/articleHtml.ts`).
3. **Demo:** those folders point into a local checkout of the website, and Vite reloads the page.
   **Production:** the website must be rebuilt after this step (see below).

Drafts never reach the website. Website calls `POST /api/contact` for the contact form (`src/endpoints/contact.ts`):
input validation, a honeypot field for bots, and a limit of 5 messages per 10 minutes per visitor IP.

## Run locally

Needs Node 22.23+ (or 24 / 26) and npm.

```bash
cp .env.example .env      # then fill in PAYLOAD_SECRET and SEED_PASSWORD
npm install
npm run dev               # http://localhost:3000/admin
```

Demo data (optional): with the website repo cloned next to this one as `../website`,

```bash
npm run seed
```

creates three demo users (`superadmin@auctus.test`, `admin@auctus.test`, `sales@auctus.test`, password = `SEED_PASSWORD`)
and copies the current case studies and journal posts from the website's `data.ts` (as committed on `HEAD`).
**Never run the seed on production.**

Tests (use a throwaway database, safe to run anytime):

```bash
npm run test:int
```

## Environment variables

| Name | Example | What it does |
| --- | --- | --- |
| `DATABASE_URL` | `file:./cms.db` | SQLite file for the demo. Production: Postgres (see below). |
| `PAYLOAD_SECRET` | long random string | Signs logins. Generate with `openssl rand -hex 32`. Never commit. |
| `CMS_URL` | `https://cms.auctus.id` | Public address of this CMS. Saves from the admin are rejected if this is wrong. |
| `SITE_URL` | `https://auctus.id` | Website allowed to call `/api/contact` (CORS) and use cookies (CSRF). |
| `SITE_CONTENT_DIR` | `../website/src/content` | Where `cases.json` / `posts.json` are written on publish. |
| `SITE_MEDIA_DIR` | `../website/public/cms-media` | Where published images are copied. |
| `SEED_PASSWORD` | | Password for demo users made by `npm run seed`. Local only. |

## Before production

These are known gaps, not bugs. Decisions for the deploy team:

1. **Database:** switch `@payloadcms/db-sqlite` to `@payloadcms/db-postgres` in `src/payload.config.ts`, and set up daily backups.
2. **Rebuild the website on publish:** step 3 above. Options: run the website build (`pnpm build`) on the same server after the sync
   writes its files, or have the sync call a deploy webhook. The sync is debounced (400 ms) and runs one at a time.
3. **Uploaded images:** stored on local disk in `media/` (ignored by git). Needs a persistent volume and backups,
   or an S3-compatible storage plugin.
4. **Reverse proxy is required:** the contact rate limit trusts the *last* `X-Forwarded-For` entry, which only your own proxy
   (nginx / LiteSpeed) should set. Without a proxy all visitors share one limit.
5. **One app process:** the rate limit and the scheduled-publish runner (checks every minute, `jobs.autoRun` in the config)
   live in memory per process. Running several instances needs a shared store and a single job runner.
6. **Email:** new leads are only logged (`src/endpoints/contact.ts`). Add a Payload email adapter (SMTP / Resend) and send to the sales inbox.
7. **HTTPS** for both the CMS and the website; set `CMS_URL` / `SITE_URL` to the `https://` addresses.
8. The website still has dummy journal content and 5 case studies without a year; real content goes in through the CMS.

`Dockerfile` is the Payload template's; it needs `output: 'standalone'` in `next.config.ts` before use.

## Project layout

```
src/
  payload.config.ts      collections, CORS/CSRF, scheduled jobs, admin branding
  access.ts              roles: super-admin, admin, sales
  collections/           CaseStudies, Industries, Posts, Categories, Media, Leads, Users
  endpoints/contact.ts   public contact form endpoint
  site/                  publish -> website sync, article HTML, helpers
  components/admin/      Auctus logo for the admin
  seed.ts                demo data import
tests/int/               access and contact form tests
```
