import React, { useState } from 'react';
import { Factory } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B2A4A] via-[#123861] to-[#081F38] text-white/80 p-6 select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Factory className="w-9 h-9 text-[#F28C28] mb-2 opacity-90" strokeWidth={1.6} />
        <span className="text-xs font-medium tracking-wide text-center text-white/75 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
