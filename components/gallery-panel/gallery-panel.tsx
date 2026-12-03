import Image from 'next/image';

import { GALLERY_IMAGES, type GalleryImage } from './gallery-images';

const FULL_IMAGE_SIZES =
  '(max-width: 560px) calc(100vw - 48px), (max-width: 760px) calc(100vw - 64px), (max-width: 1664px) calc(50vw - 64px), 768px';
const COLUMN_IMAGE_SIZES =
  '(max-width: 560px) calc(50vw - 32px), (max-width: 760px) calc(50vw - 40px), (max-width: 1664px) calc(25vw - 40px), 376px';
const PHONE_IMAGE_SIZES =
  '(max-width: 560px) calc(50vw - 32px), (max-width: 760px) calc(50vw - 40px), (max-width: 1440px) calc(25vw - 40px), 320px';

function GalleryTile({ image, sizes }: { image: GalleryImage; sizes: string }) {
  const { alt, file, height, narrowOnDesktop, still, width } = image;

  return (
    <picture
      className={
        narrowOnDesktop
          ? 'mx-auto block w-full min-[761px]:max-w-[320px]'
          : 'block w-full'
      }
    >
      {still && (
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet={`/images/gallery/${still}`}
        />
      )}
      <Image
        alt={alt}
        className="h-auto w-full rounded-2xl object-contain"
        height={height}
        sizes={still ? undefined : sizes}
        src={`/images/gallery/${file}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        unoptimized={Boolean(still)}
        width={width}
      />
    </picture>
  );
}

export function GalleryPanel() {
  // The Work carousel's three visible cards span about 710px at rest.
  return (
    <section
      aria-label="Gallery"
      className="h-full max-h-[710px] w-full self-center overflow-y-auto px-8 max-[560px]:px-6"
    >
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        {GALLERY_IMAGES.top.map((image) => (
          <GalleryTile
            image={image}
            key={image.file}
            sizes={FULL_IMAGE_SIZES}
          />
        ))}
        <div className="grid grid-cols-2 gap-4">
          {(['left', 'right'] as const).map((column) => (
            <div
              className="grid auto-rows-max content-between gap-4"
              key={column}
            >
              {GALLERY_IMAGES[column].map((image) => (
                <GalleryTile
                  image={image}
                  key={image.file}
                  sizes={
                    image.narrowOnDesktop
                      ? PHONE_IMAGE_SIZES
                      : COLUMN_IMAGE_SIZES
                  }
                />
              ))}
            </div>
          ))}
        </div>
        {GALLERY_IMAGES.bottom.map((image) => (
          <GalleryTile
            image={image}
            key={image.file}
            sizes={FULL_IMAGE_SIZES}
          />
        ))}
      </div>
    </section>
  );
}
