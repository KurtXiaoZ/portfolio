import Image from 'next/image';

import { GALLERY_IMAGES, type GalleryWidgetSize } from './gallery-images';

const GRID_COLUMNS = 4;
const GRID_GAP = 2.5;
const GRID_ROW_HEIGHT = 0.5;
const WIDGET_SIZES: Record<
  GalleryWidgetSize,
  { columns: number; sizes: string }
> = {
  small: {
    columns: 1,
    sizes: '(max-width: 760px) 25vw, (max-width: 1664px) 12.5vw, 192px',
  },
  medium: {
    columns: 2,
    sizes: '(max-width: 760px) 50vw, (max-width: 1664px) 25vw, 384px',
  },
  large: {
    columns: 4,
    sizes: '(max-width: 760px) 100vw, (max-width: 1664px) 50vw, 768px',
  },
};

export function GalleryPanel() {
  // The Work carousel's three visible cards span about 710px at rest.
  return (
    <section
      aria-label="Gallery"
      className="h-full max-h-[710px] w-full self-center overflow-y-auto px-8 max-[560px]:px-6"
    >
      <div className="@container mx-auto w-full max-w-3xl">
        <div
          className="grid grid-flow-dense"
          style={{
            columnGap: `${GRID_GAP}cqw`,
            gridAutoRows: `${GRID_ROW_HEIGHT}cqw`,
            gridTemplateColumns: `repeat(${GRID_COLUMNS}, minmax(0, 1fr))`,
          }}
        >
          {GALLERY_IMAGES.map(({ alt, file, height, size, still, width }) => {
            const widget = WIDGET_SIZES[size];
            const tileWidth =
              (100 * widget.columns -
                GRID_GAP * (GRID_COLUMNS - widget.columns)) /
              GRID_COLUMNS;
            // Reserve the image height and a gutter in container-relative grid rows.
            const rows = Math.ceil(
              ((tileWidth * height) / width + GRID_GAP) / GRID_ROW_HEIGHT,
            );

            return (
              <picture
                key={file}
                style={{
                  gridColumnEnd: `span ${widget.columns}`,
                  gridRowEnd: `span ${rows}`,
                }}
              >
                {still && (
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet={`/images/gallery/${still}`}
                  />
                )}
                <Image
                  alt={alt}
                  className="h-auto w-full rounded-2xl"
                  height={height}
                  sizes={still ? undefined : widget.sizes}
                  src={`/images/gallery/${file}`}
                  unoptimized={Boolean(still)}
                  width={width}
                />
              </picture>
            );
          })}
        </div>
      </div>
    </section>
  );
}
