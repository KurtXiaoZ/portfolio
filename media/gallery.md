# Gallery Media Plan

Status: the Gallery uses selected checkout, product, and engineering visuals
from the Portfolio media file in Figma.

Follow the [gallery product brief](../docs/product/pages/gallery.md): curate a
broader visual survey of the work rather than duplicating the case-study index.

## Initial Direction

Start with the case-study captures, then select images that are interesting
outside the thumbnail crop: a larger toolbar panel, an embedded application
state, or a legible technical artifact. Preserve originals in their project
folders and reference them here rather than duplicating files.

The gallery can use different aspect ratios from the carousel. Choose its crops
after seeing the available captures; a good thumbnail is not automatically a
good gallery image.

## Selection

The current selection draws from [Gallery thumbnails](https://www.figma.com/design/QwHCDDOuBUWnHbsN3GDyeI/Untitled?node-id=124-2)
and [Gallery — new page assets](https://www.figma.com/design/QwHCDDOuBUWnHbsN3GDyeI/Untitled?node-id=134-2).
Finished assets live in [the public gallery directory](../public/images/gallery/).
The [gallery image list](../components/gallery-panel/gallery-images.ts) records
tile order, widget size, alt text, and reduced-motion stills. Use the width of
the full-size Figma frame to assign the widget size. A width up to 1,200 px is
small, a width of 2,800 px or more is large, and widths in between are medium.
The website maps these to quarter-, half-, and full-width tiles and preserves
each image's original aspect ratio.

## Open Decisions

- Should recordings appear in the gallery? The current product brief specifies
  images; update it when a recording direction is chosen.
- If clips are included, should they play inline or after selection, and what
  still poster should represent each one?
- Which captures broaden the collection beyond the five carousel covers?
