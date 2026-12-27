import { Flower2, Home, PhoneCall, ShieldCheck } from 'lucide-react';
import type { NavSectionId } from '../utils/booking';

interface MobileBottomNavProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const MOBILE_TABS: {
  id: NavSectionId;
  label: string;
  Icon: typeof Home;
}[] = [
  { id: 'beranda', label: 'Beranda', Icon: Home },
  { id: 'layanan', label: 'Layanan', Icon: Flower2 },
  { id: 'keunggulan', label: 'Keunggulan', Icon: ShieldCheck },
  { id: 'kontak', label: 'Kontak', Icon: PhoneCall },
];

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi seluler bawah"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F6]/96 backdrop-blur-md border-t border-[#E0DDD4] pb-safe shadow-[0_-2px_12px_rgba(28,33,30,0.05)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              className="flex flex-col items-center justify-center min-h-[44px] min-w-[44px] gap-0.5 px-1 active:scale-[0.96] transition-transform focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#214235]"
            >
              <span
                className={`flex items-center justify-center w-14 h-7 rounded-full transition-colors duration-200 ${
                  isActive ? 'bg-[#DDE6E1] text-[#214235]' : 'text-[#545E58]'
                }`}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.2 : 1.75} />
              </span>
              <span
                className={`text-[11px] leading-tight whitespace-nowrap tracking-tight ${
                  isActive ? 'font-semibold text-[#214235]' : 'font-medium text-[#545E58]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
