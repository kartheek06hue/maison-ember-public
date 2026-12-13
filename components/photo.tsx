// Static export uses pre-encoded WebP candidates and a separate mobile hero crop.
import type { PhotoAsset } from '@/lib/photos';

export function Photo({ photo, className, sizes = '100vw', priority = false, decorative = false, full = false }: {
  photo: PhotoAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
  full?: boolean;
}) {
  const path = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/${photo.file}`;
  return (
    <picture className={className}>
      {priority && <source media="(max-width: 600px)" srcSet={`${path}-mobile.webp`} />}
      <img
        alt={decorative ? '' : photo.alt}
        src={`${path}.webp`}
        srcSet={full ? undefined : `${path}-small.webp ${photo.file === 'dining-room' ? 960 : 420}w, ${path}.webp ${photo.width}w`}
        sizes={full ? undefined : sizes}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
