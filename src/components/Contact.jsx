import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  User,
  Navigation,
} from 'lucide-react';
import ContactForm from './ContactForm';
import {
  RAW_PHONE,
  COMPANY_EMAIL,
  OFFICE_ADDRESS,
  MAPS_EMBED_URL,
  MAPS_DIRECTIONS_URL,
  MAPS_PLACE_URL,
  GOOGLE_PROFILE_URL,
  openWhatsApp,
} from '../utils/whatsapp';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#F7F8FA] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C89A32]">
            Get In Touch
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#0B2344] sm:text-3xl lg:text-4xl">
            Contact Sharma Enterprises
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#C89A32]" aria-hidden="true" />
          <p className="mt-4 text-sm sm:text-base text-[#64748B]">
            Reach out to discuss your property, land, or construction needs in Muzaffarpur, Bihar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Contact Info + Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Details Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-serif text-xl font-bold text-[#0B2344] sm:text-2xl">
                Office &amp; Direct Contact
              </h3>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2344] text-[#C89A32]">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Owner
                    </p>
                    <p className="text-base font-bold text-[#0B2344]">Sujeet Satyam</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2344] text-[#C89A32]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Office Address
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#0B2344]">
                      {OFFICE_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2344] text-[#C89A32]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:${RAW_PHONE}`}
                      className="text-base font-bold text-[#0B2344] hover:text-[#C89A32] transition-colors"
                    >
                      {RAW_PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2344] text-[#C89A32]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_EMAIL}`}
                      className="break-all text-sm sm:text-base font-semibold text-[#0B2344] hover:text-[#C89A32] transition-colors"
                    >
                      {COMPANY_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={`tel:${RAW_PHONE}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B2344]/20 bg-[#F7F8FA] px-4 py-2.5 text-sm font-semibold text-[#0B2344] hover:border-[#0B2344] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89A32] shrink-0" />
                  <span>Call Now</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    openWhatsApp(
                      'Hello Sharma Enterprises, I would like to get in touch regarding your services.'
                    )
                  }
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B2344] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#142F55] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#C89A32] shrink-0" />
                  <span>WhatsApp</span>
                </button>

                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B2344]/20 bg-[#F7F8FA] px-4 py-2.5 text-sm font-semibold text-[#0B2344] hover:border-[#0B2344] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#C89A32] shrink-0" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="h-64 sm:h-72 w-full bg-slate-100">
                <iframe
                  title="Sharma Enterprises Office Location on Google Maps"
                  src={MAPS_EMBED_URL}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col gap-3 border-t border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs sm:text-sm font-medium text-[#64748B]">
                  Repura, New Bypass, Muzaffarpur, Bihar
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={GOOGLE_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#0B2344]/20 px-4 py-2 text-sm font-semibold text-[#0B2344] hover:border-[#0B2344] transition-colors shrink-0"
                  >
                    <MapPin className="h-4 w-4 text-[#C89A32] shrink-0" />
                    <span>Google Profile</span>
                  </a>
                  <a
                    href={MAPS_PLACE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#C89A32] px-4 py-2 text-sm font-semibold text-[#0B2344] hover:bg-[#d8ab43] transition-colors shrink-0"
                  >
                    <Navigation className="h-4 w-4 shrink-0" />
                    <span>Open in Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
