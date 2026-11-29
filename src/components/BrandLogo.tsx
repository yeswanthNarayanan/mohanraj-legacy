'use client';

import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function BrandLogo({ className = '', size = 'md' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  // Size configurations
  const sizeClasses = {
    sm: 'w-7 h-7 sm:w-8 sm:h-8 text-xs',
    md: 'w-8 h-8 sm:w-9 sm:h-9 text-sm',
    lg: 'w-10 h-10 sm:w-12 sm:h-12 text-base',
  };

  const currentSizeClass = sizeClasses[size];

  if (imageFailed) {
    // Elegant Luxury SVG Monogram Crest (Never breaks, instant render)
    return (
      <div
        className={`relative rounded-full flex-shrink-0 flex items-center justify-center shadow-xs border border-[#D4AF37]/50 bg-gradient-to-br from-[#8F271B] via-[#751B10] to-[#450A05] text-[#FBF6ED] overflow-hidden select-none ${currentSizeClass} ${className}`}
        aria-label="Mohanraj Legacy Emblem"
      >
        {/* Subtle inner gold ring */}
        <div className="absolute inset-[1.5px] rounded-full border border-[#D4AF37]/30 pointer-events-none" />

        {/* Serif Monogram */}
        <span className="font-serif font-black tracking-tight leading-none text-[#F6EBE7] drop-shadow-xs">
          ML
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-full overflow-hidden flex-shrink-0 border border-[#c06c54]/30 shadow-xs bg-[#FAF5EE] group-hover:scale-105 transition-transform ${currentSizeClass} ${className}`}
    >
      <img
        src="/brand-icon.png"
        alt="Mohanraj Legacy Emblem"
        className="w-full h-full object-cover"
        onError={() => setImageFailed(true)}
      />
    </div>
  );
}
