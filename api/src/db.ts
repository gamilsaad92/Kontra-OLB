import { createClient } from '@supabase/supabase-js';
import { env } from './env';

export const supa = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE, {
  auth: { persistSession: false },
});
