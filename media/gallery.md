# Gallery Media Plan

Status: the Gallery uses all 20 visuals in the layout frames from the Portfolio
media file in Figma.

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
tile order, alt text, and reduced-motion stills. The [Gallery layout and widget
sizing frames](https://www.figma.com/design/QwHCDDOuBUWnHbsN3GDyeI/Untitled?node-id=170-18)
define the responsive sizing. The site places the BNPL checkout availability
dashboard below the two columns. At the 1,512 px desktop reference, full-width
tiles are 692 px, column tiles are 338 px, and the UK Pay in 30 and PayPal Credit
Card tiles are centered in their column at 320 px. At the 390 px mobile
reference, full-width tiles are 342 px and all column tiles are 163 px. Tiles
preserve their aspect ratios with a minimum gap of 16 px. The site swaps the
PayPal Credit Card and PAL investigation tiles and distributes extra space
between tiles in the shorter column so the two columns end together.

## Open Decisions

- Should recordings appear in the gallery? The current product brief specifies
  images; update it when a recording direction is chosen.
- If clips are included, should they play inline or after selection, and what
  still poster should represent each one?
- Which captures broaden the collection beyond the five carousel covers?
