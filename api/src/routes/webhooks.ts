import { Router } from 'express';
import observations from './observations';

const r = Router();
r.use('/observations', observations);
export default r;
