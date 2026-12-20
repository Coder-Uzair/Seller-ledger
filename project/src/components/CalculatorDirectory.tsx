import { useEffect, useRef, useState } from 'react';
import { Search, ArrowUpRight, SlidersHorizontal, ShoppingBag } from 'lucide-react';
import fees from '../data/fees.json';
import PlatformBadge from './PlatformBadge';
export default function CalculatorDirectory() {
  const [region, setRegion] = useState('All');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchRef.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const platforms = fees.filter(p => (region === 'All' || p.region === region) && `${p.name} ${p.region} ${p.label}`.toLowerCase().includes(query.toLowerCase()));
  return <section id="calculators" className="directory container"><div className="section-heading"><div><span className="eyebrow">YOUR PLATFORM. YOUR NUMBERS.</span><h2>Find your profit calculator</h2><p>Pick where you sell. We’ll take care of the math.</p></div><span className="count-badge">{fees.length} calculators <span>and counting</span></span></div><div className="directory-tools"><div className="region-tabs" aria-label="Filter by region">{['All','US','UK'].map(r => <button key={r} className={region === r ? 'active' : ''} onClick={() => setRegion(r)} aria-pressed={region === r}>{r === 'All' ? 'All platforms' : r === 'US' ? 'United States' : 'United Kingdom'}{r !== 'All' && <span className="region-mini">{r}</span>}</button>)}</div><label className="search-field"><Search size={18}/><input ref={searchRef} type="search" placeholder="Search a platform…" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search calculators"/><span>⌘ K</span></label></div><div className="platform-grid">{platforms.map(p => <a className="platform-card" href={`/calculators/${p.slug}/`} key={p.slug}><div className="platform-top"><PlatformBadge name={p.name}/><span className="country-pill">{p.region} <span>· {p.currency}</span></span></div><div className="platform-name"><h3>{p.name}</h3><span className="platform-type">{p.label}</span></div><p>{p.description}</p><div className="fee-line"><SlidersHorizontal size={13}/>{p.feeLabel}</div><div className="platform-bottom"><span>Calculate my profit</span><ArrowUpRight size={19}/></div></a>)}<div className="coming-card"><span className="coming-icon"><ShoppingBag size={24}/></span><h3>Your next marketplace?</h3><p>More platforms are on the way.<br/>Tell us where you sell.</p><a href="/contact">Request a calculator <ArrowUpRight size={16}/></a></div></div>{platforms.length === 0 && <p className="empty-results">No matching platforms. Try a different name or region.</p>}<div className="directory-note"><span className="small-dot"/>Transparent fees. No sign-ups. Always free.<span>Fee assumptions updated for 2026</span></div></section>;
}
