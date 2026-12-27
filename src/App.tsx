import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Clock, Droplets, Home, ShieldCheck, Users } from 'lucide-react';
import { BookingSection } from './components/BookingSection';
import { Header } from './components/Header';
import { AyanaLotusMark, WhatsAppOfficialIcon } from './components/Icons';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailSheet } from './components/ServiceDetailSheet';
import { SmartImage } from './components/SmartImage';
import { WhatsAppFab } from './components/WhatsAppFab';
import { HERO_IMAGE, SERVICES, type ServiceItem } from './data/services';
import {
  BRAND_NAME,
  SERVICE_CATEGORIES,
  buildWhatsappUrl,
  filterServicesByCategory,
  formatWhatsappDisplay,
  type NavSectionId,
  type ServiceCategory,
} from './utils/booking';

const ADVANTAGES = [
  {
    number: '01',
    title: 'Khusus Panggilan',
    description:
      'Kami hadir langsung ke rumah, hotel, apartemen, atau villa Anda tanpa perlu menghadapi kemacetan dan antrean.',
    Icon: Home,
  },
  {
    number: '02',
    title: 'Buka 24 Jam Penuh',
    description:
      'Siap melayani pagi, siang, sore, hingga larut malam setiap hari sesuai waktu istirahat yang paling nyaman untuk Anda.',
    Icon: Clock,
  },
  {
    number: '03',
    title: 'Terapis Pria & Wanita',
    description:
      'Tim terapis profesional, sopan, dan terlatih untuk melayani tamu pria maupun wanita dengan standar kenyamanan tinggi.',
    Icon: Users,
  },
  {
    number: '04',
    title: 'Higienis & Aroma Alami',
    description:
      'Minyak aromaterapi pilihan, lulur herbal, dan perlengkapan bersih disiapkan untuk menghadirkan suasana tenang di kamar Anda.',
    Icon: Droplets,
  },
];

const BOOKING_STEPS = [
  {
    step: 'Langkah 01',
    title: 'Pilih Jenis Pijat',
    description:
      'Tentukan perawatan yang dibutuhkan, mulai dari Body Massage, Massage Lulur, Totok Wajah, Deep Tissue, hingga Swedish Massage.',
  },
  {
    step: 'Langkah 02',
    title: 'Chat WhatsApp Resmi',
    description:
      'Tekan tombol WhatsApp untuk mengirim pilihan layanan, preferensi terapis pria/wanita, serta lokasi panggilan Anda.',
  },
  {
    step: 'Langkah 03',
    title: 'Terapis Menuju Lokasi',
    description:
      'Admin segera mengonfirmasi jadwal dan terapis profesional berangkat langsung menuju alamat Anda.',
  },
];

