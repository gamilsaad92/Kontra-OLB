import { Router } from 'express';
import { supa } from '../db';

const r = Router();

r.get('/:bond_id', async (req, res) => {
  const { bond_id } = req.params;
  const { data, error } = await supa
    .from('coupons')
    .select('*')
    .eq('bond_id', bond_id)
    .order('period_start');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default r;
