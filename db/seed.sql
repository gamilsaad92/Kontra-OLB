insert into public.hotels (name, brand, city, pms_type) values
  ('Kontra Downtown', 'Kontra Collection', 'Austin', 'opera'),
  ('Kontra Beach', 'Kontra Collection', 'Miami', 'cloudbeds');

insert into public.portfolios (name) values ('US Core');

insert into public.portfolio_hotels (portfolio_id, hotel_id, weight)
select p.id, h.id, 1 from public.portfolios p, public.hotels h;

insert into public.bonds (code, portfolio_id, issue_date, tenor_years)
select 'OLB-2026-A', id, '2026-01-01', 7 from public.portfolios limit 1;

insert into public.observations (hotel_id, obs_date, occupancy, source, verified)
select h.id, d::date, 0.70 + (random()*0.1 - 0.05), 'manual', true
from public.hotels h,
     generate_series('2026-01-01', '2026-03-31', interval '1 day') as d;
