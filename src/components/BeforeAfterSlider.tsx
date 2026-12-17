import React, { useState, useRef } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = '01 · Raw Architectural Shell',
  afterLabel = '02 · Completed Sanctuary',
}) => {
  const [position, setPosition] = useState(54);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(94, Math.max(6, next)));
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        className="relative w-full aspect-[16/9] overflow-hidden select-none cursor-ew-resize border border-[#191815]/15 bg-[#22201D] group"
        role="slider"
        aria-label="Compare before renovation shell and completed interior design"
        aria-valuemin={6}
        aria-valuemax={94}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(6, p - 4));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(94, p + 4));
        }}
      >
        {/* After (Base layer) */}
        <img
          src={afterImage}
          alt="Completed Dream Drafter living space"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />

        {/* Before (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt="Pre-renovation raw architectural shell"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#161513]/85 backdrop-blur-sm text-[#F6F3ED] font-mono text-[10px] tracking-[0.18em] uppercase border border-white/15 pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#F6F3ED]/90 backdrop-blur-sm text-[#191815] font-mono text-[10px] tracking-[0.18em] uppercase border border-[#191815]/15 pointer-events-none">
          {afterLabel}
        </span>

        {/* Divider line + Brass Handle */}
        <div
          className="absolute inset-y-0 z-20 w-[2px] bg-[#D6A542] shadow-[0_0_16px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#161513] border-2 border-[#D6A542] text-[#F6F3ED] flex items-center justify-center shadow-xl transition-transform duration-150 group-hover:scale-105">
            <MoveHorizontal className="w-4 h-4 text-[#D6A542]" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5D5952]">
        <span className="font-mono tracking-[0.12em] uppercase text-[11px]">
          Drag slider or use arrow keys to inspect spatial transformation
        </span>
        <span className="font-mono text-[11px] text-[#191815]">
          {Math.round(position)}% Shell / {Math.round(100 - position)}% Executed
        </span>
      </div>
    </div>
  );
};
