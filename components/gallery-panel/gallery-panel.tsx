'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';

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

function GalleryGrid() {
  return (
    <div className="grid gap-4">
      {GALLERY_IMAGES.top.map((image) => (
        <GalleryTile image={image} key={image.file} sizes={FULL_IMAGE_SIZES} />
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
                  image.narrowOnDesktop ? PHONE_IMAGE_SIZES : COLUMN_IMAGE_SIZES
                }
              />
            ))}
          </div>
        ))}
      </div>
      {GALLERY_IMAGES.bottom.map((image) => (
        <GalleryTile image={image} key={image.file} sizes={FULL_IMAGE_SIZES} />
      ))}
    </div>
  );
}

export function GalleryPanel() {
  const paneRef = useRef<HTMLElement>(null);
  const beforeRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const pane = paneRef.current;
    const before = beforeRef.current;
    const gallery = galleryRef.current;
    const after = afterRef.current;
    if (!pane || !before || !gallery || !after) return;

    let cycleHeight = 0;
    const scrollTo = (top: number) =>
      pane.scrollTo({ top, behavior: 'instant' });

    const measureCycle = () => {
      const scrollTop = pane.scrollTop;
      const galleryHeight = gallery.getBoundingClientRect().height;
      const canLoop = galleryHeight > pane.clientHeight;
      before.hidden = !canLoop;
      after.hidden = !canLoop;

      // The distance between copies includes the regular gap between tiles.
      const nextHeight = canLoop
        ? gallery.getBoundingClientRect().top -
          before.getBoundingClientRect().top
        : 0;
      if (nextHeight === cycleHeight) return;

      const progress = cycleHeight > 0 ? scrollTop / cycleHeight : 1;
      cycleHeight = nextHeight;
      scrollTo(cycleHeight * progress);
    };

    const wrapScroll = () => {
      if (cycleHeight === 0) return;

      // Move by one identical copy so the same tiles stay under the viewport.
      const { scrollTop } = pane;
      if (scrollTop < cycleHeight - 1) scrollTo(scrollTop + cycleHeight);
      else if (scrollTop >= 2 * cycleHeight) scrollTo(scrollTop - cycleHeight);
    };

    const jumpToEdge = (event: KeyboardEvent) => {
      if (cycleHeight === 0 || event.target !== pane) return;
      if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        scrollTo(
          event.key === 'Home'
            ? cycleHeight
            : cycleHeight +
                gallery.getBoundingClientRect().height -
                pane.clientHeight,
        );
      }
    };

    measureCycle();
    const observer = new ResizeObserver(measureCycle);
    observer.observe(pane);
    observer.observe(gallery);
    pane.addEventListener('scroll', wrapScroll, { passive: true });
    pane.addEventListener('keydown', jumpToEdge);

    return () => {
      observer.disconnect();
      pane.removeEventListener('scroll', wrapScroll);
      pane.removeEventListener('keydown', jumpToEdge);
      before.hidden = true;
      after.hidden = true;
      scrollTo(0);
    };
  }, []);

  // The Work carousel's three visible cards span about 710px at rest.
  return (
    <section
      aria-label="Gallery"
      className="mx-auto h-full max-h-[710px] w-[calc(100%-4rem)] max-w-3xl self-center overflow-y-auto overscroll-y-none rounded-2xl [overflow-anchor:none] [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 max-[560px]:w-[calc(100%-3rem)] [&::-webkit-scrollbar]:hidden"
      ref={paneRef}
      tabIndex={0}
    >
      <div className="grid gap-4">
        <div aria-hidden="true" hidden inert ref={beforeRef}>
          <GalleryGrid />
        </div>
        <div ref={galleryRef}>
          <GalleryGrid />
        </div>
        <div aria-hidden="true" hidden inert ref={afterRef}>
          <GalleryGrid />
        </div>
      </div>
    </section>
  );
}
