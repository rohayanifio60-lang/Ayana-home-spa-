import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel = 'Ayana Home Spa',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE7E0] via-[#F2F0EB] to-[#DCE4DF] text-[#214235] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="font-display text-lg font-medium tracking-tight">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E9E6DF] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${className} transition-transform duration-500 ease-out`}
      />
    </div>
  );
}
