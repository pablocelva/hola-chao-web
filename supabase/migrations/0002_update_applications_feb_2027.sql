-- Migración 0002: Alinear tabla public.applications con Bases oficiales 13 y 14 de Febrero 2027

alter table public.applications
  add column if not exists participation_mode text not null default 'solito'
    check (participation_mode in ('solito', 'colectivo')),
  add column if not exists phone text not null default '',
  add column if not exists project_links text not null default '',
  add column if not exists work_images text[] not null default '{}',
  add column if not exists accepted_bases boolean not null default false;
