import { useState } from 'react';
import { Leaf } from 'lucide-react';

export type ImageStyleVariant =
  | 'full'
  | 'jar-focus'
  | 'box-focus'
  | 'botanical-gold'
  | 'macro-label'
  | 'velvet-mood'
  | 'soft-sakura'
  | 'monochrome-editorial';

const STYLE_CLASSES: Record<ImageStyleVariant, string> = {
  full: 'object-center scale-100',
  'jar-focus': 'object-[38%_56%] scale-[1.24] contrast-[1.03]',
  'box-focus': 'object-[76%_48%] scale-[1.28] brightness-[1.01]',
  'botanical-gold': 'object-[18%_45%] scale-[1.2] saturate-[1.06] contrast-[1.04]',
  'macro-label': 'object-[40%_68%] scale-[1.38] contrast-[1.04]',
  'velvet-mood': 'object-[32%_62%] scale-[1.2] contrast-[1.08] brightness-[0.96]',
  'soft-sakura': 'object-[56%_36%] scale-[1.12] brightness-[1.03]',
  'monochrome-editorial': 'object-[46%_50%] scale-[1.15] grayscale-[0.25] sepia-[0.18]',
};

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  styleVariant?: ImageStyleVariant;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  styleVariant = 'full',
  fallbackLabel = 'Japanese Balm 50g',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E2E9DF] via-[#F5F2E9] to-[#D8DDD4] text-[#172D28] p-6 text-center ${className}`}
      >
        <Leaf className="w-7 h-7 text-[#172D28]/60 mb-2" strokeWidth={1.25} />
        <span className="font-serif text-sm tracking-tight text-[#172D28]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${STYLE_CLASSES[styleVariant]} ${className}`}
    />
  );
}
