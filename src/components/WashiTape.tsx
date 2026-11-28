import React from 'react';

interface WashiTapeProps {
  color?: 'pink' | 'sage' | 'lavender' | 'kraft';
  className?: string;
  angle?: number;
  width?: string;
}

export const WashiTape: React.FC<WashiTapeProps> = ({
  color = 'pink',
  className = '',
  angle = -3,
  width = 'w-24',
}) => {
  const colorStyles = {
    pink: 'bg-[#F2BAC0]/80 border-t border-b border-[#E8A5A5]/40 shadow-sm',
    sage: 'bg-[#C5D2B7]/80 border-t border-b border-[#9AA887]/40 shadow-sm',
    lavender: 'bg-[#D7CEE5]/80 border-t border-b border-[#C3B6DB]/40 shadow-sm',
    kraft: 'bg-[#E5D5C0]/85 border-t border-b border-[#C9B69B]/40 shadow-sm',
  };

  const patternStyles = {
    pink: 'repeating-linear-gradient(45deg, rgba(232,165,165,0.25), rgba(232,165,165,0.25) 6px, transparent 6px, transparent 12px)',
    sage: 'repeating-linear-gradient(-45deg, rgba(154,168,135,0.25), rgba(154,168,135,0.25) 6px, transparent 6px, transparent 12px)',
    lavender: 'repeating-linear-gradient(45deg, rgba(195,182,219,0.25), rgba(195,182,219,0.25) 6px, transparent 6px, transparent 12px)',
    kraft: 'repeating-linear-gradient(90deg, rgba(200,180,150,0.15), rgba(200,180,150,0.15) 3px, transparent 3px, transparent 6px)',
  };

  return (
    <div
      className={`h-5 ${width} relative pointer-events-none z-20 backdrop-blur-[1px] transition-transform duration-300 ${colorStyles[color]} ${className}`}
      style={{
        transform: `rotate(${angle}deg)`,
        backgroundImage: patternStyles[color],
      }}
    >
      {/* Jagged left edge */}
      <div 
        className="absolute left-[-4px] top-0 bottom-0 w-[4px]"
        style={{
          background: 'inherit',
          clipPath: 'polygon(100% 0%, 0% 25%, 100% 50%, 0% 75%, 100% 100%)'
        }}
      />
      {/* Jagged right edge */}
      <div 
        className="absolute right-[-4px] top-0 bottom-0 w-[4px]"
        style={{
          background: 'inherit',
          clipPath: 'polygon(0% 0%, 100% 25%, 0% 50%, 100% 75%, 0% 100%)'
        }}
      />
    </div>
  );
};

