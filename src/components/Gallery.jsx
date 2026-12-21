import { motion } from 'framer-motion';
import { GALLERY_ITEMS } from '../data/siteData';

export default function Gallery() {
  return (
    <section id="projects" className="bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89A32]">
            Portfolio &amp; Capabilities
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B2344] sm:text-3xl lg:text-4xl">
            Architectural &amp; Construction Showcase
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#C89A32]" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-[#64748B]">
            Representative architectural and construction showcase across the residential,
            commercial, interior, and land development categories we serve.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B2344]/90 via-[#0B2344]/25 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block rounded-full bg-[#C89A32] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0B2344]">
                  {item.subtitle}
                </span>
                <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-bold text-white">
                  {item.category}
                </h3>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
