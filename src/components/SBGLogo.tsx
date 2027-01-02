import React from 'react';

interface SBGLogoProps {
  variant?: 'emblem' | 'full' | 'inline';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const SBGLogo: React.FC<SBGLogoProps> = ({
  variant = 'emblem',
  className = '',
  size = 'md',
}) => {
  const sizeMap = {
    sm: { imgH: 'h-5', container: 'p-1 rounded-lg', text: 'text-sm' },
    md: { imgH: 'h-7', container: 'p-1.5 rounded-lg', text: 'text-base' },
    lg: { imgH: 'h-10', container: 'p-2 rounded-xl', text: 'text-lg' },
    xl: { imgH: 'h-14', container: 'p-2 rounded-xl', text: 'text-xl' },
  };

  const currentSize = sizeMap[size];

  if (variant === 'emblem' || variant === 'full') {
    return (
      <div
        className={`inline-flex items-center justify-center shrink-0 bg-night border border-white/12 ${currentSize.container} ${className}`}
      >
        <img
          src="/brand/sbg-emblem-black.png"
          alt="AWS SBG PICT"
          className={`${currentSize.imgH} w-auto object-contain`}
          loading="eager"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <div
        className={`inline-flex items-center justify-center bg-night border border-white/12 ${currentSize.container}`}
      >
        <img
          src="/brand/sbg-emblem-black.png"
          alt="AWS SBG PICT"
          className={`${currentSize.imgH} w-auto object-contain`}
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-anton tracking-normal text-sky-ink ${currentSize.text}`}>
          Cloud City
        </span>
        <span className="text-xs font-mono text-sky-dim">AWS SBG PICT</span>
      </div>
    </div>
  );
};
