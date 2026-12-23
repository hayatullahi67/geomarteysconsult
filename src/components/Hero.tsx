import { ArrowRight, Check } from 'lucide-react';
import { HERO_STATS } from '../data/siteData';
import { buttonStyles } from './ui/buttonStyles';
import HeroCollage from './HeroCollage';
import TopoPattern from './TopoPattern';

const PROOF_POINTS = ['COMEG Registered', 'Regulatory-Grade Reports', 'Community-Inclusive Fieldwork'];

export default function Hero() {
  return (
    <section id="home" className="hero-mesh relative overflow-hidden text-white">
      <TopoPattern />
      <div className="hero-grid-pattern pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <div className="grid items-center gap-12 pb-16 pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 lg:pb-20 lg:pt-20">
          <div>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-slate-100 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-brandgreen-500 shadow-[0_0_0_4px_rgba(18,183,106,0.18)]" />
              Environmental &amp; Geoscience Consultancy · Nigeria
            </div>

            <h1 className="mb-6 font-heading text-[2.65rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.4rem]">
              We read the ground <span className="text-gradient-light">before you build on it.</span>
            </h1>

            <p className="max-w-[56ch] text-base leading-[1.75] text-slate-200/90 sm:text-lg">
              Geomatey's Consults Ltd. delivers Environmental &amp; Social Impact Assessments (EIA &amp; ESIA),
              geotechnical and geophysical surveys, borehole drilling and environmental consultancy — turning
              rigorous field science into clear, defensible reports for regulators, developers and communities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#contact" className={buttonStyles('primary')}>
                Request a Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className={buttonStyles('glass')}>
                Explore Our Expertise
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-200/85 sm:text-sm">
              {PROOF_POINTS.map((point) => (
                <span key={point} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-brandgreen-300" strokeWidth={2.5} />
                  {point}
                </span>
              ))}
            </div>
          </div>

          <HeroCollage />
        </div>

        <div className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
          {HERO_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-white/15 px-4 py-6 sm:px-6 lg:py-7 ${index % 2 === 1 ? 'border-l' : ''} ${
                index >= 2 ? 'border-t lg:border-t-0' : ''
              } ${index > 0 ? 'lg:border-l' : ''}`}
            >
              <strong className="block font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </strong>
              <span className="mt-1 block text-xs text-slate-300/80 sm:text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
