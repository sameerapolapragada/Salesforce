# Sameera Polapragada — Salesforce Consultant

A consulting portfolio with a Supabase-backed journal, newsletter confirmation, and consulting inquiries. The public site is Next.js, React, TypeScript, and Tailwind CSS.

## Run the site

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Replace the domain placeholder in `src/data/site.ts` before publishing. The portrait is `public/images/sameera-profile.webp`. The public email and Google Calendar booking link are already set. Certification slots stay in `src/data/certifications.ts`. Service names and starting prices stay in `src/data/services.ts`.

Copy `.env.example` to `.env.local`. Leave values empty until the services below are configured. Do not commit `.env.local`.

## Local Supabase

Docker is required. These commands use the Supabase CLI installed in this repository and talk to the local stack only.

```bash
npm run supabase:start
npm run supabase:status
npm run db:reset:local
npm run db:migration:list
npm run db:types
```

`npm run db:reset:local` deletes and recreates the local database, then applies `supabase/migrations` and `supabase/seed.sql`. Do not point it at a hosted project. `seed.sql` inserts local draft articles only. Category rows are in a migration so a hosted deploy can receive them without the drafts.

`npm run db:types` overwrites `src/lib/supabase/database.types.ts` from the local database. Until that command has been run against a started stack, the checked-in types are maintained by hand to match the SQL.

Copy the local API URL and keys from `npm run supabase:status` into `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (publishable key)
- `SUPABASE_SECRET_KEY` (secret key)

The secret key bypasses row level security. Only server code in `src/lib/supabase/server.ts` may use it.

## Hosted migration

Do not run these commands until the owner has chosen the project and reviewed the plan. This repository does not link or push migrations on its own.

1. `npx supabase login`
2. `npx supabase link --project-ref YOUR_PROJECT_REF`
3. Confirm the linked project is the intended environment.
4. `npx supabase migration list`
5. Back up production data when the project already has data.
6. `npx supabase db push --dry-run`
7. Review the pending files. Do not repair migration history automatically.
8. `npx supabase db push`
9. Check tables, policies, and grants in the dashboard.
10. Generate types and set the hosted URL and keys in the deployment environment.

Do not include `supabase/seed.sql` in the hosted deploy. `supabase db push` does not run it.

## Environment

See `.env.example`.

| Name | Where it is used |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, RSS, and links inside email |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public blog reads under row level security |
| `SUPABASE_SECRET_KEY` | Server-only writes and privileged functions |
| `RESEND_API_KEY` | Sending queued email |
| `RESEND_WEBHOOK_SECRET` | Verifying `POST /api/webhooks/resend` |
| `CONTACT_TO_EMAIL` | Inquiry notification recipient |
| `CONTACT_FROM_EMAIL` | Inquiry sender |
| `NEWSLETTER_FROM_EMAIL` | Confirmation and welcome sender |
| `EMAIL_JOB_SECRET` | `POST /api/internal/email-jobs/process` bearer token |
| `RATE_LIMIT_SECRET` | HMAC key for rate-limit identifiers |
| `TOKEN_ENCRYPTION_KEY` | 32-byte base64 AES-256-GCM key for email job payloads |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console token |

`NEXT_PUBLIC_SITE_URL` should be the production origin, without a trailing path. Confirmation and unsubscribe pages send `no-referrer` and are excluded from indexing.

## Publish an article

Use the Supabase table editor. There is no custom CMS.

1. Insert a `blog_posts` row with `status` of `draft`.
2. Set the title, slug, excerpt, Markdown `content`, category, and tags.
3. Optional: SEO title, SEO description, cover image URL (`https`), and `related_service_id` (`reports-dashboards`, `salesforce-administration`, `flow-automation`, `security-access-review`, or `general-inquiry`).
4. When it is ready, set `published_at` and change `status` to `published`.

Draft, archived, and future-dated rows are excluded from the site, RSS, and sitemap. The blog, sitemap, and RSS read Supabase on each request, so a published row appears on the next request without a redeploy. A host-level cache in front of the site can delay that until the cache entry expires.

## Subscribers

Subscribe requests create a pending subscription and a confirmation email job. The public response is always: if the address is eligible, a confirmation message will be sent. Active subscribers are not reset. Unsubscribed addresses stay inactive until they consent and confirm again. Bounced and suppressed addresses are not emailed.

The visitor confirms from `/subscribe/confirm`. That page does not change the database until the button is submitted. Welcome email is queued only after confirmation. Unsubscribe is a separate confirmation on `/subscribe/unsubscribe`, and mail clients can POST one-click unsubscribe to `/api/subscribe/unsubscribe`.

Newsletters are not sent automatically when an article is published. Send broadcasts manually from Resend to contacts whose Supabase subscription status is `active`. Sync or check those contacts before a broadcast. The welcome job also creates a Resend contact when the API key is configured.

Owner exports stay in the Supabase SQL editor. They are not exposed on the website.

```sql
select contacts.email, contacts.first_name, subscriptions.status, subscriptions.confirmed_at
from public.subscriptions
join public.contacts on contacts.id = subscriptions.contact_id
where subscriptions.status = 'active';

