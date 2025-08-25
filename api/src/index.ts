import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pino from 'pino';
import { env } from './env';
import bonds from './routes/bonds';
import coupons from './routes/coupons';
import investors from './routes/investors';
import webhook from './routes/webhooks';

const app = express();
const log = pino();

app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.use('/bonds', bonds);
app.use('/coupons', coupons);
app.use('/investors', investors);
app.use('/webhook', webhook);

app.listen(env.PORT, () => log.info(`API listening on :${env.PORT}`));
