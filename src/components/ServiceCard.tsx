import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/services';
import { buildWhatsappUrl } from '../utils/booking';
import { WhatsAppOfficialIcon } from './Icons';
import { SmartImage } from './SmartImage';

interface ServiceCardProps {
  service: ServiceItem;
  className?: string;
  imageAspectClass?: string;
  onSelect: (service: ServiceItem) => void;
}

export function ServiceCard({
  service,
  className = '',
  imageAspectClass = 'aspect-[4/3]',
  onSelect,
}: ServiceCardProps) {
  const directWhatsappUrl = buildWhatsappUrl({ serviceName: service.name });

  return (
    <article
      className={`group flex flex-col bg-[#F5F3EE] border border-[#E0DDD4] rounded-2xl overflow-hidden transition-colors duration-200 hover:border-[#C5C0B5] ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect(service)}
        className="text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#214235]"
        aria-label={`Lihat detail layanan ${service.name}`}
      >
        <SmartImage
          src={service.image}
          alt={service.imageAlt}
          fallbackLabel={service.name}
          containerClassName={`w-full ${imageAspectClass}`}
          className="w-full h-full object-cover group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <p className="text-xs text-[#545E58] flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
          <span className="font-semibold text-[#214235]">{service.order}.</span>
          <span>{service.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{service.audienceLabel}</span>
        </p>

        <h3 className="font-display text-2xl sm:text-[26px] leading-snug font-semibold text-[#1C211E] mt-2">
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="text-left hover:text-[#214235] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235] rounded"
          >
            {service.name}
          </button>
        </h3>

        <p className="text-xs font-medium text-[#214235] mt-0.5">{service.subtitle}</p>

        <p className="text-sm leading-relaxed text-[#545E58] mt-3 flex-1">
          {service.shortDescription}
        </p>

        <div className="flex items-center justify-between gap-3 pt-4 mt-5 border-t border-[#E0DDD4]">
          <button
            type="button"
            onClick={() => onSelect(service)}
            className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[#1C211E] hover:text-[#214235] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235] rounded"
          >
            <span>Lihat Detail</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pesan ${service.name} via WhatsApp`}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#214235] hover:bg-[#183228] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214235]"
          >
            <WhatsAppOfficialIcon className="w-4 h-4 shrink-0" />
            <span>Pesan</span>
          </a>
        </div>
      </div>
    </article>
  );
}
