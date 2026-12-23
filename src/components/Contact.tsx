import ContactInfo from './ContactInfo';
import QuoteForm from './QuoteForm';

interface ContactProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
  onShowToast: (message: string) => void;
}

export default function Contact({ selectedService, onServiceChange, onShowToast }: ContactProps) {
  return (
    <section id="contact" className="bg-dark-gradient py-20 text-white sm:py-28">
      <div className="mx-auto grid w-[min(1240px,calc(100%-2rem))] items-start gap-10 sm:w-[min(1240px,calc(100%-3rem))] lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <ContactInfo onShowToast={onShowToast} />
        <QuoteForm
          selectedService={selectedService}
          onServiceChange={onServiceChange}
          onShowToast={onShowToast}
        />
      </div>
    </section>
  );
}
