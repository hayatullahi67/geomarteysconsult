import { SITE } from '../data/siteData';

export default function HeroCollage() {
  return (
    <div className="mx-auto grid w-full max-w-[680px] grid-cols-1 gap-4 lg:max-w-none lg:grid-cols-[37fr_63fr]">
      <div className="flex flex-col gap-4">
        <div className="rounded-3xl border border-white/70 bg-white/95 p-5 shadow-deep">
          <p className="mb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-brandgreen-700">
            Founder &amp; Principal
          </p>
          <p className="font-heading text-lg font-extrabold text-navy-900">{SITE.founder}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{SITE.credentialLine}</p>
        </div>

        <figure className="relative min-h-[210px] flex-1 overflow-hidden rounded-3xl border border-white/20">
          <img
            src="/img/air-monitoring.jpg"
            alt="Technician measuring roadside air quality with handheld monitoring equipment"
            className="absolute inset-0 h-full w-full object-cover object-[50%_32%]"
            width={825}
            height={1100}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/5 to-transparent" />
          <figcaption className="absolute inset-x-4 bottom-3.5 z-10 text-xs font-bold leading-snug text-white">
            Air &amp; Environmental Monitoring
          </figcaption>
        </figure>
      </div>

      <figure className="relative m-0 aspect-[4/4.2] overflow-hidden rounded-[28px] border border-white/20 bg-navy-800 shadow-deep sm:aspect-[4/5.1] lg:order-none">
        <span className="absolute left-5 top-5 z-10 rounded-full border border-white/20 bg-navy-900/75 px-3.5 py-1.5 text-[0.72rem] font-bold tracking-wider text-white backdrop-blur-md">
          COMEG Registered
        </span>
        <img
          src="/img/rig-crew.jpg"
          alt="Geomatey's field crew in hard hats operating a drilling rig on a wet site in Delta State"
          className="h-full w-full object-cover object-[50%_62%]"
          width={825}
          height={1100}
          fetchPriority="high"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
        <figcaption className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between gap-3">
          <div>
            <strong className="block font-heading text-base font-bold leading-snug text-white">
              Borehole &amp; Geotechnical Drilling
            </strong>
            <small className="text-xs text-white/80">Field investigation in challenging terrain</small>
          </div>
          <span className="hidden shrink-0 rounded-full bg-brandgreen-600/95 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-white sm:inline-block">
            On Site
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
