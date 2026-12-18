# Hightech Fusion Dynamic Nigerian LTD — Next.js platform
Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 3 · Framer Motion · Radix UI (shadcn-style primitives) · Lucide · Recharts · Zod · Supabase.

## Run
    npm install
    cp .env.example .env.local
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Data layer (be aware)
- **With Supabase** (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`): run `supabase/schema.sql`, create a private `uploads` storage bucket, create an admin user and set `app_metadata.role = "admin"` (SQL is in the schema file). Submissions are written server-side only; RLS gives the public read access to published products/testimonials only.
- **Without Supabase**: a local JSON file (`.data/store.json`) is used for development. It is NOT suitable for serverless hosting. Photo uploads are disabled in this mode and the forms say so.
- The service-role key is server-only and never sent to the browser.

## Admin (`/admin`)
Supabase Auth admin user, or the dev fallback `ADMIN_PASSWORD` + `SESSION_SECRET` (24+ chars). No default credentials exist: admin stays locked until configured.
Built: Overview, Enquiries, Quotations, Gadget submissions (status workflow), Products (create/update/delete), Testimonials (create/delete).
Not built yet: project-portfolio editing, blog editing, website-content and settings screens (projects and blog currently live in `lib/content.ts`).

## Content
Services, projects, blog posts, FAQs: `lib/content.ts`. Photos and alt text: `lib/images.json` (+ `public/images`). Product records seed from `lib/content.ts`.
Testimonials, team photos, statistics, address, email and hours were not supplied, so none are shown or invented.
Two gadget images are illustrative Unsplash stock photos (credited, labelled on the page).

## Before launch
Set `NEXT_PUBLIC_SITE_URL`; add GA / Search Console IDs; confirm address/email/hours then add LocalBusiness schema; have the privacy policy and terms reviewed; use a shared rate limiter (e.g. Upstash) on multi-instance hosts.
