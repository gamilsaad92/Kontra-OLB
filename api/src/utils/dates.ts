import { startOfQuarter, endOfQuarter } from 'date-fns';

export function quarterBounds(d: Date) {
  return { start: startOfQuarter(d), end: endOfQuarter(d) };
}