select contacts.email, subscriptions.status, consent_events.event_type, consent_events.created_at
from public.consent_events
join public.contacts on contacts.id = consent_events.contact_id
join public.subscriptions on subscriptions.id = consent_events.subscription_id
order by consent_events.created_at desc;
```

Deletion is an owner action in the dashboard. Remove or anonymize the contact, subscription, consent events, tokens, and email rows together. Do not reactivate a suppressed or unsubscribed address by deleting its history and inserting a new active row.

## Consulting leads

`POST /api/contact` stores the inquiry before it tries to send mail. A missing Resend configuration does not roll back a stored inquiry. Repeated submits reuse the form's idempotency key so the same attempt does not create a second inquiry. Newsletter consent is a separate checkbox and starts the confirmation flow only when it is checked.

Pipeline status lives on `consulting_inquiries` and is edited in the Supabase dashboard: `new`, `contacted`, `consultation_scheduled`, `qualified`, `proposal_sent`, `closed_won`, `closed_lost`, `spam`.

```sql
select submitted_name, service_interest, status, estimated_budget, created_at
from public.consulting_inquiries
order by created_at desc;

select submitted_name, service_interest, project_description, status, created_at
from public.consulting_inquiries
where status in ('qualified', 'proposal_sent', 'consultation_scheduled')
order by created_at desc;
```

## Calendly consultations

Set `NEXT_PUBLIC_GOOGLE_BOOKING_URL` to an `https://calendar.app.google/...` appointment page. Every Book a Consult and Schedule a Call button opens that page in a new tab. The same link in `bookingUrl` is used when the environment variable is empty. If neither value is a Google Calendar appointment link, those buttons open the inquiry form.

Calendly can notify `POST /api/webhooks/calendly` for `invitee.created` and `invitee.canceled`. Create the subscription in Calendly, copy its signing key into `CALENDLY_WEBHOOK_SIGNING_KEY`, and subscribe only those two events. The handler checks the `Calendly-Webhook-Signature` header (`t` timestamp and `v1` HMAC) before it stores a row. The same invitee URL updates one booking. A later “scheduled” event does not reopen a cancelled booking. Scheduling does not add the person to the newsletter.

Until that signing key is set, the webhook answers with “not configured” and does not write. Add or update rows in `consultation_bookings` from the Supabase table editor. The migration that creates the table has not been applied to production.

```sql
select full_name, email, status, meeting_start, meeting_url
from public.consultation_bookings
order by created_at desc;
```

## Resend and the email queue

Verify the sending domain for `CONTACT_FROM_EMAIL` and `NEWSLETTER_FROM_EMAIL`. Create a webhook for `https://YOUR_DOMAIN/api/webhooks/resend` and set `RESEND_WEBHOOK_SECRET`. Events handled are `email.sent`, `email.delivered`, `email.bounced` (permanent bounces suppress), `email.complained`, `email.failed`, `email.suppressed`, `contact.updated` when unsubscribed, and `suppression.added`. A later delivery or a suppression removal does not reactivate anyone.

Queued mail is not sent by itself. `POST /api/internal/email-jobs/process` with `Authorization: Bearer EMAIL_JOB_SECRET` claims due jobs and sends them through Resend. The subscribe and contact routes also try to process a few jobs after a successful write when Resend is configured. That attempt is skipped when the API key is missing, and the rows remain queued.

Schedule the process route from the host. On Vercel, a cron entry can call it once a minute with the bearer secret. Any other scheduler that can send an authenticated POST is enough. Retries back off exponentially, up to five attempts. If a job is still unresolved after Resend's 24-hour idempotency window and no provider message id was stored, it is marked failed instead of being sent again.

## Checks

```bash
npm test
npm run lint
npm run build
```

`npm test` runs the Node tests in `tests/`. It does not apply SQL. Apply `supabase/tests/database.sql` yourself after a local reset when Docker is available.
