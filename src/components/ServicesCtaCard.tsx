import { ArrowRight } from 'lucide-react';
import { buttonStyles } from './ui/buttonStyles';

export default function ServicesCtaCard() {
  return (
    <article className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-dark-gradient p-8 text-white md:col-span-12 lg:col-span-5 sm:p-9">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(18,183,106,0.32),transparent_65%)]" />
      <div className="relative">
        <span className="mb-6 inline-flex rounded-xl border border-brandgreen-300/40 bg-brandgreen-500/20 px-3.5 py-2 font-heading text-xs font-bold text-brandgreen-300">
          Integrated Delivery
        </span>
        <h3 className="mb-3 font-heading text-2xl font-bold tracking-tight text-white sm:text-[1.55rem]">
          Not sure which study your project requires?
        </h3>
        <p className="text-[0.97rem] leading-relaxed text-slate-200/85">
          Tell us your site location and project goals. Our geoscientists and environmental specialists will
          recommend the right combination of surveys and assessments.
        </p>
      </div>
      <div className="relative mt-8">
        <a href="#contact" className={buttonStyles('light')}>
          Talk to Our Team
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
