create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  role text check (char_length(role) <= 100),
  body text not null check (char_length(body) between 30 and 1000),
  linkedin_url text check (linkedin_url ~ '^https://([a-z]{2,3}\.)?linkedin\.com/in/[A-Za-z0-9_%-]+/?$'),
  lang text not null default 'en' check (lang in ('en', 'it', 'es')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create index reviews_approved_created_at_idx on public.reviews (created_at desc) where approved;

alter table public.reviews enable row level security;

revoke all on public.reviews from anon, authenticated;
grant select (id, name, role, body, linkedin_url, created_at) on public.reviews to anon, authenticated;
grant insert (name, role, body, linkedin_url, lang) on public.reviews to anon, authenticated;

create policy "Approved reviews are public"
  on public.reviews for select
  to anon, authenticated
  using (approved);

create policy "Anyone can submit a review for moderation"
  on public.reviews for insert
  to anon, authenticated
  with check (not approved);
