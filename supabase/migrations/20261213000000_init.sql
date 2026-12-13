create table public.profile (
  owner_id uuid primary key default auth.uid() references auth.users on delete cascade,
  shop_name text not null default 'Lotus Boutique',
  owner_name text not null default '',
  phone text not null default '',
  upi_id text not null default ''
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null check (length(trim(name)) > 0),
  phone text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  unique (id, owner_id)
);

create table public.measurements (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  customer_id uuid not null,
  values_in jsonb not null,
  created_at timestamptz not null default now(),
  foreign key (customer_id, owner_id) references public.customers (id, owner_id) on delete cascade
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid(),
  customer_id uuid not null,
  number bigint generated always as identity,
  items jsonb not null,
  discount integer not null default 0 check (discount >= 0),
  advance integer not null default 0 check (advance >= 0),
  upi_id text not null,
  created_at timestamptz not null default now(),
  foreign key (customer_id, owner_id) references public.customers (id, owner_id)
);

create table public.designs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  image_path text not null,
  price integer not null check (price >= 0),
  created_at timestamptz not null default now()
);

do $$
declare t text;
begin
  foreach t in array array['profile','customers','measurements','invoices','designs'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy own_rows on public.%I for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid())', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
