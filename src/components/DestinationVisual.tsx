import { useState } from 'react';
import { Mountain } from 'lucide-react';
import type { VisualSource } from '../types/travel';

interface DestinationVisualProps {
  visual: VisualSource;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function DestinationVisual({
  visual,
  className = '',
  imgClassName = '',
  priority = false,
}: DestinationVisualProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === visual.src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={visual.alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#173D32] to-[#102C25] p-6 text-center text-[#F7F5EF] ${className}`}
      >
        <Mountain className="mb-2 h-8 w-8 text-[#A0B69D]" strokeWidth={1.75} aria-hidden="true" />
        <p className="font-serif text-sm text-[#F7F5EF]/90">{visual.alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#102C25] ${className}`}>
      <img
        src={visual.src}
        alt={visual.alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailedSrc(visual.src)}
        style={
          visual.objectPosition
            ? { objectPosition: visual.objectPosition }
            : undefined
        }
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
