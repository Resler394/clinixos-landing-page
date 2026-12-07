import React from 'react';

interface ClinixLogoProps {
  size?: 'sm' | 'md';
  variant?: 'default' | 'compact';
  onDark?: boolean;
}

export const ClinixLogo: React.FC<ClinixLogoProps> = ({
  size = 'md',
  variant = 'default',
  onDark = false,
}) => {
  if (variant === 'compact') {
    const iconSize = size === 'sm' ? 'w-5 h-5' : 'w-7 h-7';
    return (
      <span className="inline-flex items-center select-none shrink-0" aria-hidden="true">
        <svg viewBox="0 0 40 36" className={iconSize} fill="none">
          <defs>
            <linearGradient id="clinixos-c-grad" x1="2" y1="2" x2="36" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#1652E8" />
            </linearGradient>
          </defs>
          <path
            d="M22.5 2C11.2 2 2 9.2 2 18s9.2 16 20.5 16c4.8 0 9.4-1.3 12.8-3.7 1.1-.8 1.2-2.4.1-3.3l-4.2-3.4c-.9-.7-2.1-.7-3.1-.1-1.6.9-3.6 1.5-5.6 1.5-3.4 0-6.3-1.4-7.8-3.5h2.6c1 0 1.8-.8 1.8-1.8v-3.4c0-1-.8-1.8-1.8-1.8h-2.6c1.5-2.1 4.4-3.5 7.8-3.5 2 0 4 .6 5.6 1.5 1 .6 2.2.6 3.1-.1l4.2-3.4c1.1-.9 1-2.5-.1-3.3C31.9 3.3 27.3 2 22.5 2Z"
            fill="url(#clinixos-c-grad)"
          />
          <rect x="11.5" y="10.8" width="4.4" height="14.4" rx="1.2" fill="#FFFFFF" />
          <rect x="6.5" y="15.8" width="14.4" height="4.4" rx="1.2" fill="#FFFFFF" />
        </svg>
      </span>
    );
  }

  const heightClass = size === 'sm' ? 'h-5 sm:h-6' : 'h-8 sm:h-9';

  return (
    <span
      className={`inline-flex items-center select-none shrink-0 ${
        onDark ? 'bg-white px-2 py-1 rounded-lg' : ''
      }`}
    >
      <img
        src="/assets/aistudio/image_42c39965.png"
        alt="Clinixos"
        className={`${heightClass} w-auto max-w-full object-contain block`}
      />
    </span>
  );
};
