import { SECTORS, VALUES } from '../data/siteData';
import FounderCard from './FounderCard';
import ValueCard from './ValueCard';
import SectionHeading from './ui/SectionHeading';

export default function Leadership() {
  return (
    <section id="leadership" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <SectionHeading
          eyebrow="Leadership & About"
          title="Science-led leadership. Field-proven teams."
          description="Geomatey's Consults Ltd. is an environmental and geoscience consultancy helping clients understand the ground and environment they work in — and meet the standards that govern it."
        />

        <FounderCard />

        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="rounded-[28px] border border-navy-900/10 bg-white p-7 sm:p-10">
            <h3 className="mb-4 font-heading text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              An environmental &amp; geoscience partner for the full project lifecycle
            </h3>
            <p className="mb-4 text-[0.98rem] leading-relaxed text-slate-600">
              We have completed environmental impact assessments for agricultural and road infrastructure projects
              across Delta State — from rice farm development in Burutu LGA to major road construction and
              reconstruction schemes for the Delta State Ministry of Works.
            </p>
            <p className="mb-4 text-[0.98rem] leading-relaxed text-slate-600">
              Our methods follow current scientific practice, and our reports are written to stand up to regulatory
              and technical review. Whether you are assessing a single plot or coordinating a multi-site corridor
              project, every recommendation is anchored in verified field data and laboratory results.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((value) => (
              <ValueCard key={value.title} value={value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
