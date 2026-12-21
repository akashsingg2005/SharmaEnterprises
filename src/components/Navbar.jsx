import { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../assets/logo.png';
import { openWhatsApp, RAW_PHONE } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleMobileNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsApp = () => {
    setIsOpen(false);
    openWhatsApp(
      'Hello Sharma Enterprises, I would like to enquire about your property and construction services in Muzaffarpur.'
    );
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89A32] rounded-lg"
        >
          <img
            src={logo}
            alt="Sharma Enterprises Logo"
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover border border-[#C89A32]/40 bg-white shrink-0"
            width={48}
            height={48}
          />
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#0B2344]">
              Sharma Enterprises
            </span>
            <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#C89A32]">
              Property &amp; Construction
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0B2344] hover:text-[#C89A32] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#C89A32] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${RAW_PHONE}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0B2344]/20 px-3.5 py-2 text-sm font-semibold text-[#0B2344] hover:border-[#0B2344] hover:bg-[#0B2344]/5 transition-colors"
          >
            <Phone className="h-4 w-4 text-[#C89A32]" />
            <span>{RAW_PHONE}</span>
          </a>
          <button
            type="button"
            onClick={handleWhatsApp}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B2344] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#142F55] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#C89A32]" />
            <span>WhatsApp</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200/90 bg-white text-[#0B2344] hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer touch-manipulation"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Soft Backdrop + Floating Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 z-40 bg-[#0B2344]/25 backdrop-blur-[2px]"
            />

            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="lg:hidden absolute left-0 right-0 top-full z-50 rounded-b-2xl border-t border-slate-100 bg-white/98 shadow-xl shadow-[#0B2344]/10 backdrop-blur-md"
            >
              <nav aria-label="Mobile Navigation" className="px-4 py-3">
                <div className="divide-y divide-slate-100">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleMobileNavClick(e, item.href)}
                      className="flex min-h-[46px] items-center justify-between px-2 text-[15px] font-medium text-[#0B2344] hover:text-[#C89A32] transition-colors touch-manipulation"
                    >
                      <span>{item.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C89A32]/50" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5 pb-1">
                  <a
                    href={`tel:${RAW_PHONE}`}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B2344]/15 bg-[#F7F8FA] px-3 text-sm font-semibold text-[#0B2344] hover:border-[#0B2344]/30 transition-colors touch-manipulation"
                  >
                    <Phone className="h-4 w-4 text-[#C89A32]" />
                    <span>Call Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B2344] px-3 text-sm font-semibold text-white hover:bg-[#142F55] transition-colors cursor-pointer touch-manipulation"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C89A32]" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
