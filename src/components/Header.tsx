import { BRAND_NAME, buildWhatsappUrl, type NavSectionId } from '../utils/booking';
import { WhatsAppOfficialIcon } from './Icons';

interface HeaderProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'kontak', label: 'Kontak' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const whatsappUrl = buildWhatsappUrl();

  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#E0DDD4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('beranda');
          }}
          className="font-display text-2xl font-semibold tracking-tight text-[#1C211E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214235] rounded"
        >
          {BRAND_NAME}
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#214235] rounded ${
                  isActive ? 'text-[#214235]' : 'text-[#545E58] hover:text-[#1C211E]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                <span
                  className={`block h-[1.5px] bg-[#214235] mt-0.5 transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#FAF9F6] bg-[#214235] hover:bg-[#183228] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
          >
            <WhatsAppOfficialIcon className="w-4 h-4 shrink-0" />
            <span>Pesan WhatsApp</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi WhatsApp Ayana Home Spa"
            className="md:hidden inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#214235] bg-[#E5ECE8] rounded-lg whitespace-nowrap shrink-0 active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
          >
            <WhatsAppOfficialIcon className="w-4 h-4 text-[#15803D] shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
