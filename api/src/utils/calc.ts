export type CouponParams = {
  base: number;
  multiplier: number;
  floor: number;
  cap: number;
  baseline: number;
};

export function couponRate(occupancy: number, p: CouponParams) {
  const raw = p.base + (occupancy - p.baseline) * p.multiplier;
  return Math.min(p.cap, Math.max(p.floor, raw));
}

export function couponAmount(par: number, rate: number, periodFraction = 0.25) {
  return par * rate * periodFraction;
}
