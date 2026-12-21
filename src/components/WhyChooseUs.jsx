import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../data/siteData';

export default function WhyChooseUs() {
  return (
    <section className="bg-[#0B2344] py-14 sm:py-20 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89A32]">
            Our Approach
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Why Choose Sharma Enterprises
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#C89A32]" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Simple, honest, and helpful support for your property and construction needs in
            Muzaffarpur.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/10 bg-[#142F55]/70 p-6 transition-colors hover:border-[#C89A32]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C89A32]/15 text-[#C89A32]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
