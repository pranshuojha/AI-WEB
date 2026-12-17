import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

/**
 * Refined architectural vector lockup inspired by Dream Drafter's
 * interlocked dD monogram and drafting-grid heritage.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const isDark = variant === 'dark';
  const primaryText = isDark ? 'text-[#F6F3ED]' : 'text-[#191815]';
  const subText = isDark ? 'text-[#B8B2A6]' : 'text-[#5D5952]';
  const dRightFill = isDark ? '#EAE4D9' : '#3A3834';
  const strokeTone = isDark ? '#161513' : '#191815';
  const gridStroke = isDark ? 'rgba(246,243,237,0.22)' : 'rgba(25,24,21,0.18)';

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle drafting corner ticks */}
        <path
          d="M2 8V2H8M40 2H46V8M46 40V46H40M8 46H2V40"
          stroke={gridStroke}
          strokeWidth="1"
        />
        {/* Lowercase 'd' in Architectural Brass/Ochre */}
        <path
          d="M22 7L17.5 10V20.5H11C7.686 20.5 5 23.186 5 26.5V31.5C5 34.814 7.686 37.5 11 37.5L22 43V7Z"
          fill="#C4912C"
          stroke={strokeTone}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 24.5H11.5C10.119 24.5 9 25.619 9 27V31C9 32.381 10.119 33.5 11.5 33.5H17.5V24.5Z"
          fill={isDark ? '#161513' : '#F6F3ED'}
          stroke={strokeTone}
          strokeWidth="1.1"
        />
        {/* Uppercase 'D' in Architectural Graphite / Limestone */}
        <path
          d="M22 7L35.5 12.2C39.918 13.899 42.5 17.5 42.5 22.5V27.5C42.5 32.5 39.918 36.101 35.5 37.8L22 43V7Z"
          fill={dRightFill}
          stroke={strokeTone}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 14.5L33.5 17.1C35.8 17.95 37.2 20 37.2 22.8V27.2C37.2 30 35.8 32.05 33.5 32.9L26.5 35.5V14.5Z"
          fill={isDark ? '#161513' : '#F6F3ED'}
          stroke={strokeTone}
          strokeWidth="1.1"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-[1.25rem] sm:text-[1.35rem] font-semibold tracking-[0.14em] uppercase ${primaryText}`}
          >
            Dream Drafter
          </span>
          <span
            className={`font-mono text-[9px] tracking-[0.26em] uppercase mt-1 ${subText}`}
          >
            Interior Architecture
          </span>
        </div>
      )}
    </div>
  );
};
