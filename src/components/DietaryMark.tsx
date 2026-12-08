import React from 'react';
import { Flame } from 'lucide-react';
import type { DietaryType, SpiceLevel } from '../types/menu';

export const DietaryMark: React.FC<{
  type: DietaryType;
  showLabel?: boolean;
  darkSurface?: boolean;
}> = ({ type, showLabel = false, darkSurface = false }) => {
  const isVeg = type === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5" title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
      <span
        aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[3px] border-[1.5px] ${
          isVeg
            ? darkSurface
              ? 'border-emerald-400 bg-emerald-400/15'
              : 'border-emerald bg-emerald/10'
            : darkSurface
              ? 'border-[#F07D5F] bg-[#F07D5F]/15'
              : 'border-terracotta bg-terracotta/10'
        }`}
      >
        {isVeg ? (
          <span
            className={`h-2 w-2 rounded-full ${darkSurface ? 'bg-emerald-300' : 'bg-emerald'}`}
          />
        ) : (
          <svg
            viewBox="0 0 10 10"
            className={`h-2.5 w-2.5 ${darkSurface ? 'fill-[#F07D5F]' : 'fill-terracotta'}`}
          >
            <polygon points="5,1.5 9,8.5 1,8.5" />
          </svg>
        )}
      </span>
      {showLabel && (
        <span
          className={`text-xs font-medium ${
            isVeg
              ? darkSurface
                ? 'text-emerald-300'
                : 'text-emerald'
              : darkSurface
                ? 'text-[#F4937A]'
                : 'text-terracotta'
          }`}
        >
          {isVeg ? 'Pure Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
};

export const SpiceMeter: React.FC<{
  level: SpiceLevel;
  compact?: boolean;
  darkSurface?: boolean;
}> = ({ level, compact = false, darkSurface = false }) => {
  const labels = ['Cooling / Sweet', 'Mild', 'Balanced', 'Bold Spice', 'Fiery Mirchi'];
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs ${
        darkSurface ? 'text-ivory-muted' : 'text-muted-ink'
      }`}
      title={`Heat: ${labels[level]}`}
    >
      <span className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4].map((step) => (
          <Flame
            key={step}
            className={`h-3 w-3 ${
              step <= level
                ? darkSurface
                  ? 'fill-[#F07D5F] text-[#F07D5F]'
                  : 'fill-terracotta text-terracotta'
                : darkSurface
                  ? 'text-ivory-muted/35'
                  : 'text-ink/20'
            }`}
          />
        ))}
      </span>
      {!compact && <span className="font-mono text-[11px]">{labels[level]}</span>}
    </span>
  );
};
