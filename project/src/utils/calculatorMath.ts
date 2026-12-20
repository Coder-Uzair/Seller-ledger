export interface Platform {
  slug: string; name: string; region: string; currency: string; symbol: string;
  rate: number; processing: number; fixed: number; listing?: number; vat: boolean;
  color: string; description: string; label: string; feeLabel: string;
}
export interface Inputs { salePrice: number; itemCost: number; shipping: number; packaging: number; vat: boolean }

export const MAX_COST_AMOUNT = 1_000_000_000;
export const MAX_SALE_PRICE = 10_000_000_000;

export function normalizeAmount(value: number, maximum = MAX_COST_AMOUNT) {
  if (Number.isNaN(value) || value <= 0) return 0;
  if (!Number.isFinite(value)) return value === Infinity ? maximum : 0;
  return Math.round(Math.min(value, maximum) * 100) / 100;
}

export function calculateProfit(platform: Platform, input: Inputs) {
  const price = normalizeAmount(input.salePrice, MAX_SALE_PRICE);
  const costs = normalizeAmount(input.itemCost) + normalizeAmount(input.shipping) + normalizeAmount(input.packaging);
  const feeMultiplier = platform.region === 'UK' && platform.vat && input.vat ? 1.2 : 1;
  const fees = (price * (platform.rate + platform.processing) + platform.fixed + (platform.listing ?? 0)) * feeMultiplier;
  const netProfit = price - costs - fees;
  return { fees, costs, netProfit, margin: price > 0 ? netProfit / price * 100 : 0, roi: costs > 0 ? netProfit / costs * 100 : null };
}

export function reverseSellingPrice(platform: Platform, input: Omit<Inputs, 'salePrice'>, desiredProfit: number) {
  const multiplier = platform.region === 'UK' && platform.vat && input.vat ? 1.2 : 1;
  const costs = normalizeAmount(input.itemCost) + normalizeAmount(input.shipping) + normalizeAmount(input.packaging);
  const price = (normalizeAmount(desiredProfit) + costs + (platform.fixed + (platform.listing ?? 0)) * multiplier) / (1 - (platform.rate + platform.processing) * multiplier);
  const rounded = Math.ceil((price - 1e-9) * 100) / 100;
  return Math.min(MAX_SALE_PRICE, Math.max(0, rounded));
}
