# Spendly website and admin portal

Marketing website and admin portal for the Spendly personal expense manager app.

Built with Next.js (App Router, TypeScript), Tailwind CSS v4, and Supabase (Auth, Postgres, Storage).

## What is included

Public pages:

- `/` landing page: hero, benefits, features, detail sections, screenshot gallery with lightbox, how it works, privacy, latest release, FAQ.
- `/features` full feature guide.
- `/download` latest published release per platform plus an archive of older versions.
- `/changelog` all published releases, newest first.
- `/support`, `/privacy`, `/terms`.
- Custom 404 page, sitemap, robots, Open Graph image, light and dark theme (light is the default).

Admin portal (protected by Supabase Auth + `admin_users` table):

- `/admin/login` email and password sign in.
- `/admin` dashboard: total releases, latest published version, total downloads, draft count, recent releases.
- `/admin/releases` table with platform and status filters, edit, publish/unpublish, set as latest, delete with confirmation.
- `/admin/releases/new` upload form: metadata, APK/AAB/IPA/ZIP upload with progress, optional external store link, checksum, publish and latest switches.
- `/admin/releases/[id]` edit form: change metadata, replace the file, publish/unpublish, set latest, delete.

Download links use `/api/download/[id]`. It works only for published releases, counts the download, then redirects to a short-lived signed Storage link or the external store link. It has a basic in-memory rate limit per IP.

## 1. Install

```bash
cd website
npm install
```

## 2. Set up Supabase

The Spendly app already uses Supabase. You can use the same project or a new one.

1. Open your Supabase project dashboard.
2. Go to **SQL Editor** and run the file [`supabase/migrations/0001_app_releases.sql`](supabase/migrations/0001_app_releases.sql).
   It creates:
   - `public.admin_users`
   - `public.app_releases` with indexes, updated_at trigger, and Row Level Security
   - `public.is_admin()` helper
   - `public.increment_release_downloads(uuid)` (only the server route calls it)
   - the private Storage bucket `app-releases` with admin-only upload/update/delete policies
3. Go to **Project Settings > API** and copy:
   - Project URL
   - `anon` public key
   - `service_role` secret key (server only)

## 3. Environment variables

```bash
cp .env.example .env.local
```

Fill `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- `SUPABASE_SERVICE_ROLE_KEY` is used only in server code (`/api/download` and storage cleanup). Never add the `NEXT_PUBLIC_` prefix to it.
- In production set `NEXT_PUBLIC_SITE_URL` to your real domain, for example `https://spendly.example.com`.
- No secrets are stored in the repository. `.env*` files are ignored by git.

## 4. Create the first admin user

1. In Supabase Dashboard, open **Authentication > Users > Add user**. Add an email and password. Confirm the user if email confirmation is required.
2. In **SQL Editor**, link that user to the admin list:

```sql
insert into public.admin_users (user_id, email)
select id, email from auth.users where email = 'you@example.com'
on conflict (user_id) do nothing;
```

Only users listed in `admin_users` can enter `/admin`. Other signed-in users are signed out with a clear error.

## 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000. Admin portal: http://localhost:3000/admin

If the Supabase variables are missing, public pages still load and show a "Coming soon" state on Download. The admin login page shows setup steps instead of the form.

## 6. Assets

Replace these files with your real brand files. Keep the same names:

| File | Use |
| --- | --- |
| `public/brand/logo.png` | Navbar, footer, admin header, Open Graph image |
| `public/brand/logo-dark.png` | Reserved for dark theme logo (same layout works with one logo) |
| `public/brand/app-icon.png` | App icon placeholder and favicon source |
| `public/brand/og-image.png` | Optional static Open Graph image (the app generates one from the logo) |
| `src/app/icon.png` | Browser tab icon |

Screenshots go in `public/screenshots/`:

- `home.png`
- `budgets.png`
- `activity.png`
- `statistics.png`
- `savings-goals.png`
- `debts.png`
- `recurring.png`
- `templates.png`
- `profile.png`

Screenshot order, captions, and paths are set in [`src/config/assets.ts`](src/config/assets.ts). If a screenshot file is missing, the site shows a clean placeholder with the Spendly icon instead of a broken image. Portrait phone screenshots work best.

## 7. Editing content

- Site text, features, FAQs, privacy points, and support content: [`src/content/site.ts`](src/content/site.ts)
- Privacy Policy and Terms: [`src/content/legal.ts`](src/content/legal.ts)
- Brand colors and theme: [`src/app/globals.css`](src/app/globals.css)
- Update `siteConfig.contactEmail` in `src/content/site.ts` to your real support email.

## 8. Publishing a release

1. Sign in at `/admin/login`.
2. Open **Upload new version**.
3. Fill platform, version name, build number, title, release notes, release date, and minimum OS version.
4. Pick the APK, AAB, IPA, or ZIP file (maximum 500 MB). The browser uploads it directly to the private `app-releases` Storage bucket and shows progress. Only admins can upload, because the Storage policies check `public.is_admin()`.
5. Add an optional external store link and checksum.
6. Turn on **Publish immediately** and **Set as latest for this platform** as needed.
7. Save. The release appears on `/download` and `/changelog` right away.

To replace a file on an existing release, open it from **Releases**, pick a new file, and save. The old stored file is removed after the update succeeds. Deleting a release also deletes its stored file after confirmation.

## 9. Deploy

Vercel is the simplest option:

1. Push this project to a git repository.
2. Import it in Vercel. Set the root directory to `website` if you deploy the whole repository.
3. Add the four environment variables from `.env.example` in Project Settings.
4. Deploy. Set `NEXT_PUBLIC_SITE_URL` to your production URL and redeploy if it changes.
5. In Supabase **Authentication > URL Configuration**, add your production domain.

Any host that runs Next.js works. The service role key must stay on the server only.

## 10. Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Notes

- The download counter uses an atomic Postgres function. Download counting is guarded by a simple in-memory rate limit; on multi-instance hosting, use a shared store (for example Upstash) if you need strict global limits.
- The public website reads only published releases through Row Level Security.
- Bank SMS import claims stay accurate: it is Android only, needs SMS permission, and Spendly does not connect to bank accounts.
