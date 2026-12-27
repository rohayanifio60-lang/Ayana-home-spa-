import { useEffect, useState } from 'react';
import { Check, Clock, Hand, Users, X } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import {
  buildWhatsappUrl,
  formatWhatsappDisplay,
  type TherapistPreference,
} from '../utils/booking';
import { WhatsAppOfficialIcon } from './Icons';
import { SmartImage } from './SmartImage';

interface ServiceDetailSheetProps {
  service: ServiceItem | null;
  onClose: () => void;
}

const PREFERENCES: TherapistPreference[] = [
  'Tidak ada preferensi',
  'Terapis Wanita',
  'Terapis Pria',
];

export function ServiceDetailSheet({ service, onClose }: ServiceDetailSheetProps) {
  const [preference, setPreference] = useState<TherapistPreference>('Tidak ada preferensi');
  const [locationNote, setLocationNote] = useState('');

  useEffect(() => {
    if (!service) return;
    setPreference('Tidak ada preferensi');
    setLocationNote('');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const bookingUrl = buildWhatsappUrl({
    serviceName: service.name,
    therapistPreference: preference,
    locationNote,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
    >
      <div
        className="absolute inset-0 bg-[#141A16]/60 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full md:max-w-2xl max-h-[92vh] bg-[#FAF9F6] text-[#1C211E] rounded-t-3xl md:rounded-2xl overflow-hidden flex flex-col shadow-2xl animate-sheet-up">
        <div className="md:hidden pt-3 pb-1 flex justify-center shrink-0" aria-hidden="true">
          <span className="w-10 h-1 rounded-full bg-[#D1CCC2]" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail layanan"
          className="absolute top-3 right-3 md:top-4 md:right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF9F6]/90 text-[#1C211E] hover:bg-white transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1">
          <SmartImage
            src={service.image}
            alt={service.imageAlt}
            fallbackLabel={service.name}
            containerClassName="w-full aspect-[16/9] md:aspect-[21/9] md:max-h-[260px]"
          />

          <div className="p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#545E58] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{service.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{service.durationLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{service.audienceLabel}</span>
              </p>
              <h2
                id="service-detail-title"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C211E] mt-1"
              >
                {service.name}
              </h2>
              <p className="text-sm font-medium text-[#214235] mt-0.5">{service.subtitle}</p>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#545E58]">
              {service.fullDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E0DDD4]">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#214235] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#545E58]">Waktu Layanan</p>
                  <p className="text-sm font-semibold text-[#1C211E] leading-snug">Buka 24 Jam</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#214235] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#545E58]">Untuk Tamu</p>
                  <p className="text-sm font-semibold text-[#1C211E] leading-snug">
                    Pria &amp; Wanita
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Hand className="w-4 h-4 text-[#214235] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#545E58]">Tekanan Pijat</p>
                  <p className="text-sm font-semibold text-[#1C211E] leading-snug">
                    {service.pressureLevel || 'Dapat Disesuaikan'}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#1C211E] mb-3">Manfaat Utama</h3>
              <ul className="space-y-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#545E58]">
                    <Check className="w-4 h-4 text-[#214235] mt-0.5 shrink-0" strokeWidth={2.2} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#1C211E] mb-2">Area Fokus</h3>
              <p className="text-sm text-[#545E58]">{service.focusAreas.join(' · ')}</p>
            </div>

            <div className="pt-4 border-t border-[#E0DDD4] space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#1C211E] mb-2">
                  Preferensi Terapis (Opsional)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {PREFERENCES.map((item) => {
                    const active = preference === item;
                    const shortLabel =
                      item === 'Tidak ada preferensi'
                        ? 'Bebas'
                        : item === 'Terapis Wanita'
                          ? 'Wanita'
                          : 'Pria';
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setPreference(item)}
                        className={`min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#214235] text-[#FAF9F6] border-[#214235]'
                            : 'bg-[#FAF9F6] text-[#1C211E] border-[#E0DDD4] hover:border-[#214235]'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sheet-location-input"
                  className="block text-sm font-semibold text-[#1C211E] mb-1.5"
                >
                  Lokasi Panggilan (Opsional)
                </label>
                <input
                  id="sheet-location-input"
                  type="text"
                  value={locationNote}
                  onChange={(e) => setLocationNote(e.target.value)}
                  placeholder="Contoh: Apartemen, Hotel, atau Alamat Rumah"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C7] rounded-lg text-[#1C211E] placeholder:text-[#7A847E] focus:outline-none focus:border-[#214235] focus:ring-1 focus:ring-[#214235]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 p-4 sm:px-7 sm:py-5 border-t border-[#E0DDD4] bg-[#FAF9F6] pb-safe">
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors active:scale-[0.99]"
          >
            <WhatsAppOfficialIcon className="w-5 h-5 shrink-0" />
            <span>Pesan {service.name} via WhatsApp</span>
          </a>
          <p className="text-center text-xs text-[#545E58] mt-2">
            Langsung terhubung ke {formatWhatsappDisplay()} · Informasi layanan via chat
          </p>
        </div>
      </div>
    </div>
  );
}
