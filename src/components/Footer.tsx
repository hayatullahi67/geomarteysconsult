import { NAV_LINKS, SERVICES, SITE } from '../data/siteData';
import Logo from './ui/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 pb-8 pt-16 text-slate-300">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <div className="mb-11 grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#home" aria-label="Back to home">
              <Logo variant="light" />
            </a>
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-slate-400">
              Environmental &amp; geoscience consultants delivering EIA, ESIA, geotechnical, geophysical and
              drilling solutions grounded in rigorous field science.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.1em] text-white">Navigate</h4>
            <ul className="grid gap-2.5 text-sm">
              <li><a href="#home" className="transition hover:text-white">Home</a></li>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className="transition hover:text-white">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.1em] text-white">Services</h4>
            <ul className="grid gap-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition hover:text-white">{service.formValue}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.1em] text-white">Contact</h4>
            <ul className="grid gap-2.5 text-sm">
              <li>
                <a href={`mailto:${SITE.email}`} className="break-words transition hover:text-white">{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="transition hover:text-white">{SITE.phone}</a>
              </li>
              <li className="leading-relaxed text-slate-400">{SITE.address}</li>
              <li className="mt-1 font-semibold text-brandgreen-300">COMEG Registered · {SITE.founder}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} {SITE.fullName} All rights reserved.</span>
          <span>{SITE.credentialLine}</span>
        </div>
      </div>
    </footer>
  );
}
