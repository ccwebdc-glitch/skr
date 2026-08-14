import React from 'react';
import logoImage from '../../assets/logo.jpg';

interface BrandLogoProps {
  variant?: 'horizontal' | 'vertical' | 'icon' | 'full';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const BrandIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 36 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="edumentro-swirl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E21D27" />
          <stop offset="100%" stopColor="#C4101A" />
        </linearGradient>
      </defs>
      <g transform="translate(10, 10)">
        <path
          d="M 70 8 C 31.5 8 0 39.5 0 78 C 0 116.5 31.5 148 70 148 C 98.8 148 123.2 130.6 133.8 105.8 C 136.2 100.2 131.5 94.2 125.2 95.2 C 112.2 97.4 99.8 92.8 90.8 84 C 69.2 62.5 82 26 112.5 21.2 C 118 20.4 120.4 13.5 116.2 9.6 C 103.2 2.2 87.2 8 70 8 Z"
          fill="url(#edumentro-swirl-grad)"
        />
        <path
          d="M 70 10 C 107.5 10 138 40.5 138 78 C 138 115.5 107.5 146 70 146 C 32.5 146 2 115.5 2 78 C 2 40.5 32.5 10 70 10 Z"
          fill="url(#edumentro-swirl-grad)"
        />
        <path
          d="M 74 34 C 51 34 34 51.5 33 75 C 32 98.5 50.5 116 74 116 C 92.5 116 107.5 105.5 113.8 90 C 115.2 86.5 112.2 83 108.5 83 L 55 83 C 56.5 64.5 67.5 49 84 49 C 94.2 49 102 54.5 107 62.5 C 109 65.5 112.8 66.5 115.8 64.5 L 119.5 61.5 C 122.5 59 122 54.2 119 51 C 107.5 39.8 92 34 74 34 Z M 54 71 C 55.5 58 64 46.5 77.5 46.5 C 88.8 46.5 96.5 54.8 98 71 L 54 71 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 60 69 C 60.5 59 67 51.5 77.5 51.5 C 88 51.5 93.5 59 94 69 L 60 69 Z"
          fill="url(#edumentro-swirl-grad)"
        />
      </g>
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  className = '',
  size = 'md',
}) => {
  const isDark = theme === 'dark';

  const heightClasses = {
    xs: 'h-7 sm:h-8',
    sm: 'h-8 sm:h-9',
    md: 'h-9 sm:h-10 lg:h-11',
    lg: 'h-11 sm:h-12',
    xl: 'h-14 sm:h-16'
  };

  if (variant === 'icon') {
    const iconSizeMap = {
      xs: 26,
      sm: 30,
      md: 38,
      lg: 48,
      xl: 60
    };
    return <BrandIcon size={iconSizeMap[size]} className={className} />;
  }

  return (
    <div
      className={`inline-flex items-center transition-transform duration-200 group-hover:scale-[1.02] ${
        isDark
          ? 'bg-white/95 px-2.5 py-1 rounded-xl shadow-xs border border-slate-700/40 backdrop-blur-xs'
          : ''
      } ${className}`}
    >
      <img
        src={logoImage}
        alt="EduMentro - Medical & Professional Admissions"
        loading="eager"
        decoding="async"
        className={`w-auto ${heightClasses[size]} object-contain max-w-full block select-none`}
        style={{ aspectRatio: '1080 / 251' }}
        onError={(e) => {
          // Fallback to public root path if bundled path ever encounters edge-case
          const target = e.currentTarget;
          if (!target.src.endsWith('/logo.jpg')) {
            target.src = '/logo.jpg';
          }
        }}
      />
    </div>
  );
};

