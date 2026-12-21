export const WHATSAPP_NUMBER = '919296910012';
export const DISPLAY_PHONE = '+91 92969 10012';
export const RAW_PHONE = '9296910012';
export const COMPANY_EMAIL = 'sharmaenterprisesmuz12@gmail.com';
export const OFFICE_ADDRESS = 'Repura, New Bypass, Muzaffarpur, Bihar, India';
export const MAPS_EMBED_URL = 'https://maps.google.com/maps?q=26.1434219,85.3114484&z=17&output=embed';
export const MAPS_DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=26.1434219,85.3114484';
export const MAPS_PLACE_URL = 'https://www.google.com/maps/place/Sharma+Enterprises/@26.1434218,85.3107659,19z/data=!4m6!3m5!1s0x39ed175c0ecb3151:0x105e3a9ec7a0e1a9!8m2!3d26.1434219!4d85.3114484!16s%2Fg%2F11p1jxy3jm?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D';
export const GOOGLE_PROFILE_URL = 'https://share.google/uBRU8kNRqX9hZWBbU';
export const INSTAGRAM_URL = 'https://www.instagram.com/sharmagroups0012/';

/**
 * Opens WhatsApp click-to-chat with a prefilled message.
 * @param {string} message
 */
export const openWhatsApp = (message) => {
  const url = getWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Generates a WhatsApp click-to-chat URL.
 * @param {string} message
 * @returns {string}
 */
export const getWhatsAppUrl = (message) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
