import { Router } from 'express';
import { supa } from '../db';

const r = Router();

r.get('/', async (_req, res) => {
  const { data, error } = await supa.from('investors').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

r.post('/', async (req, res) => {
  const { data, error } = await supa
    .from('investors').insert({ name: req.body.name, email: req.body.email }).select().single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

export default r;
