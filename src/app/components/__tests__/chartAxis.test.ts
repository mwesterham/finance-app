import { getPaddedMax } from "../chartAxis";

describe("getPaddedMax", () => {
  it("adds 8% headroom above the largest value by default", () => {
    expect(getPaddedMax([10, 250, 40])).toBeCloseTo(270);
  });

  it("scales with the data instead of using a fixed number", () => {
    expect(getPaddedMax([1000])).toBeCloseTo(1080);
    expect(getPaddedMax([5])).toBeCloseTo(5.4);
  });

  it("honours a custom pad", () => {
    expect(getPaddedMax([100], 0.05)).toBeCloseTo(105);
  });

  it("returns undefined for empty data", () => {
    expect(getPaddedMax([])).toBeUndefined();
  });

  it("returns undefined for all-zero data", () => {
    expect(getPaddedMax([0, 0])).toBeUndefined();
  });

  it("returns undefined for all-negative data", () => {
    expect(getPaddedMax([-5, -1])).toBeUndefined();
  });

  it("ignores negatives and non-finite values when a positive exists", () => {
    expect(getPaddedMax([-50, NaN, 100, Infinity])).toBeCloseTo(108);
  });
});
