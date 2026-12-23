import { SITE } from '../data/siteData';

export default function FounderCard() {
  return (
    <div className="relative mb-8 grid items-center gap-8 overflow-hidden rounded-[36px] bg-dark-gradient p-8 text-white shadow-card sm:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:26px_26px] [mask-image:linear-gradient(115deg,black,transparent_60%)]" />

      <div className="relative z-10 flex flex-col items-start gap-5">
        <div className="flex h-28 w-28 items-center justify-center rounded-[30px] border border-white/25 bg-gradient-to-br from-brandblue-500/35 to-brandgreen-500/35 font-heading text-4xl font-extrabold tracking-tight text-white shadow-deep">
          {SITE.founderInitials}
        </div>
        <div>
          <p className="font-heading text-xl font-extrabold tracking-tight text-white">{SITE.founder}</p>
          <p className="mt-1 text-sm text-blue-200">{SITE.founderRole}</p>
        </div>
        <span className="rounded-full border border-brandgreen-300/30 bg-brandgreen-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brandgreen-300">
          COMEG Registered Professional
        </span>
      </div>

      <div className="relative z-10">
        <span className="mb-4 inline-flex items-center gap-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-brandgreen-300">
          <span className="h-0.5 w-6 rounded-full bg-brandgreen-300" />
          Founder &amp; Principal
        </span>
        <h3 className="mb-2 mt-1 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Grounded in rigorous geoscience.
        </h3>
        <p className="mb-5 text-base font-medium text-blue-200">Professional memberships &amp; registration</p>
        <p className="mb-6 max-w-[56ch] text-base leading-relaxed text-slate-100/90">
          Leading a multidisciplinary practice of geologists, hydrogeologists, geotechnical engineers and
          environmental scientists — uniting national and international professional standards with practical field
          experience across Nigeria's terrain.
        </p>

        <p className="mb-3 text-[0.72rem] font-bold uppercase tracking-[0.13em] text-blue-300">
          Affiliations &amp; Credentials
        </p>
        <div className="flex flex-wrap gap-2.5" aria-label="Professional memberships and registrations">
          {SITE.credentials.map((cred) => (
            <span
              key={cred}
              className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 font-heading text-xs font-bold tracking-wide text-white"
            >
              {cred}
            </span>
          ))}
          <span className="rounded-xl border border-brandgreen-300/40 bg-brandgreen-500/25 px-3.5 py-2 font-heading text-xs font-bold tracking-wide text-emerald-200">
            {SITE.registration}
          </span>
        </div>
      </div>
    </div>
  );
}
