import { useState } from 'react';
import { ArrowUpRight, RotateCcw, Info, Copy, Check } from 'lucide-react';
import { calculateProfit, reverseSellingPrice, normalizeAmount, MAX_SALE_PRICE, MAX_COST_AMOUNT, type Platform } from '../utils/calculatorMath';
import { resultBreakdown } from '../utils/resultBreakdown';
import PlatformBadge from './PlatformBadge';

export default function CalculatorEngine({ platform, compact = false }: { platform: Platform; compact?: boolean }) {
  const [values, setValues] = useState({ salePrice: 100, itemCost: 35, shipping: 5, packaging: 1, vat: false });
  const [reverse, setReverse] = useState(false);
  const [desired, setDesired] = useState(50);
  const [copyStatus, setCopyStatus] = useState<{ key: string; success: boolean; text: string } | null>(null);
  const price = reverse ? reverseSellingPrice(platform, values, desired) : values.salePrice;
  const result = calculateProfit(platform, { ...values, salePrice: price });
  const money = (n: number) => new Intl.NumberFormat(platform.region === 'UK' ? 'en-GB' : 'en-US', { style: 'currency', currency: platform.currency }).format(n);
  const denominator = Math.max(price, result.costs + result.fees, 1);
  const resultKey = JSON.stringify({ ...values, salePrice: price });
  const copied = copyStatus?.key === resultKey && copyStatus.success;
  const copyResult = async () => {
    const text = resultBreakdown(platform, { ...values, salePrice: price }, window.location.origin + window.location.pathname);
    try { await navigator.clipboard.writeText(text); setCopyStatus({ key: resultKey, success: true, text }); }
    catch { setCopyStatus({ key: resultKey, success: false, text }); }
  };
  const reset = () => { setValues({salePrice:100,itemCost:35,shipping:5,packaging:1,vat:false}); setDesired(50); setReverse(false); setCopyStatus(null); };

  return <section className={`calculator-engine ${compact ? 'compact' : ''}`} aria-label={`${platform.name} profit calculator`}>
    <div className="engine-title"><div><span className="eyebrow">{compact ? 'TRY IT OUT' : `${platform.region} · ${platform.currency}`}</span><h2>{compact ? 'A little math. A lot more clarity.' : 'Calculate your take-home.'}</h2></div><span className="live-badge"><i/>Live calculation</span></div>
    <div className="engine-layout"><div className="engine-inputs">
      <div className="engine-mode"><span className="engine-platform"><PlatformBadge name={platform.name} size={32}/>{platform.name}<small> / {platform.region}</small></span><label className="toggle-label"><input type="checkbox" checked={reverse} onChange={e => setReverse(e.target.checked)}/>Reverse mode</label></div>
      <div className="price-presets" role="group" aria-label="Quick sale price presets">{[25,50,100,250].map(preset => <button type="button" key={preset} aria-pressed={!reverse && values.salePrice === preset} onClick={() => { setReverse(false); setValues({ ...values, salePrice: preset }); }}>{platform.symbol}{preset}</button>)}</div>
      <div className="input-grid">{(['salePrice', 'itemCost', 'shipping', 'packaging'] as const).map(key => <label className="money-field" key={key}><span>{key === 'salePrice' ? (reverse ? 'Desired net profit' : 'Sale price') : key === 'itemCost' ? 'Item cost' : key === 'shipping' ? 'Shipping cost' : 'Packaging cost'}</span><div><span>{platform.symbol}</span><input type="number" min="0" max={key === 'salePrice' && !reverse ? MAX_SALE_PRICE : MAX_COST_AMOUNT} step="0.01" value={key === 'salePrice' && reverse ? desired : values[key]} onChange={e => { const n = normalizeAmount(Number(e.target.value), key === 'salePrice' && !reverse ? MAX_SALE_PRICE : MAX_COST_AMOUNT); if (key === 'salePrice' && reverse) setDesired(n); else setValues({ ...values, [key]: n }); }}/></div></label>)}</div>
      <div className="engine-options">{platform.region === 'UK' && platform.vat && <label className="toggle-label"><input type="checkbox" checked={values.vat} onChange={e => setValues({ ...values, vat: e.target.checked })}/>20% VAT on fees</label>}<button type="button" aria-label="Reset calculator" onClick={reset}><RotateCcw size={16}/></button></div>
      <p className="input-note"><Info size={14}/><span>Shipping is your out-of-pocket cost. Estimates exclude income tax.</span></p><p className="amount-limits">Amounts are rounded to pennies. Sale price limit: {platform.symbol}10 billion; other inputs: {platform.symbol}1 billion.</p>
    </div><div className="engine-results">
      <div className={`net-profit ${result.netProfit < 0 ? 'loss' : ''}`}><div className="profit-topline"><span>{reverse ? 'REQUIRED SELLING PRICE' : 'YOUR NET PROFIT'}</span><ArrowUpRight size={19}/></div><div aria-live="polite" aria-atomic="true"><strong className={`tabular-nums ${!reverse && result.netProfit > 0 ? 'positive' : !reverse && result.netProfit < 0 ? 'negative' : ''}`}>{money(reverse ? price : result.netProfit)}</strong><small>{reverse ? `${money(result.netProfit)} estimated net profit` : 'What stays in your pocket.'}</small></div><button type="button" className="copy-result" onClick={copyResult}>{copied ? <Check size={15}/> : <Copy size={15}/>}<span role="status">{copied ? 'Copied!' : 'Copy Result'}</span></button></div>
      <div className="result-grid"><div><span>Platform fees</span><strong className="fee-value tabular-nums">{money(result.fees)}</strong></div><div><span>Profit margin</span><strong className={`tabular-nums ${result.margin < 0 ? 'negative' : result.margin > 0 ? 'positive' : ''}`}>{result.margin.toFixed(1)}%</strong></div><div><span>Total costs</span><strong className="cost-value tabular-nums">{money(result.costs)}</strong></div><div><span>Return on investment</span><strong className={`tabular-nums ${result.roi !== null && result.roi < 0 ? 'negative' : result.roi !== null && result.roi > 0 ? 'positive' : ''}`}>{result.roi === null ? 'N/A' : `${result.roi.toFixed(1)}%`}</strong></div></div>
      <div className="breakdown-bar" aria-label="Sale price breakdown"><span className="bar-cost" style={{width:`${result.costs / denominator * 100}%`}}/><span className="bar-fee" style={{width:`${result.fees / denominator * 100}%`}}/><span className="bar-profit" style={{width:`${Math.max(0,result.netProfit) / denominator * 100}%`}}/></div><div className="bar-legend"><span><i className="bar-cost"/>Costs</span><span><i className="bar-fee"/>Fees</span><span><i className="bar-profit"/>Profit</span></div>
      {copyStatus?.key === resultKey && !copyStatus.success && <label className="manual-copy"><span role="status">Clipboard access is blocked. Select and copy your breakdown below.</span><textarea readOnly value={copyStatus.text} onFocus={event => event.target.select()} aria-label="Result breakdown for manual copying"/></label>}
    </div></div>
  </section>;
}
