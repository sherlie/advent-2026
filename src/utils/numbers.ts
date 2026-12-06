export function round(num: number, precision: number): number {
  const mult = Math.pow(10, precision);

  return Math.round(num * mult) / mult;
}
