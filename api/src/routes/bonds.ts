import { Router } from 'express';
import { supa } from '../db';
import { couponRate, couponAmount } from '../utils/calc';
import { env } from '../env';

const r = Router();

r.get('/', async (_req, res) => {
  const { data, error } = await supa.from('bonds').select('*, portfolios(name)');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

r.post('/', async (req, res) => {
  const body = req.body ?? {};
  const { data, error } = await supa.from('bonds').insert({
    code: body.code,
    portfolio_id: body.portfolio_id,
    issue_date: body.issue_date,
    tenor_years: body.tenor_years ?? 7,
    par: body.par ?? 1000,
    base_rate: body.base_rate ?? env.BASE_RATE,
    multiplier: body.multiplier ?? env.MULTIPLIER,
    floor: body.floor ?? env.FLOOR,
    cap: body.cap ?? env.CAP,
    baseline: body.baseline ?? env.BASELINE,
  }).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

r.post('/:id/calc-quarter', async (req, res) => {
  const { id } = req.params;
  const { period_start, period_end } = req.body;

  const { data: bond, error: e1 } = await supa
    .from('bonds').select('*').eq('id', id).single();
  if (e1 || !bond) return res.status(404).json({ error: 'bond not found' });

  const { data: occRows, error: e2 } = await supa
    .from('portfolio_monthly_occupancy')
    .select('weighted_occ, month')
    .eq('portfolio_id', bond.portfolio_id)
    .gte('month', period_start)
    .lte('month', period_end);
  if (e2) return res.status(500).json({ error: e2.message });

  const months = occRows?.length ?? 0;
  const avgOcc = months ? (occRows!.reduce((s, r) => s + Number(r.weighted_occ), 0) / months) : bond.baseline;
  const rate = couponRate(avgOcc, {
    base: bond.base_rate, multiplier: bond.multiplier, floor: bond.floor, cap: bond.cap, baseline: bond.baseline
  });
  const amount = couponAmount(bond.par, rate, 0.25);

  const { data: coupon, error: e3 } = await supa.from('coupons').insert({
    bond_id: id,
    period_start,
    period_end,
    occupancy: avgOcc,
    coupon_rate: rate,
    amount,
  }).select().single();

  if (e3) return res.status(400).json({ error: e3.message });
  res.json({ coupon });
});

export default r;
