import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark' | 'light' | 'auto';
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  showTagline = false,
  size = 'md',
}) => {
  const isLight = variant !== 'dark';

  const sizeConfig = {
    sm: {
      img: 'h-7 md:h-8',
      title: 'text-sm md:text-base',
      tagline: 'text-[10px]',
    },
    md: {
      img: 'h-9 md:h-10',
      title: 'text-base sm:text-lg',
      tagline: 'text-[11px]',
    },
    lg: {
      img: 'h-11 sm:h-13',
      title: 'text-xl sm:text-2xl',
      tagline: 'text-xs',
    },
  };

  const currentSize = sizeConfig[size];

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDAA27] shrink-0 whitespace-nowrap ${className}`}
    >
      <div className={`relative ${currentSize.img} w-auto shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]`}>
        <img
          src="/images/logo/brand-logo.png"
          alt="AFANDI INTERNATIONAL"
          loading="eager"
          decoding="async"
          className="h-full w-auto object-contain"
        />
      </div>

      <div className="flex flex-col justify-center">
        <span
          className={`font-serif font-semibold tracking-[0.1em] leading-none uppercase transition-colors duration-200 ${currentSize.title} ${
            isLight
              ? 'text-[#FAF6F0] group-hover:text-[#FDAA27]'
              : 'text-[#12100E] group-hover:text-[#D98A10]'
          }`}
        >
          AFANDI INTERNATIONAL
        </span>
        {showTagline && (
          <span
            className={`font-sans font-medium tracking-[0.14em] uppercase mt-1 ${currentSize.tagline} ${
              isLight ? 'text-[#9E9486]' : 'text-[#6E6457]'
            }`}
          >
            Quality in Every Detail
          </span>
        )}
      </div>
    </Link>
  );
};
