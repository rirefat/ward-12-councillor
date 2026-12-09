import Image from 'next/image';
import { EDITORIAL_MEDIA, type MediaKey } from '@/data/media';
import { cn } from '@/lib/cn';

interface EditorialImageProps {
  mediaKey: MediaKey;
  alt: string;
  sizes: string;
  aspectClass?: string;
  objectPosition?: 'object-top' | 'object-center';
  priority?: boolean;
  hoverZoom?: 'subtle' | 'card' | 'none';
  bordered?: boolean;
  roundedClass?: string;
  className?: string;
}

export function EditorialImage({
  mediaKey,
  alt,
  sizes,
  aspectClass,
  objectPosition = 'object-center',
  priority = false,
  hoverZoom = 'none',
  bordered = false,
  roundedClass = 'rounded-md',
  className,
}: EditorialImageProps) {
  const imageData = EDITORIAL_MEDIA[mediaKey];

  const zoomClass =
    hoverZoom === 'card'
      ? 'motion-safe-reveal transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.03]'
      : hoverZoom === 'subtle'
        ? 'motion-safe-reveal transition-transform duration-image-reveal ease-image-reveal hover:scale-[1.02]'
        : '';

  if (aspectClass) {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden bg-light-surface-container',
          aspectClass,
          roundedClass,
          bordered && 'border border-light-outline-variant',
          className,
        )}
      >
        <Image
          src={imageData}
          alt={alt}
          fill
          sizes={sizes}
          placeholder="blur"
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          className={cn('object-cover', objectPosition, zoomClass)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'overflow-hidden bg-light-surface-container',
        roundedClass,
        bordered && 'border border-light-outline-variant',
        className,
      )}
    >
      <Image
        src={imageData}
        alt={alt}
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className={cn('w-full h-auto object-cover', objectPosition, zoomClass)}
      />
    </div>
  );
}
