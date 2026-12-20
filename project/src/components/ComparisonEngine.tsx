import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { calculateProfit, normalizeAmount, MAX_SALE_PRICE, MAX_COST_AMOUNT, type Platform } from '../utils/calculatorMath';
import PlatformBadge from './PlatformBadge';

export default function ComparisonEngine({ platforms }: { platforms: Platform[] }) {
  const [salePrice, setSalePrice] = useState(100);
  const [itemCost, setItemCost] = useState(35);
  const results = platforms.map(platform => calculateProfit(platform, { salePrice, itemCost, shipping: 0, packaging: 0, vat: false }));
  const cents = results.map(result => Math.round(result.netProfit * 100));
  const best = Math.max(...cents);
  const tied = cents.every(value => value === best);
  const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  return <section className="calculator-engine comparison-engine" aria-label="Side-by-side profit comparison">
    <div className="engine-title"><div><span className="eyebrow">ONE SALE. TWO PLATFORMS.</span><h2>Which platform keeps more?</h2></div><button className="comparison-reset" aria-label="Reset comparison" onClick={() => { setSalePrice(100); setItemCost(35); }}><RotateCcw size={18}/></button></div>
    <div className="input-grid comparison-inputs">{[{ label: 'Sale price', value: salePrice, update: setSalePrice }, { label: 'Item cost', value: itemCost, update: setItemCost }].map(field => <label className="money-field" key={field.label}><span>{field.label}</span><div><span>$</span><input type="number" min="0" max={field.label === 'Sale price' ? MAX_SALE_PRICE : MAX_COST_AMOUNT} step="0.01" value={field.value} onChange={event => { field.update(normalizeAmount(Number(event.target.value), field.label === 'Sale price' ? MAX_SALE_PRICE : MAX_COST_AMOUNT)); }}/></div></label>)}</div>
    <div className="comparison-results" aria-live="polite">{platforms.map((platform, index) => <article key={platform.slug} className={`comparison-result ${!tied && cents[index] === best ? 'comparison-winner' : ''}`}><div className="comparison-result-heading"><div className="comparison-result-title"><PlatformBadge name={platform.name} size={36}/><h3>{platform.name}</h3></div>{!tied && cents[index] === best && <span className="winner-badge"><Check size={14}/>Best Platform</span>}</div><p className="comparison-rate">{platform.feeLabel}</p><div className={`net-profit ${results[index].netProfit < 0 ? 'loss' : ''}`}><span>NET PROFIT</span><strong className={`tabular-nums ${results[index].netProfit < 0 ? 'negative' : results[index].netProfit > 0 ? 'positive' : ''}`}>{money(results[index].netProfit)}</strong><small>Estimated take-home after item cost</small></div><div className="result-grid"><div><span>Platform fees</span><strong className="fee-value tabular-nums">{money(results[index].fees)}</strong></div><div><span>Profit margin</span><strong className={results[index].margin < 0 ? 'negative' : results[index].margin > 0 ? 'positive' : ''}>{results[index].margin.toFixed(1)}%</strong></div></div></article>)}</div>
    <p className="comparison-summary" role="status">{tied ? 'Both platforms have the same estimated net profit to the nearest cent.' : `${platforms[cents.indexOf(best)].name} leaves you with ${money((best - Math.min(...cents)) / 100)} more per sale under these fee assumptions.`}</p>
    <p className="amount-limits">Amounts use two decimals. Sale price limit: $10 billion; item cost limit: $1 billion.</p><p className="input-note">Fee-only comparison at the same selling price. Shipping, packaging, taxes, promotions and audience differences are excluded. The badge indicates higher net profit, not an overall marketplace recommendation.</p>
  </section>;
}
