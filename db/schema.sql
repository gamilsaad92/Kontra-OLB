-- Core hotel objects
create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text,
  city text,
  pms_type text,
  created_at timestamptz default now()
);

create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

create table if not exists public.portfolio_hotels (
  portfolio_id uuid references public.portfolios(id) on delete cascade,
  hotel_id uuid references public.hotels(id) on delete cascade,
  weight numeric not null check (weight >= 0),
  primary key (portfolio_id, hotel_id)
);

create table if not exists public.bonds (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  portfolio_id uuid references public.portfolios(id) on delete restrict,
  issue_date date not null,
  tenor_years int not null,
  par numeric not null default 1000,
  base_rate numeric not null default 0.03,
  multiplier numeric not null default 0.10,
  floor numeric not null default 0.01,
  cap numeric not null default 0.07,
  baseline numeric not null default 0.60,
  status text not null default 'active',
  created_at timestamptz default now()
);

create table if not exists public.observations (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references public.hotels(id) on delete cascade,
  obs_date date not null,
  occupancy numeric not null check (occupancy between 0 and 1),
  source text not null,
  verified boolean default false,
  created_at timestamptz default now(),
  unique (hotel_id, obs_date, source)
);
create index if not exists observations_hotel_date_idx on public.observations(hotel_id, obs_date);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  bond_id uuid references public.bonds(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  occupancy numeric not null,
  coupon_rate numeric not null,
  amount numeric not null,
  status text not null default 'calculated',
  calculated_at timestamptz default now(),
  unique (bond_id, period_start, period_end)
);

create table if not exists public.investors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  created_at timestamptz default now()
);

create table if not exists public.holdings (
  id uuid primary key default gen_random_uuid(),
  investor_id uuid references public.investors(id) on delete cascade,
  bond_id uuid references public.bonds(id) on delete cascade,
  units numeric not null,
  created_at timestamptz default now(),
  unique (investor_id, bond_id)
);

create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  coupon_id uuid references public.coupons(id) on delete cascade,
  investor_id uuid references public.investors(id) on delete cascade,
  amount numeric not null,
  status text not null default 'scheduled',
  paid_at timestamptz
);

create table if not exists public.reserves (
  id uuid primary key default gen_random_uuid(),
  bond_id uuid references public.bonds(id) on delete cascade,
  kind text not null,
  balance numeric not null default 0,
  updated_at timestamptz default now(),
  unique (bond_id, kind)
);

create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  label text,
  key text unique not null,
  scopes text[] default '{"ingest:observations"}',
  created_at timestamptz default now()
);

create or replace view public.portfolio_monthly_occupancy as
with m as (
  select hotel_id, date_trunc('month', obs_date)::date as month,
         avg(occupancy) as occ
  from public.observations
  where verified is true
  group by 1,2
)
select p.id as portfolio_id, m.month,
       sum(m.occ * ph.weight) / nullif(sum(ph.weight),0) as weighted_occ
from m
join public.portfolio_hotels ph on ph.hotel_id = m.hotel_id
join public.portfolios p on p.id = ph.portfolio_id
group by 1,2;
