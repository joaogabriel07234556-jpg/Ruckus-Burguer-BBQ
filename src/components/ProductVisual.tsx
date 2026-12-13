import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { MenuItem } from '../types/order';

interface ProductVisualProps {
  item: MenuItem;
}

export function ProductVisual({ item }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (item.visualType === 'beverage-graphic' || !item.image || imgError) {
    if (item.category === 'bebidas') {
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B1714] via-[#13110F] to-[#24120D]">
          <svg
            aria-hidden="true"
            viewBox="0 0 240 180"
            className="h-36 w-48"
            fill="none"
          >
            {/* Subtle glowing ember backdrop */}
            <circle cx="120" cy="96" r="56" fill="#D95D24" fillOpacity="0.10" />
            <circle cx="120" cy="96" r="36" fill="#8B1E1E" fillOpacity="0.16" />
            {/* Stylized cold glass bottle & ice glass */}
            <rect
              x="76"
              y="46"
              width="34"
              height="94"
              rx="6"
              fill="#1E1A17"
              stroke="#D95D24"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <path
              d="M84 46V31C84 28.8 85.8 27 88 27H98C100.2 27 102 28.8 102 31V46"
              fill="#1E1A17"
              stroke="#D95D24"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <rect x="81" y="72" width="24" height="44" rx="2" fill="#8B1E1E" fillOpacity="0.65" />
            {/* Tumbler glass with straw */}
            <path
              d="M126 68H166L160 136C159.7 138.3 157.8 140 155.5 140H136.5C134.2 140 132.3 138.3 132 136L126 68Z"
              fill="#1E1A17"
              stroke="#EAE0D2"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            <path
              d="M130 86H162L157.5 135H134.5L130 86Z"
              fill="#D95D24"
              fillOpacity="0.4"
            />
            <rect
              x="136"
              y="92"
              width="10"
              height="10"
              rx="2"
              transform="rotate(-12 136 92)"
              fill="#F2EAE0"
              fillOpacity="0.35"
            />
            <rect
              x="146"
              y="104"
              width="9"
              height="9"
              rx="2"
              transform="rotate(14 146 104)"
              fill="#F2EAE0"
              fillOpacity="0.28"
            />
            <path
              d="M150 68L161 36H172"
              stroke="#D95D24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sr-only">{item.imageAlt}</span>
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1C1916] to-[#12100E] p-4 text-center">
        <Utensils className="h-8 w-8 text-[#D95D24]" aria-hidden="true" />
        <span className="text-xs font-medium text-[#C9B8A3]">{item.name}</span>
      </div>
    );
  }

  return (
    <img
      src={item.image}
      alt={item.imageAlt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}
