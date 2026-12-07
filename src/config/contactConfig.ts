export interface QuickActionsContactConfig {
  /** Telephone number in international or local format for tel: links */
  phoneNumber: string;
  /** Human-readable phone number shown in labels/tooltips */
  phoneDisplay: string;
  /** WhatsApp phone number in international digits without '+' or spaces (used in wa.me) */
  whatsAppNumber: string;
  /** Predefined welcome message pre-filled in WhatsApp chat */
  whatsAppWelcomeMessage: string;
  /** Google Maps URL for the business location */
  googleMapsUrl: string;
  /** Target anchor ID for the existing booking/order section on the page */
  appointmentsTargetId: string;
}

export const BUSINESS_CONTACT_CONFIG: QuickActionsContactConfig = {
  phoneNumber: '+213558495780',
  phoneDisplay: '0558 495 780',
  whatsAppNumber: '213558495780',
  whatsAppWelcomeMessage:
    'Salam! I would like more information about ClinixOS Pro (9,900 DA USB pack) for my medical practice.',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Algiers,+Algeria',
  appointmentsTargetId: 'order',
};

export function buildPhoneHref(phoneNumber: string): string {
  const sanitized = phoneNumber.replace(/[^\d+]/g, '');
  return `tel:${sanitized}`;
}

export function buildWhatsAppHref(whatsAppNumber: string, welcomeMessage?: string): string {
  const digitsOnly = whatsAppNumber.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${digitsOnly}`;
  if (welcomeMessage && welcomeMessage.trim().length > 0) {
    return `${baseUrl}?text=${encodeURIComponent(welcomeMessage.trim())}`;
  }
  return baseUrl;
}

export function buildGoogleMapsHref(googleMapsUrl: string): string {
  const trimmed = googleMapsUrl.trim();
  return trimmed || 'https://www.google.com/maps';
}
