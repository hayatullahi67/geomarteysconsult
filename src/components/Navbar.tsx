import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { useActiveSection } from '../hooks/useActiveSection';
import { buttonStyles } from './ui/buttonStyles';
import Logo from './ui/Logo';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1020) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-navy-900/5 bg-white/90 backdrop-blur-xl transition-shadow ${
        scrolled ? 'shadow-[0_10px_35px_-18px_rgba(7,31,68,0.25)]' : ''
      }`}
    >
      <div className="mx-auto flex min-h-[72px] w-[min(1240px,calc(100%-2rem))] items-center justify-between gap-6 sm:min-h-20 sm:w-[min(1240px,calc(100%-3rem))]">
        <a href="#home" aria-label="Geomatey's Consults Ltd. — Home" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                activeSection === link.id
                  ? 'bg-brandblue-600/10 text-brandblue-700'
                  : 'text-slate-600 hover:bg-brandblue-600/5 hover:text-navy-900'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className={`${buttonStyles('primary', 'sm')} hidden lg:inline-flex`}>
            Request a Quote
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobileNav"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-slate-200 bg-white px-6 pb-6 pt-3 shadow-card lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-base font-semibold transition ${
                  activeSection === link.id
                    ? 'bg-brandblue-600/10 text-brandblue-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className={`${buttonStyles('primary')} mt-3`}
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
