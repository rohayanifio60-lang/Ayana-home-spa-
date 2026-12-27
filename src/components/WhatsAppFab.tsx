import { buildWhatsappUrl } from '../utils/booking';
import { WhatsAppOfficialIcon } from './Icons';

export function WhatsAppFab() {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan via WhatsApp 081401610376"
      title="Chat WhatsApp Ayana Home Spa (081401610376)"
      className="fixed right-4 bottom-nav-offset md:bottom-6 md:right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white shadow-[0_8px_24px_rgba(21,128,61,0.34)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
    >
      <WhatsAppOfficialIcon className="w-8 h-8" />
    </a>
  );
}
