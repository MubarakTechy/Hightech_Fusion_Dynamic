-- Hightech Fusion Dynamic: Supabase schema. Run in the Supabase SQL editor.
create extension if not exists pgcrypto;
create table if not exists public.products(slug text primary key,name text not null,category text not null,description text not null,details text[] default '{}',image int,stock text,price numeric,availability text not null default 'enquire' check (availability in ('in_stock','enquire','out_of_stock')),published boolean not null default true,created_at timestamptz default now());
create table if not exists public.testimonials(id uuid primary key default gen_random_uuid(),name text not null,role text,quote text not null,published boolean not null default false,created_at timestamptz default now());
create table if not exists public.submissions(id uuid primary key default gen_random_uuid(),type text not null check (type in ('contact','quotation','gadget')),status text not null default 'new' check (status in ('new','in_progress','quoted','closed')),name text not null,phone text not null,email text,payload jsonb not null default '{}',created_at timestamptz default now());
alter table public.products enable row level security;alter table public.testimonials enable row level security;alter table public.submissions enable row level security;
-- Public (anon) may read only published content. Submissions have NO public policies: they are written/read only by the server with the service role key.
create policy "public read published products" on public.products for select using (published);
create policy "public read published testimonials" on public.testimonials for select using (published);
-- Storage: create a PRIVATE bucket named 'uploads' for customer photos (server uploads with the service role).
-- Admin users: create in Supabase Auth, then set app_metadata {"role":"admin"} (SQL: update auth.users set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}' where email='you@example.com';)
