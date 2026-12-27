import { useState } from 'react';
import { Droplets } from 'lucide-react';
import type { Flavor } from '../data/flavors';

interface FlavorImageCardProps {
  flavor: Flavor;
  className?: string;
  priority?: boolean;
}

export function FlavorImageCard({
  flavor,
  className = '',
  priority = false,
}: FlavorImageCardProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
        style={{
          background: flavor.fallbackGradient,
          boxShadow: `${flavor.cardShadow}, 0 0 0 1px ${flavor.cardRing}`,
        }}
      >
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={{ color: flavor.ink }}
        >
          <Droplets className="h-10 w-10 opacity-70" aria-hidden="true" />
          <p className="font-display text-lg font-semibold">{flavor.name}</p>
          <p className="text-xs opacity-75">{flavor.subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex min-h-0 items-center justify-center ${className}`}
    >
      <img
        src={flavor.image}
        alt={`Kaleng minuman Bozzz rasa ${flavor.name}`}
        referrerPolicy="no-referrer"
        draggable={false}
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="h-full max-h-full w-auto max-w-full object-contain object-center select-none pointer-events-none transition-[filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: `translateX(${flavor.canOffsetX}%)`,
          filter: flavor.isDarkTheme
            ? 'drop-shadow(0 10px 16px rgba(0, 0, 0, 0.34)) drop-shadow(0 28px 42px rgba(0, 0, 0, 0.42)) saturate(1.04) contrast(1.03)'
            : 'drop-shadow(0 8px 14px rgba(42, 30, 12, 0.16)) drop-shadow(0 24px 36px rgba(42, 30, 12, 0.22)) saturate(1.04) contrast(1.02)',
        }}
      />
    </div>
  );
}
