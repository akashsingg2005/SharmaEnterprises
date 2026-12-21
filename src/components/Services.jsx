import { SERVICES } from '../data/siteData';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="services" className="bg-[#F7F8FA] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89A32]">
            What We Offer
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B2344] sm:text-3xl lg:text-4xl">
            Our Property &amp; Construction Services
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#C89A32]" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-[#64748B]">
            Comprehensive real estate, construction, material supply, property management,
            consultancy, and land development services in Muzaffarpur, Bihar.
          </p>
        </div>

        {/* 6 Service Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
