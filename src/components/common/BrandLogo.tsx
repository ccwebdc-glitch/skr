import React from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'vertical' | 'icon' | 'full';
  theme?: 'light' | 'dark';
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const BrandIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 40 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-white shadow-xs ${className}`}
    >
      <img
        src="/logo.jpg"
        alt="EduMentro Emblem"
        className="w-auto h-full max-w-none object-cover object-left scale-125 -translate-x-[2%]"
      />
    </div>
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
    xs: 'h-7 max-h-7',
    sm: 'h-8 max-h-8',
    md: 'h-9 sm:h-10 max-h-10',
    lg: 'h-11 sm:h-12 max-h-12',
    xl: 'h-14 sm:h-16 max-h-16'
  };

  if (variant === 'icon') {
    const iconSizeMap = {
      xs: 28,
      sm: 34,
      md: 42,
      lg: 52,
      xl: 64
    };
    return <BrandIcon size={iconSizeMap[size]} className={className} />;
  }

  return (
    <div
      className={`inline-flex items-center transition-transform group-hover:scale-[1.02] ${
        isDark ? 'bg-white px-2.5 py-1 rounded-xl shadow-sm' : ''
      } ${className}`}
    >
      <img
        src="/logo.jpg"
        alt="EduMentro - Medical & Professional Admissions"
        className={`w-auto ${heightClasses[size]} object-contain`}
      />
    </div>
  );
};