const SECTION_IDS: NavSectionId[] = ['beranda', 'layanan', 'keunggulan', 'kontak'];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('beranda');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const filteredServices = useMemo(
    () => filterServicesByCategory(SERVICES, selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const markerY = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current: NavSectionId = 'beranda';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= markerY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  const handleNavigate = (section: NavSectionId) => {
    setActiveSection(section);
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroWhatsappUrl = buildWhatsappUrl();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C211E] flex flex-col">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {/* Hero Section */}
        <section id="beranda" className="scroll-mt-16 border-b border-[#E0DDD4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-[#214235] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span>Buka 24 Jam</span>
                  <span aria-hidden="true">·</span>
                  <span>Khusus Panggilan</span>
                  <span aria-hidden="true">·</span>
                  <span>Pria &amp; Wanita</span>
                </p>

                <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] font-semibold tracking-tight text-[#1C211E] mt-4 text-balance">
                  Relaksasi Spa Profesional, Langsung di Tempat Anda
                </h1>

                <p className="text-[15px] sm:text-base leading-relaxed text-[#545E58] mt-5 max-w-xl">
                  Ayana Home Spa menghadirkan layanan pijat dan perawatan tubuh panggilan 24 jam
                  ke rumah, hotel, atau apartemen dengan terapis profesional untuk pria dan wanita.
                </p>

                <div className="flex flex-row items-center gap-2.5 sm:gap-3 mt-7 sm:mt-8">
                  <a
                    href={heroWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[48px] px-4 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#214235] hover:bg-[#183228] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
                  >
                    <WhatsAppOfficialIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span>Pesan via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleNavigate('layanan')}
                    className="inline-flex items-center justify-center gap-1 min-h-[48px] px-3.5 sm:px-5 py-3 text-xs sm:text-sm font-medium text-[#1C211E] border border-[#D4D0C7] hover:border-[#214235] hover:text-[#214235] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
                  >
                    <span>Lihat Layanan</span>
                    <ArrowDownRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 flex">
                <SmartImage
                  src={HERO_IMAGE}
                  alt="Suasana layanan pijat panggilan Ayana Home Spa dengan tempat tidur linen bersih, handuk putih, dan minyak aromaterapi"
                  loading="eager"
                  fallbackLabel={BRAND_NAME}
                  containerClassName="w-full rounded-2xl aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[430px] shadow-[0_12px_40px_rgba(28,33,30,0.08)]"
                />
              </div>
            </div>

            {/* Full-width 4-column sanctuary facts strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-10 pt-8 border-t border-[#E0DDD4]">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#214235] tabular-nums">
                  24 Jam
                </p>
                <p className="text-xs sm:text-sm text-[#545E58] mt-1">
                  Layanan aktif setiap hari termasuk malam
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#214235]">
                  Khusus Panggilan
                </p>
                <p className="text-xs sm:text-sm text-[#545E58] mt-1">
                  Datang ke rumah, hotel, &amp; apartemen
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#214235]">
                  Pria &amp; Wanita
                </p>
                <p className="text-xs sm:text-sm text-[#545E58] mt-1">
                  Terapis profesional ramah &amp; terlatih
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#214235] tabular-nums">
                  5 Perawatan
                </p>
                <p className="text-xs sm:text-sm text-[#545E58] mt-1">
                  Reservasi cepat langsung ke WhatsApp
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="layanan" aria-labelledby="layanan-heading" className="scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#214235]">
                  Menu Perawatan · Reservasi via WhatsApp
                </p>
                <h2
                  id="layanan-heading"
                  className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C211E] mt-2 text-balance"
                >
                  Layanan Massage &amp; Spa Pilihan
                </h2>
                <p className="text-[15px] text-[#545E58] mt-3 leading-relaxed">
                  Pilih jenis terapi yang sesuai dengan kebutuhan tubuh Anda. Klik kartu untuk
                  melihat detail manfaat atau langsung hubungi kami melalui WhatsApp.
                </p>
              </div>

              {/* Interactive segmented filter control */}
              <div
                role="tablist"
                aria-label="Filter kategori layanan"
                className="grid grid-cols-4 sm:flex items-center gap-1 p-1 bg-[#EFECE5] rounded-xl w-full sm:w-auto shrink-0"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category.id;
                  const mobileLabel =
                    category.id === 'perawatan'
                      ? 'Perawatan'
                      : category.id === 'terapi'
                        ? 'Terapi'
                        : category.label;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`min-h-[40px] sm:min-h-[38px] px-2 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235] ${
                        isActive
                          ? 'bg-white text-[#1C211E] shadow-xs'
                          : 'text-[#545E58] hover:text-[#1C211E]'
                      }`}
                    >
                      <span className="sm:hidden">{mobileLabel}</span>
                      <span className="hidden sm:inline">{category.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedCategory === 'all' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
                {filteredServices.map((service, index) => {
                  const isTopFeatured = index < 2;
                  return (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      onSelect={setActiveService}
                      imageAspectClass={isTopFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                      className={
                        isTopFeatured
                          ? 'lg:col-span-3'
                          : index === 4
                            ? 'md:col-span-2 lg:col-span-2'
                            : 'lg:col-span-2'
                      }
                    />
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onSelect={setActiveService}
                    imageAspectClass="aspect-[16/10]"
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Advantages & How It Works Section */}
        <section
          id="keunggulan"
          aria-labelledby="keunggulan-heading"
          className="bg-[#F2F0EB] border-y border-[#E0DDD4] scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#214235]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Standar Pelayanan Kami</span>
                </div>
                <h2
                  id="keunggulan-heading"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#1C211E] text-balance"
                >
                  Kenyamanan Spa Terjaga di Privasi Ruang Anda
                </h2>
                <p className="text-[15px] leading-relaxed text-[#545E58]">
                  Setiap kunjungan dirancang agar Anda cukup bersantai tanpa repot bepergian.
                  Seluruh kebutuhan sesi dipersiapkan oleh terapis sebelum tiba di lokasi.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
                {ADVANTAGES.map(({ number, title, description, Icon }) => (
                  <div key={number} className="pt-5 border-t border-[#D6D2C9]">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="text-xs font-semibold text-[#214235] tabular-nums">
                        {number}.
                      </span>
                      <Icon className="w-5 h-5 text-[#214235]" strokeWidth={1.6} />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#1C211E]">{title}</h3>
                    <p className="text-sm leading-relaxed text-[#545E58] mt-2">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-12 border-t border-[#D6D2C9]">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C211E] mb-8">
                Cara Pemesanan Mudah
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {BOOKING_STEPS.map((item) => (
                  <div key={item.step} className="space-y-2">
                    <p className="text-xs font-semibold text-[#214235] tabular-nums">{item.step}</p>
                    <h4 className="text-lg font-semibold text-[#1C211E]">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-[#545E58]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Direct WhatsApp Booking Section */}
        <BookingSection />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#FAF9F6] border-t border-[#E0DDD4] pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <AyanaLotusMark className="w-7 h-7 text-[#214235] shrink-0" />
            <div>
              <p className="font-display text-xl font-semibold text-[#1C211E] leading-none">
                {BRAND_NAME}
              </p>
              <p className="text-xs text-[#545E58] mt-1">
                Buka 24 Jam · Khusus Panggilan · Pria &amp; Wanita
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#545E58]">
            <a href="#beranda" className="hover:text-[#1C211E] transition-colors">
              Beranda
            </a>
            <a href="#layanan" className="hover:text-[#1C211E] transition-colors">
              Layanan
            </a>
            <a href="#keunggulan" className="hover:text-[#1C211E] transition-colors">
              Keunggulan
            </a>
            <a
              href={heroWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#214235] hover:text-[#183228] transition-colors tabular-nums"
            >
              <WhatsAppOfficialIcon className="w-4 h-4 text-[#15803D]" />
              <span>{formatWhatsappDisplay()}</span>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 border-t border-[#E9E6DF]">
          <p className="text-xs text-[#545E58]">
            © {new Date().getFullYear()} {BRAND_NAME}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </footer>

      <WhatsAppFab />
      <MobileBottomNav activeSection={activeSection} onNavigate={handleNavigate} />
      <ServiceDetailSheet service={activeService} onClose={() => setActiveService(null)} />
    </div>
  );
}
