import { MARQUEE_ITEMS } from '../data/siteData';

export default function Marquee() {
  const renderGroup = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-6 pr-6 font-heading text-sm font-bold uppercase tracking-wider text-slate-500"
        >
          {item}
          <i className="inline-block h-2 w-2 rounded-full bg-brand-gradient" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-wrapper overflow-hidden border-b border-slate-200/80 bg-white py-5"
      aria-label="Our services and professional affiliations"
    >
      <div className="flex w-max animate-marquee">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
