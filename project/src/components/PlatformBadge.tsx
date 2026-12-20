const brands: Record<string, { background: string; foreground: string; mark: string; serif?: boolean }> = {
  Whatnot: { background: '#FFD600', foreground: '#09090B', mark: '' },
  'TikTok Shop': { background: '#09090B', foreground: '#FAFAFA', mark: '' },
  Depop: { background: '#FF2300', foreground: '#FFFFFF', mark: 'd' },
  'Vinted Pro': { background: '#09B1BA', foreground: '#071C1D', mark: 'V', serif: true },
  Mercari: { background: '#5145CD', foreground: '#FFFFFF', mark: 'M' },
  Grailed: { background: '#FAFAFA', foreground: '#09090B', mark: 'G' },
  StockX: { background: '#006340', foreground: '#FFFFFF', mark: 'X' },
  Etsy: { background: '#F1641E', foreground: '#201006', mark: 'E', serif: true },
  Poshmark: { background: '#7F0353', foreground: '#FFFFFF', mark: 'P' },
  eBay: { background: '#112E54', foreground: '#FAFAFA', mark: 'eBay' },
  GOAT: { background: '#111111', foreground: '#FAFAFA', mark: 'GOAT' },
  Shopify: { background: '#95BF47', foreground: '#0B1306', mark: 'S' },
  PayPal: { background: '#003087', foreground: '#FFFFFF', mark: 'PP' },
};

export default function PlatformBadge({ name, size = 44 }: { name: string; size?: number }) {
  const brand = brands[name] ?? { background: '#27272A', foreground: '#FAFAFA', mark: name.slice(0, 1).toUpperCase() };
  const fontSize = brand.mark.length >= 4 ? '14' : brand.mark.length === 2 ? '22' : '31';
  const yPos = name === 'Depop' ? '35' : brand.mark.length >= 4 ? '29' : brand.mark.length === 2 ? '32' : '33';
  return <svg className="platform-badge" width={size} height={size} viewBox="0 0 48 48" role="img" aria-label={`${name} brand badge`}>
    <rect x=".5" y=".5" width="47" height="47" rx="11" fill={brand.background} stroke="rgba(255,255,255,.14)"/>
    {name === 'Whatnot' ? <path d="M28 7 12 26h10l-2 15 16-22H26z" fill={brand.foreground}/>
      : name === 'TikTok Shop' ? <g><path d="M26 10v21a7 7 0 1 1-6-7v5a2 2 0 1 0 1 2V10h5c1 5 4 7 9 7v5c-4 0-7-2-9-4" fill="#25F4EE" transform="translate(-1.5 1)"/><path d="M26 10v21a7 7 0 1 1-6-7v5a2 2 0 1 0 1 2V10h5c1 5 4 7 9 7v5c-4 0-7-2-9-4" fill="#FE2C55" transform="translate(1.5 0)"/><path d="M26 10v21a7 7 0 1 1-6-7v5a2 2 0 1 0 1 2V10h5c1 5 4 7 9 7v5c-4 0-7-2-9-4" fill="#FAFAFA"/></g>
      : <text x="24" y={yPos} textAnchor="middle" fill={brand.foreground} fontFamily={brand.serif ? 'Georgia, serif' : 'Arial, sans-serif'} fontWeight={brand.mark.length >= 4 ? '600' : '700'} fontSize={fontSize} letterSpacing={brand.mark.length >= 4 ? '-0.5' : '-.5'}>{brand.mark}</text>}
  </svg>;
}
