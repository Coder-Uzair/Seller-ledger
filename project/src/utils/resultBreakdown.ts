import { calculateProfit, type Platform, type Inputs } from './calculatorMath';

export function resultBreakdown(platform: Platform, input: Inputs, siteUrl: string) {
  const result = calculateProfit(platform, input);
  const money = (value: number) => new Intl.NumberFormat(platform.region === 'UK' ? 'en-GB' : 'en-US', { style: 'currency', currency: platform.currency }).format(value);
  return [
    `SellerLedger — ${platform.name} ${platform.region}`,
    `Sale Price: ${money(input.salePrice)}`,
    `Item Cost: ${money(input.itemCost)}`,
    `Shipping: ${money(input.shipping)}`,
    `Packaging: ${money(input.packaging)}`,
    `Fees${platform.vat && input.vat ? ' (including 20% VAT)' : ''}: ${money(result.fees)}`,
    `Net Profit: ${money(result.netProfit)}`,
    `Margin: ${result.margin.toFixed(1)}%`,
    `ROI: ${result.roi === null ? 'N/A (no invested costs)' : `${result.roi.toFixed(1)}%`}`,
    'Estimate only. Verify your marketplace fees.',
    siteUrl,
  ].join('\n');
}
