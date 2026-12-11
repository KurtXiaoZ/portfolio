'use client';

import Image from 'next/image';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { GALLERY_IMAGES, type GalleryImage } from './gallery-images';

const FULL_IMAGE_SIZES =
  '(max-width: 560px) calc(100vw - 48px), (max-width: 760px) calc(100vw - 64px), (max-width: 1664px) calc(50vw - 64px), 768px';
const COLUMN_IMAGE_SIZES =
  '(max-width: 560px) calc(50vw - 32px), (max-width: 760px) calc(50vw - 40px), (max-width: 1664px) calc(25vw - 40px), 376px';
const PHONE_IMAGE_SIZES =
  '(max-width: 560px) calc(50vw - 32px), (max-width: 760px) calc(50vw - 40px), (max-width: 1440px) calc(25vw - 40px), 320px';
const AUTO_SCROLL_PIXELS_PER_SECOND = 18;
const AUTO_SCROLL_RAMP_MS = 400;
const NATIVE_SCROLL_IDLE_MS = 100;
const SCROLL_KEYS = [
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
];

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
  const trackRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const pane = paneRef.current;
    const track = trackRef.current;
    const before = beforeRef.current;
    if (!pane || !track || !before) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame: number;
    let previousTime: number | undefined;
    let fractionalPixels = 0;
    let manuallyScrolling = false;
    let rampTime = 0;
    let lastNativeScrollTime = -Infinity;

    const advance = (time: number) => {
      if (
        previousTime !== undefined &&
        !before.hidden &&
        time - lastNativeScrollTime >= NATIVE_SCROLL_IDLE_MS
      ) {
        // Cap elapsed time so returning to a backgrounded tab can't cause a jump.
        const elapsed = Math.min(time - previousTime, 50);
        rampTime = Math.min(rampTime + elapsed, AUTO_SCROLL_RAMP_MS);
        const speed =
          AUTO_SCROLL_PIXELS_PER_SECOND * (rampTime / AUTO_SCROLL_RAMP_MS);
        fractionalPixels += (elapsed * speed) / 1000;
        const pixels = Math.floor(fractionalPixels);
        if (pixels > 0) {
          const previousScrollTop = pane.scrollTop;
          pane.scrollTop = previousScrollTop + pixels;
          fractionalPixels -= pane.scrollTop - previousScrollTop;
        }
        // Paint the remainder on every frame between native scroll steps.
        track.style.transform = `translate3d(0, ${-fractionalPixels}px, 0)`;
      }
      previousTime = time;
      frame = requestAnimationFrame(advance);
    };

    const syncMotion = () => {
      cancelAnimationFrame(frame);
      previousTime = undefined;
      rampTime = 0;
      if (!reducedMotion.matches && !manuallyScrolling) {
        track.style.transform = 'translate3d(0, 0, 0)';
        frame = requestAnimationFrame(advance);
      } else {
        pane.scrollTop += fractionalPixels;
        fractionalPixels = 0;
        track.style.removeProperty('transform');
      }
    };

    const hasScrollInteraction = () => pane.matches(':hover, :focus-visible');

    const enterManualScroll = () => {
      if (manuallyScrolling) return;
      manuallyScrolling = true;
      syncMotion();
    };

    const handleWheel = (event: WheelEvent) => {
      if (
        event.deltaY !== 0 &&
        !event.ctrlKey &&
        !event.shiftKey &&
        hasScrollInteraction()
      ) {
        enterManualScroll();
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.includes(event.key)) enterManualScroll();
    };

    const trackNativeScroll = () => {
      // Once the ramp starts, scroll events can come from our own frame updates.
      if (rampTime === 0) lastNativeScrollTime = performance.now();
    };

    const resumeAutoScroll = () => {
      if (!manuallyScrolling || hasScrollInteraction()) return;
      manuallyScrolling = false;
      syncMotion();
    };

    syncMotion();
    reducedMotion.addEventListener('change', syncMotion);
    pane.addEventListener('scroll', trackNativeScroll, { passive: true });
    pane.addEventListener('wheel', handleWheel, { passive: true });
    pane.addEventListener('keydown', handleKey, true);
    pane.addEventListener('mouseleave', resumeAutoScroll);
    pane.addEventListener('blur', resumeAutoScroll);

    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener('change', syncMotion);
      pane.removeEventListener('scroll', trackNativeScroll);
      pane.removeEventListener('wheel', handleWheel);
      pane.removeEventListener('keydown', handleKey, true);
      pane.removeEventListener('mouseleave', resumeAutoScroll);
      pane.removeEventListener('blur', resumeAutoScroll);
      track.style.removeProperty('transform');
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
      <div className="grid gap-4" ref={trackRef}>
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
