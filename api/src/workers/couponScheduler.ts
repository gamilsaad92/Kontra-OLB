import { addMonths, startOfQuarter, endOfQuarter } from 'date-fns';
import { supa } from '../db';
import { couponRate, couponAmount } from '../utils/calc';

export async function runQuarterClose(today = new Date()) {
  const qStart = startOfQuarter(addMonths(today, -1));
  const qEnd = endOfQuarter(addMonths(today, -1));
  const { data: bonds } = await supa.from('bonds').select('*').eq('status', 'active');
  if (!bonds?.length) return;

  for (const b of bonds) {
    const { data: occRows } = await supa
      .from('portfolio_monthly_occupancy')
      .select('weighted_occ, month')
      .eq('portfolio_id', b.portfolio_id)
      .gte('month', qStart)
      .lte('month', qEnd);

    const months = occRows?.length ?? 0;
    const avgOcc = months ? occRows!.reduce((s, r) => s + Number(r.weighted_occ), 0) / months : b.baseline;
    const rate = couponRate(avgOcc, { base: b.base_rate, multiplier: b.multiplier, floor: b.floor, cap: b.cap, baseline: b.baseline });
    const amount = couponAmount(b.par, rate, 0.25);

    await supa.from('coupons').upsert({
      bond_id: b.id,
      period_start: qStart,
      period_end: qEnd,
      occupancy: avgOcc,
      coupon_rate: rate,
      amount,
      status: 'calculated',
    }, { onConflict: 'bond_id,period_start,period_end' });
  }
}
