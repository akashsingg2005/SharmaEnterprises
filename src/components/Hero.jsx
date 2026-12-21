import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data/siteData';
import { openWhatsApp } from '../utils/whatsapp';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] sm:min-h-[86vh] items-center overflow-hidden bg-[#0B2344]"
    >
      {/* Background Architectural Image */}
      <img
        src={HERO_IMAGE}
        alt="Modern residential architecture and construction showcase"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />

      {/* Deep Navy Gradient Overlay for Contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0B2344]/85 via-[#0B2344]/80 to-[#0B2344]/95 sm:bg-gradient-to-r sm:from-[#0B2344]/92 sm:via-[#0B2344]/78 sm:to-[#0B2344]/55"
        aria-hidden="true"
      />

      {/* Subtle Gold Top Accent Line */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C89A32]/60 via-[#C89A32] to-[#C89A32]/60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          {/* Location Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C89A32]/40 bg-[#142F55]/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#C89A32] backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>Repura, New Bypass, Muzaffarpur, Bihar</span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            Building Your Dreams.{' '}
            <span className="text-[#C89A32]">Finding Your Perfect Property.</span>
          </h1>

          <div className="mt-4 h-1 w-20 rounded-full bg-[#C89A32]" aria-hidden="true" />

          <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg md:text-xl">
            Your trusted partner for property buying, selling, construction, and real estate
            consultancy in Muzaffarpur, Bihar.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C89A32] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B2344] shadow-lg shadow-black/20 hover:bg-[#d8ab43] transition-colors"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  'Hello Sharma Enterprises, I would like to discuss a property or construction requirement in Muzaffarpur.'
                )
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-colors cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 text-[#C89A32] shrink-0" />
              <span>Contact Us on WhatsApp</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
