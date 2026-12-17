import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  index?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  index,
  align = 'left',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClass}`}>
      <div className="flex items-center gap-3 mb-3">
        {index && (
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#C4912C] uppercase">
            [{index}]
          </span>
        )}
        <span
          className={`font-mono text-[11px] tracking-[0.22em] uppercase ${
            isDark ? 'text-[#B8B2A6]' : 'text-[#5D5952]'
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.12] tracking-[-0.01em] ${
          isDark ? 'text-[#F6F3ED]' : 'text-[#191815]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.04rem] leading-relaxed ${
            isDark ? 'text-[#B8B2A6]' : 'text-[#5D5952]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
