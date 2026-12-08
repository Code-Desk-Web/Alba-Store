import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  title: string;
  imagePosition?: string;
  imageScale?: number;
  hoverPosition?: string;
  isHovered?: boolean;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  title,
  imagePosition = '50% 50%',
  imageScale = 1,
  hoverPosition,
  isHovered = false,
  className = '',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EFE9] via-[#EAE4D8] to-[#DFD7C8] text-[#1C1917] p-6 text-center ${className}`}
      >
        <div className="w-10 h-10 rounded-full border border-[#C5A059]/40 flex items-center justify-center mb-3 text-[#9A7836]">
          <Sparkles className="w-4 h-4" strokeWidth={1.5} />
        </div>
        <span className="font-display text-lg tracking-wide text-[#1C1917] line-clamp-2">
          {title || 'Alba Atelier'}
        </span>
        <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#6B6560]">
          Curated Edition
        </span>
      </div>
    );
  }

  const activeScale = isHovered ? Math.max(imageScale * 1.07, 1.07) : imageScale;
  const activePosition = isHovered && hoverPosition ? hoverPosition : imagePosition;

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{
        objectPosition: activePosition,
        transform: `scale(${activeScale})`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`w-full h-full object-cover transition-transform duration-700 will-change-transform ${className}`}
    />
  );
}
