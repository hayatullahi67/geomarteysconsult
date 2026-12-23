import { PROCESS_STEPS } from '../data/siteData';
import CrossSection from './CrossSection';
import SectionHeading from './ui/SectionHeading';

export default function Process() {
  return (
    <section id="process" className="bg-dark-gradient py-20 text-white sm:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <SectionHeading
          dark
          eyebrow="How We Deliver"
          title="From the surface to the aquifer — and back to a clear report."
          description="Every engagement follows a disciplined four-stage method so you always know what comes next, why it matters and when to expect results."
        />

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <CrossSection />

          <ol className="grid gap-4">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.055] p-5 transition hover:border-brandgreen-300/35 hover:bg-white/10 sm:p-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-brandblue-600/40 to-brandgreen-600/40 font-heading text-sm font-extrabold text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="mb-1.5 font-heading text-lg font-bold tracking-tight text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-200/80">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
