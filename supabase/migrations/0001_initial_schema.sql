-- Feria Hola Chao — Esquema Inicial Supabase (Fase 0)
-- Incluye Row Level Security (RLS) para separar lectura pública y gestión de equipo admin.

create extension if not exists "pgcrypto";

-- 1. Ediciones de la feria (Concepción / Santiago, 2009–presente)
create table if not exists public.editions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  city text not null check (city in ('Concepción', 'Santiago', 'Otra')),
  venue text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_current boolean not null default false,
  applications_open boolean not null default false,
  poster_cloudinary_id text,
  summary text,
  created_at timestamptz not null default now()
);

-- 2. Expositores y artistas confirmados por edición
create table if not exists public.exhibitors (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  name text not null,
  category text not null check (category in ('ilustracion', 'diseno', 'manufactura', 'editorial', 'musica', 'otro')),
  instagram_handle text,
  image_cloudinary_id text,
  bio text,
  created_at timestamptz not null default now()
);

-- 3. Postulaciones de expositores (escritura pública controlada, lectura solo admin)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid not null references public.editions(id) on delete cascade,
  brand_name text not null,
  contact_name text not null,
  email text not null,
  city text not null,
  category text not null,
  instagram_handle text not null,
  portfolio_url text,
  description text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'waitlist')),
  created_at timestamptz not null default now()
);

-- 4. Archivo histórico (fotos, afiches y registros desde 2009)
create table if not exists public.archive_items (
  id uuid primary key default gen_random_uuid(),
  edition_id uuid references public.editions(id) on delete set null,
  year int not null check (year >= 2009 and year <= 2100),
  city text not null check (city in ('Concepción', 'Santiago', 'Otra')),
  title text not null,
  cloudinary_public_id text not null,
  alt_text text not null,
  credits text,
  created_at timestamptz not null default now()
);

-- Habilitar RLS
alter table public.editions enable row level security;
alter table public.exhibitors enable row level security;
alter table public.applications enable row level security;
alter table public.archive_items enable row level security;

-- Políticas de lectura pública
create policy "Public read editions" on public.editions for select using (true);
create policy "Public read exhibitors" on public.exhibitors for select using (true);
create policy "Public read archive" on public.archive_items for select using (true);

-- Políticas para postulaciones: cualquiera puede postular si la edición está abierta; solo autenticados (admin) leen/actualizan
create policy "Public insert applications" on public.applications
  for insert with check (
    exists (
      select 1 from public.editions e
      where e.id = edition_id and e.applications_open = true
    )
  );

create policy "Admin manage editions" on public.editions
  for all to authenticated using (true) with check (true);

create policy "Admin manage exhibitors" on public.exhibitors
  for all to authenticated using (true) with check (true);

create policy "Admin manage applications" on public.applications
  for all to authenticated using (true) with check (true);

create policy "Admin manage archive" on public.archive_items
  for all to authenticated using (true) with check (true);
