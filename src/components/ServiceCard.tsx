import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../types';
import IconBadge from './ui/IconBadge';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceValue: string) => void;
}

const LAYOUT_CLASSES: Record<ServiceItem['layout'], string> = {
  'wide-7': 'md:col-span-12 lg:col-span-7',
  'wide-5': 'md:col-span-12 lg:col-span-5',
  third: 'md:col-span-6 lg:col-span-4',
  'featured-7': 'md:col-span-12 lg:col-span-7 md:grid md:grid-cols-12',
};

export default function ServiceCard({ service, onSelectService }: ServiceCardProps) {
  const isGreen = service.theme === 'green';
  const isFeatured = service.layout === 'featured-7';

  const linkButton = (
    <button
      type="button"
      onClick={() => onSelectService(service.formValue)}
      className={`group inline-flex items-center gap-2 self-start bg-transparent p-0 font-heading text-sm font-bold transition ${
        isGreen ? 'text-brandgreen-700' : 'text-brandblue-700'
      }`}
    >
      {service.ctaLabel}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );

  if (isFeatured) {
    return (
      <article
        className={`group relative overflow-hidden rounded-[28px] border border-brandgreen-500/10 bg-white shadow-soft transition duration-300 hover:shadow-card ${LAYOUT_CLASSES[service.layout]}`}
      >
        <div className="relative z-10 flex flex-col justify-between bg-[linear-gradient(135deg,#f3fbf7_0%,#ffffff_85%)] p-7 sm:p-8 lg:p-9 md:col-span-7">
          <div>
            <div className="mb-6 flex items-center justify-between md:pr-3">
              <IconBadge icon={service.icon} variant="service-green" />
              <span className="font-heading text-xs font-extrabold tracking-widest text-slate-400">{service.badge}</span>
            </div>
            <h3 className="mb-3 font-heading text-2xl font-bold leading-snug tracking-tight text-navy-900">
              {service.title}
            </h3>
            <p className="mb-5 text-[0.95rem] leading-[1.65] text-slate-600">{service.description}</p>
            <div className="mb-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brandgreen-500/10 px-3 py-1.5 text-xs font-semibold text-brandgreen-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          {linkButton}
        </div>
        {service.image && (
          <div className="relative min-h-[280px] md:col-span-5 md:min-h-[360px]">
            <img
              src={service.image.src}
              alt={service.image.alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_32%] transition duration-700 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-white via-white/75 to-transparent md:block" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/80 to-transparent md:hidden" />
          </div>
        )}
      </article>
    );
  }

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-navy-900/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-card sm:p-9 ${
        isGreen ? 'hover:border-brandgreen-500/35' : 'hover:border-brandblue-600/25'
      } ${LAYOUT_CLASSES[service.layout]}`}
    >
      <div
        className={`pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full ${
          isGreen
            ? 'bg-[radial-gradient(circle,rgba(13,158,99,0.1),transparent_70%)]'
            : 'bg-[radial-gradient(circle,rgba(26,102,232,0.08),transparent_70%)]'
        }`}
      />
      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <IconBadge icon={service.icon} variant={isGreen ? 'service-green' : 'service-blue'} />
          <span className="font-heading text-xs font-extrabold tracking-wider text-slate-400">{service.badge}</span>
        </div>
        <h3 className="mb-3 font-heading text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
          {service.title}
        </h3>
        <p className="mb-5 text-[0.96rem] leading-relaxed text-slate-600">{service.description}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                isGreen ? 'bg-brandgreen-500/10 text-brandgreen-700' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="relative mt-auto">{linkButton}</div>
    </article>
  );
}
