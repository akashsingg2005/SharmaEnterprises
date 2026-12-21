import { MessageCircle, Phone } from 'lucide-react';
import { openWhatsApp, RAW_PHONE } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    openWhatsApp(
      'Hello Sharma Enterprises, I would like to enquire about property or construction services in Muzaffarpur.'
    );
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <a
        href={`tel:${RAW_PHONE}`}
        aria-label={`Call Sharma Enterprises at ${RAW_PHONE}`}
        className="flex h-13 w-13 sm:h-12 sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-[#0B2344] text-white border border-[#C89A32]/60 shadow-lg shadow-black/25 hover:bg-[#142F55] active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C89A32]/40"
      >
        <Phone className="h-5 w-5 text-[#C89A32] shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold tracking-wide">
          Call Now
        </span>
      </a>

      <button
        type="button"
        onClick={handleWhatsAppClick}
        aria-label="Chat on WhatsApp with Sharma Enterprises"
        className="flex h-14 w-14 sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:bg-[#1ebe5d] active:scale-95 transition-all cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <MessageCircle className="h-6 w-6 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold tracking-wide">
          Chat on WhatsApp
        </span>
      </button>
    </div>
  );
}
