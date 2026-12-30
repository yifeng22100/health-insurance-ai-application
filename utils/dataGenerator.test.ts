import { describe, it, expect } from 'vitest';
import { generateDataset } from './dataGenerator';

describe('generateDataset', () => {
  it('generates the requested number of records', () => {
    const data = generateDataset(250);
    expect(data).toHaveLength(250);
  });

  it('defaults to 1000 records when no count is given', () => {
    const data = generateDataset();
    expect(data).toHaveLength(1000);
  });

  it('assigns sequential unique ids starting at 1', () => {
    const data = generateDataset(50);
    expect(data.map(d => d.id)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
  });

  it('keeps every record inside its documented value ranges', () => {
    const data = generateDataset(300);
    for (const record of data) {
      expect(record.age).toBeGreaterThanOrEqual(18);
      expect(record.age).toBeLessThanOrEqual(77);
      expect(['Male', 'Female']).toContain(record.gender);
      expect(['Yes', 'No']).toContain(record.smoker);
      expect(['Northeast', 'Northwest', 'Southeast', 'Southwest']).toContain(record.region);
      expect(['Low', 'High']).toContain(record.riskCategory);
      expect(record.oxygenSaturation).toBeGreaterThanOrEqual(94);
      expect(record.oxygenSaturation).toBeLessThanOrEqual(100);
      expect(record.annualPremium).toBeGreaterThan(0);
      expect(record.coverageAmount).toBeGreaterThanOrEqual(50000);
      expect(record.coverageAmount).toBeLessThan(550000);
    }
  });

  it('prices smokers higher than non-smokers, all else typical', () => {
    // basePremium *= 2.5 for smokers, so the overall average should reflect that gap
    // even though individual records vary with other correlated factors.
    const data = generateDataset(2000);
    const smokerAvg = average(data.filter(d => d.smoker === 'Yes').map(d => d.annualPremium));
    const nonSmokerAvg = average(data.filter(d => d.smoker === 'No').map(d => d.annualPremium));
    expect(smokerAvg).toBeGreaterThan(nonSmokerAvg);
  });
});

function average(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}
