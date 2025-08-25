import { Router } from 'express';
import { supa } from '../db';
import { requireApiKey } from '../auth';

const r = Router();

r.post('/', requireApiKey, async (req, res) => {
  const body = req.body ?? {};
  const rows = Array.isArray(body) ? body : [body];
  const insert = rows.map((x) => ({
    hotel_id: x.hotel_id,
    obs_date: x.obs_date,
    occupancy: x.occupancy,
    source: x.source ?? 'pms',
    verified: !!x.verified,
  }));

  const { data, error } = await supa.from('observations').insert(insert).select();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json({ inserted: data?.length ?? 0 });
});

export default r;
