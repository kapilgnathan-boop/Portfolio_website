---
name: card-skill
description: Create or adapt the portfolio's bordered image-and-copy carousel card for other sections and projects.
---

# Card skill

Use this skill when a prompt asks to apply the selected research carousel card or its visual language to another section or project.

## Card pattern

Build a self-contained, responsive card with:

- A white (`#FFFFFF`) background and a subtle 1px `#D7D7D7` outline.
- A full-width image at a consistent 16:9 aspect ratio, cropped with `object-fit: cover`.
- A copy area below the image containing a short bold heading and a readable supporting caption.
- Consistent horizontal padding on both sides of the copy. Use 8px as the compact carousel-card baseline, increasing it together on both sides if the new layout needs more breathing room.
- Left-aligned text inside the card.
- A fixed copy-area height sized to the tallest slide's content so card height and following page content do not jump.

For the Hong's Kitchen carousel, the heading and caption are both 15px; the heading is bold (700), and the caption is regular weight with a 1.55 line-height. Keep these defaults unless the destination project's design system or prompt specifies otherwise.

## Carousel behavior

When the card contains multiple images:

- Keep each image paired with its own heading and caption in one slide data item; do not maintain separate, index-based content lists.
- Provide clearly labeled previous/next buttons and a visible current-slide count.
- If autoplay is requested, advance at a calm interval (5 seconds is the reference), pause while the pointer is over the card or keyboard focus is inside it, and restart on manual navigation.
- Animate incoming slide content with a short eased horizontal motion and fade. Reverse the direction for previous navigation.
- Respect `prefers-reduced-motion` by disabling the slide animation.
- Give each image meaningful alt text and use semantic buttons for controls.

## Responsive layout

- Let the card fill its containing grid column; adjacent cards must use equal-width columns and stretch to the same row height. Outside a grid, center it with automatic inline margins and constrain its maximum width to the layout.
- Keep the image responsive and the copy area readable at narrow widths.
- Measure the maximum copy height after rendering (including responsive line wrapping), then apply that same height to all slides. Recalculate if the card width or typography can change after initial render.
- When multiple carousel cards share a grid row, measure the tallest copy area across every slide in every adjacent card and apply that shared height to the row. This keeps card widths and overall heights aligned; let the grid switch to a single column on narrow screens.
- Do not crop or clip caption text to enforce a fixed height; the measured area must accommodate the longest caption.

## Applying it elsewhere

Reuse the card's structure and behavior, not Hong's Kitchen-specific images or copy. Use the destination project's approved assets, captions, typography tokens, and accessible names. Follow the existing component, CSS, and content-data patterns; avoid duplicating carousel logic if a shared component already exists. Keep unrelated page styles unchanged.
