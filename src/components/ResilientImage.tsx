import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Simani Real Estate Services',
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#101C32] via-[#173B68] to-[#101C32] text-[#E8D6A8] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-3 text-[#D6B46A]" strokeWidth={1.5} />
        <p className="font-display text-base text-[#FAF8F2] max-w-xs">{fallbackTitle}</p>
        <p className="text-xs text-[#E8D6A8]/80 mt-1">Kitutu Chache North, Kenya</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
