import { portfolio } from '../data/portfolio';

const ITEMS = portfolio.marquee || [
  'Dynamics 365 BC',
  'Point of Sale',
  'Power BI',
  'Chart of Accounts',
];

function MarqueeStrip() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-line bg-ink-soft/80 py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee-track gap-7 px-4">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display shrink-0 text-[11px] font-semibold tracking-wide text-fog/75 md:text-xs"
          >
            {item}
            <span className="ml-7 text-accent-bright/70">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
