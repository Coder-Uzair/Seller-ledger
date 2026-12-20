import comparisons from '../data/comparisons.json';
import fees from '../data/fees.json';
import type { Platform } from './calculatorMath';

export const comparisonPages = comparisons.map(comparison => ({
  ...comparison,
  platforms: comparison.platforms.map(entry => {
    const platform = fees.find(platform => platform.slug === entry.slug);
    return platform ?? entry as Platform;
  }),
}));
