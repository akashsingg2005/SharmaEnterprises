import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export default function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#C89A32]/50"
    >
      {/* Category Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B2344]/75 via-[#0B2344]/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89A32] text-[#0B2344] shadow-md">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-white leading-snug">
            {service.title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-[#64748B]">{service.description}</p>

        <div className="my-4 h-px w-full bg-slate-100" aria-hidden="true" />

        <ul className="flex-1 space-y-2.5" aria-label={`${service.title} list`}>
          {service.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B2344]">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C89A32]/15 text-[#C89A32]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <span className="font-medium leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        {/* Category WhatsApp Enquiry CTA */}
        <div className="mt-6 pt-2">
          <button
            type="button"
            onClick={() => openWhatsApp(service.whatsappMessage)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B2344] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#142F55] cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#C89A32] shrink-0" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
