import React, { useState } from 'react';
import { Package } from 'lucide-react';

interface ImageFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackText?: string;
  className?: string;
  aspectRatio?: string;
  objectFit?: 'cover' | 'contain';
  containerBg?: string;
}

export const ImageFallback: React.FC<ImageFallbackProps> = ({
  src,
  alt,
  fallbackText,
  className = '',
  aspectRatio = 'aspect-4/3',
  objectFit = 'cover',
  containerBg = 'bg-[#181512]',
  loading = 'eager',
  decoding = 'async',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full min-h-[160px] bg-[#181512] text-[#FAF6F0] flex flex-col items-center justify-center p-6 text-center border border-[#28231D] ${aspectRatio} ${className}`}
      >
        <Package className="w-6 h-6 text-[#FDAA27] mb-2 opacity-85" />
        <span className="font-serif text-xs font-semibold uppercase tracking-widest text-[#FAF6F0]">
          AFANDI INTERNATIONAL
        </span>
        <span className="font-sans text-xs text-[#9E9486] mt-1 max-w-[200px] line-clamp-2">
          {fallbackText || 'Product Specification'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${containerBg} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        decoding={decoding}
        onError={() => setHasError(true)}
        className={`w-full h-full ${
          objectFit === 'contain' ? 'object-contain p-2.5' : 'object-cover'
        }`}
        {...props}
      />
    </div>
  );
};
