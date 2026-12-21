import { motion } from 'framer-motion';
import { User, MapPin, Building2, MessageCircle } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/siteData';
import { OFFICE_ADDRESS, openWhatsApp } from '../utils/whatsapp';

export default function About() {
  return (
    <section id="about" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <div className="aspect-[4/3] w-full bg-slate-100">
                <img
                  src={ABOUT_IMAGE}
                  alt="Construction site and structural engineering work"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t-4 border-[#C89A32] bg-[#0B2344] px-5 py-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A32]">
                  Leadership &amp; Commitment
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-medium">
                  Led by Sujeet Satyam — Serving Muzaffarpur, Bihar
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#C89A32]">
              Who We Are
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B2344] sm:text-3xl lg:text-4xl">
              About Sharma Enterprises
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-[#C89A32]" aria-hidden="true" />

            <p className="mt-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
              Sharma Enterprises – Property and Construction, led by Sujeet Satyam, provides
              comprehensive real estate, construction, property management, and consultancy
              services. We assist customers with property transactions, construction projects,
              property maintenance, and land development in Muzaffarpur, Bihar.
            </p>

            {/* Key Info Cards */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2344] text-[#C89A32]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Owner
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B2344]">Sujeet Satyam</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2344] text-[#C89A32]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Focus Area
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0B2344]">
                    Property &amp; Construction
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F7F8FA] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2344] text-[#C89A32]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Office Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0B2344]">{OFFICE_ADDRESS}</p>
              </div>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    'Hello Sujeet Satyam / Sharma Enterprises, I would like to connect regarding property or construction services.'
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B2344] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#142F55] transition-colors cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 text-[#C89A32]" />
                <span>Connect With Us</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
