import { useState } from 'react';
import { Clock, Home, PhoneCall, Users } from 'lucide-react';
import {
  BRAND_NAME,
  SERVICE_SPECS,
  buildWhatsappUrl,
  formatWhatsappDisplay,
  type TherapistPreference,
} from '../utils/booking';
import { WhatsAppOfficialIcon } from './Icons';

const THERAPIST_OPTIONS: TherapistPreference[] = [
  'Tidak ada preferensi',
  'Terapis Wanita',
  'Terapis Pria',
];

export function BookingSection() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_SPECS[0].name);
  const [therapistPreference, setTherapistPreference] =
    useState<TherapistPreference>('Tidak ada preferensi');
  const [customerName, setCustomerName] = useState('');
  const [locationNote, setLocationNote] = useState('');

  const whatsappUrl = buildWhatsappUrl({
    serviceName: selectedService,
    therapistPreference,
    customerName,
    locationNote,
  });

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-heading"
      className="bg-[#1C382D] text-[#FAF9F6] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#C8D8D0]">Pemesanan Langsung · Buka 24 Jam</p>
              <h2
                id="kontak-heading"
                className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] mt-2 text-balance"
              >
                Pesan Terapis Profesional Langsung ke Lokasi Anda
              </h2>
            </div>

            <p className="text-[15px] leading-relaxed text-[#D8E2DC] max-w-md">
              {BRAND_NAME} melayani khusus panggilan ke rumah, hotel, apartemen, maupun villa.
              Untuk informasi ketersediaan terapis dan detail layanan, silakan langsung hubungi kami
              melalui WhatsApp resmi.
            </p>

            <div className="pt-4 border-t border-white/15 space-y-4">
              <div className="flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-[#B7CEC2] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#C8D8D0]">WhatsApp Resmi</p>
                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-semibold tracking-tight text-white hover:text-[#B7CEC2] transition-colors tabular-nums"
                  >
                    {formatWhatsappDisplay()}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#B7CEC2] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#C8D8D0]">Jam Operasional</p>
                  <p className="text-sm font-medium text-white">Buka Setiap Hari · 24 Jam Non-Stop</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Home className="w-5 h-5 text-[#B7CEC2] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#C8D8D0]">Sistem Layanan</p>
                  <p className="text-sm font-medium text-white">
                    Khusus Panggilan (Home, Hotel &amp; Apartemen)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-[#B7CEC2] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#C8D8D0]">Tamu</p>
                  <p className="text-sm font-medium text-white">
                    Terapis Profesional untuk Pria &amp; Wanita
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FAF9F6] text-[#1C211E] rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1C211E]">
              Format Cepat WhatsApp
            </h3>
            <p className="text-sm text-[#545E58] mt-1">
              Lengkapi pilihan singkat di bawah untuk mengirim pesan reservasi otomatis tanpa perlu
              mengetik ulang.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="booking-service-select"
                  className="block text-sm font-medium text-[#1C211E] mb-1.5"
                >
                  Pilih Layanan
                </label>
                <select
                  id="booking-service-select"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg text-[#1C211E] focus:outline-none focus:border-[#214235] focus:ring-1 focus:ring-[#214235]"
                >
                  {SERVICE_SPECS.map((service) => (
                    <option key={service.id} value={service.name}>
                      {service.order}. {service.name} — {service.subtitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#1C211E] mb-1.5">
                  Preferensi Terapis
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {THERAPIST_OPTIONS.map((option) => {
                    const isActive = therapistPreference === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTherapistPreference(option)}
                        className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#214235] text-[#FAF9F6] border-[#214235]'
                            : 'bg-white text-[#1C211E] border-[#D4D0C7] hover:border-[#214235]'
                        }`}
                      >
                        {option === 'Tidak ada preferensi' ? 'Bebas / Tersedia' : option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name-input"
                    className="block text-sm font-medium text-[#1C211E] mb-1.5"
                  >
                    Nama (Opsional)
                  </label>
                  <input
                    id="booking-name-input"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama panggilan Anda"
                    className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg text-[#1C211E] placeholder:text-[#7A847E] focus:outline-none focus:border-[#214235] focus:ring-1 focus:ring-[#214235]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-location-input"
                    className="block text-sm font-medium text-[#1C211E] mb-1.5"
                  >
                    Lokasi / Area (Opsional)
                  </label>
                  <input
                    id="booking-location-input"
                    type="text"
                    value={locationNote}
                    onChange={(e) => setLocationNote(e.target.value)}
                    placeholder="Rumah, Hotel, atau Apartemen"
                    className="w-full min-h-[46px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg text-[#1C211E] placeholder:text-[#7A847E] focus:outline-none focus:border-[#214235] focus:ring-1 focus:ring-[#214235]"
                  />
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <WhatsAppOfficialIcon className="w-5 h-5 shrink-0" />
                <span>Kirim Pemesanan ke WhatsApp</span>
              </a>

              <p className="text-xs text-[#545E58] text-center">
                Konfirmasi ketersediaan &amp; informasi lengkap langsung bersama admin di WhatsApp{' '}
                <span className="font-medium text-[#1C211E] tabular-nums">
                  {formatWhatsappDisplay()}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
