import 'dotenv/config';

export const env = {
  PORT: Number(process.env.PORT ?? 8787),
  SUPABASE_URL: process.env.SUPABASE_URL!,
  SUPABASE_SERVICE_ROLE: process.env.SUPABASE_SERVICE_ROLE!,
  JWT_SECRET: process.env.JWT_SECRET ?? 'dev',
  BASE_RATE: Number(process.env.BASE_RATE ?? 0.03),
  MULTIPLIER: Number(process.env.COUPON_MULTIPLIER ?? 0.10),
  FLOOR: Number(process.env.COUPON_FLOOR ?? 0.01),
  CAP: Number(process.env.COUPON_CAP ?? 0.07),
  BASELINE: Number(process.env.OBS_DEFAULT_BASELINE ?? 0.60),
};
