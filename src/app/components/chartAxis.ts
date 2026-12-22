/**
 * Soft maximum for a chart's value axis: the largest value plus `pad` (8% by
 * default) so the tallest bar has headroom. Returns undefined when there is no
 * positive value, so the axis stays automatic.
 */
export function getPaddedMax(values: number[], pad = 0.08): number | undefined {
  let largest = -Infinity;
  for (const v of values) {
    if (Number.isFinite(v) && v > largest) largest = v;
  }
  return largest > 0 ? largest * (1 + pad) : undefined;
}
