import { MapPin, Phone, Mail, MessageCircle, ExternalLink, Instagram } from 'lucide-react';
import logo from '../assets/logo.png';
import { SERVICES } from '../data/siteData';
import {
  RAW_PHONE,
  COMPANY_EMAIL,
  OFFICE_ADDRESS,
  MAPS_PLACE_URL,
  INSTAGRAM_URL,
  getWhatsAppUrl,
} from '../utils/whatsapp';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects Showcase', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2344] text-slate-300 border-t-4 border-[#C89A32]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Sharma Enterprises Logo"
                className="h-12 w-12 rounded-full object-cover border border-[#C89A32]/60 bg-white shrink-0"
                width={48}
                height={48}
                loading="lazy"
              />
              <div>
                <h2 className="font-serif text-lg font-bold text-white leading-tight">
                  Sharma Enterprises
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C89A32]">
                  Property and Construction
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Sharma Enterprises – Property and Construction, led by Sujeet Satyam, offers real
              estate, construction, material supply, property management, consultancy, and land
              development services in Muzaffarpur, Bihar.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-slate-300 hover:text-[#C89A32] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`#${svc.id}`}
                    className="inline-block py-0.5 text-slate-300 hover:text-[#C89A32] transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A32]" />
                <span>{OFFICE_ADDRESS}</span>
              </li>
              <li>
                <a
                  href={`tel:${RAW_PHONE}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#C89A32] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C89A32]" />
                  <span>{RAW_PHONE}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(
                    'Hello Sharma Enterprises, I would like to enquire about your services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#C89A32] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C89A32]" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_EMAIL}`}
                  className="inline-flex items-center gap-2.5 break-all hover:text-[#C89A32] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#C89A32]" />
                  <span>{COMPANY_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#C89A32] hover:underline"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" />
                  <span>View on Google Maps</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-[#C89A32] transition-colors"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#C89A32]" />
                  <span>@sharmagroups0012</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs sm:text-sm text-slate-400">
          <p>
            &copy; {currentYear} Sharma Enterprises – Property and Construction. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
