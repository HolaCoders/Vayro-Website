create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade not null, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());
create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create table public.admin_emails (email text primary key);
grant all on public.admin_emails to service_role;
alter table public.admin_emails enable row level security;
insert into public.admin_emails values ('trabajopersonal460@gmail.com');

create or replace function public.assign_admin_role() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.admin_emails where lower(email) = lower(new.email)) then
    insert into public.user_roles(user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end $$;
create trigger on_auth_user_admin after insert on auth.users for each row execute function public.assign_admin_role();

create table public.case_studies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  kind text not null default 'simulation' check (kind in ('real','simulation')),
  category text not null default '',
  services text not null default '',
  description text not null default '',
  results text[] not null default '{}',
  image_url text not null default '',
  pdf_url text,
  sort_order int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
grant select on public.case_studies to anon, authenticated;
grant insert, update, delete on public.case_studies to authenticated;
grant all on public.case_studies to service_role;
alter table public.case_studies enable row level security;
create policy "Public reads published" on public.case_studies for select to anon, authenticated using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins insert" on public.case_studies for insert to authenticated with check (public.has_role(auth.uid(),'admin'));
create policy "Admins update" on public.case_studies for update to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "Admins delete" on public.case_studies for delete to authenticated using (public.has_role(auth.uid(),'admin'));

insert into public.case_studies (title,kind,category,services,description,image_url,pdf_url,sort_order) values
('ANAIS Clothing Co. · Manual de marca','real','Branding','Identidad visual · Brand kit','Manual de marca con logo, paleta, tipografías y aplicaciones para mantener una imagen consistente.','/__l5e/assets-v1/024435e8-6bb9-433a-9f04-8b1b23dcee40/anais_portada.jpg','/__l5e/assets-v1/37c0da8f-4956-44f8-bc1f-15557896d4d3/anais_manual_marca.pdf',1),
('Borcelle Café · Guía de marca','real','Branding','Identidad visual · Guía de marca','Guía de identidad con introducción de marca, uso del logo, colores y estilo visual.','/__l5e/assets-v1/1c14633c-12d9-4eff-8640-dbe2fbd7973c/borcelle_portada.jpg','/__l5e/assets-v1/e0b347c4-697a-4384-a8fb-0cdb56e9f841/borcelle_manual_marca.pdf',2),
('Frooting Coctelería de Autor · Manual de marca','real','Branding','Logo · Variantes · Aplicaciones','Manual con logo y variantes, ilustraciones, estilo fotográfico y aplicaciones de la marca.','/__l5e/assets-v1/89e5a0c3-1c25-4cca-8b09-ad1f11d1db7b/frooting_portada.jpg','/__l5e/assets-v1/5f0fa6b5-1ff8-43ea-bcf5-3e7fa900bf78/frooting_manual_marca.pdf',3),
('Captación para una villa residencial','simulation','Inmobiliario','Campaña · Landing page · Prospectos','Simulación de una estructura de captación para una propiedad residencial: campaña inicial, página de interés y organización de las consultas para el equipo comercial.','/__l5e/assets-v1/3a1ec8f1-132a-46b6-8a8f-6c26e9f56406/case_vayro-studio.jpg',null,4),
('Lanzamiento de un proyecto inmobiliario','simulation','Inmobiliario','Auditoría · Estrategia · Adquisición','Simulación de un lanzamiento: diagnóstico del proyecto, definición de audiencia y diseño del recorrido desde el anuncio hasta el registro de un comprador potencial.','/__l5e/assets-v1/ac764ad9-dac9-447e-9262-57f650b65896/case_hero.jpg',null,5);