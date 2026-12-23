import { SERVICES } from '../data/siteData';
import SectionHeading from './ui/SectionHeading';
import ServiceCard from './ServiceCard';
import ServicesCtaCard from './ServicesCtaCard';

interface ServicesProps {
  onSelectService: (serviceValue: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto w-[min(1240px,calc(100%-2rem))] sm:w-[min(1240px,calc(100%-3rem))]">
        <SectionHeading
          eyebrow="Our Expertise"
          title="Six disciplines. One integrated team."
          description="Commission a single study or combine subsurface investigation with environmental approval — one team, one coherent scope, defensible results."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} onSelectService={onSelectService} />
          ))}
          <ServicesCtaCard />
        </div>
      </div>
    </section>
  );
}
