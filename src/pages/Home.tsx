import { useCallback, useState } from 'react';
import { SERVICE_OPTIONS } from '../data/siteData';
import { useToast } from '../hooks/useToast';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Services from '../components/Services';
import Process from '../components/Process';
import Projects from '../components/Projects';
import Leadership from '../components/Leadership';
import Gallery from '../components/Gallery';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import Toast from '../components/ui/Toast';

export default function Home() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const { toast, showToast } = useToast();

  const handleSelectService = useCallback((serviceValue: string) => {
    setSelectedService(serviceValue);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      document.getElementById('f-name')?.focus({ preventScroll: true });
    }, 650);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-navy-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <TopBar />
      <Navbar />

      <main id="main">
        <Hero />
        <Marquee />
        <Services onSelectService={handleSelectService} />
        <Process />
        <Projects />
        <Leadership />
        <Gallery />
        <Faq />
        <Contact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          onShowToast={showToast}
        />
      </main>

      <Footer />
      <BackToTop />
      <Toast message={toast} />
    </>
  );
}
