# Atelier Jewel

Master Design Prompt — High-End Ethnic Wear Storefront

Use this as a single prompt to hand to an AI code tool (or a developer) to build a premium, interactive ethnic-wear e-commerce site. It is an original design language — jewel-tone, editorial, serif-led — built for a fashion/ethnic-wear label, not a copy of any existing theme.

1. Brand Direction

Feel: quiet luxury meets Indian heritage textile craft. Think a boutique atelier, not a mass discount store.

Emotion to evoke: slow, considered, tactile — like turning the pages of a lookbook, not scrolling a catalogue.

Reference mood (not to copy): silk drapery, temple jewelry gold, dusk-lit studio photography, hand-block print texture.

2. Color Palette (jewel tones)

Role Color Use Primary Deep wine / oxblood (#5C1A2B–#7A1F33) Hero backgrounds, primary buttons Secondary Emerald or bottle green (#0F3D2E–#1B4D3E) Section backgrounds, accents Accent Antique/muted gold (#C9A24B–#B8935A) Borders, dividers, icon strokes, hover states Neutral base Warm ivory (#F7F1E8) Body background, card surfaces Text Near-black warm charcoal (#231F1B) Body copy Never use Pure white #FFFFFF or pure black #000000 Keeps the palette warm, not clinical

Gradients should be subtle jewel-to-jewel (wine → deep plum), never neon or high-saturation.

3. Typography

Headlines: an elegant high-contrast serif — e.g. Cormorant Garamond, Playfair Display, or Marcellus — set large, generous letter-spacing on all-caps labels (e.g. section eyebrows like "OVERVIEW", "COLLECTION").

Body / UI / nav: a clean geometric sans-serif — Jost — for navigation, buttons, product info, and small print. Jost's rounded geometric letterforms give a modern counterpoint to the ornate serif headlines.

Hierarchy:

Eyebrow label: Jost, 11–12px, letter-spacing 0.15em, uppercase, gold or muted tone

H1 (hero): Serif, 48–72px desktop / 32–40px mobile, tight leading

H2 (section): Serif, 32–40px

Body: Jost, 15–17px, 1.6 line-height

Buttons/nav: Jost, 13–14px, letter-spacing 0.08em, uppercase

4. Global Layout Rules

Generous whitespace/negative space — nothing feels cramped.

Full-bleed imagery sections alternating with contained (max-width ~1280px) text/grid sections.

Thin gold-toned hairline dividers (1px, low opacity) between major sections instead of hard color blocks.

Rounded corners kept minimal (2–4px) — sharp, tailored edges over soft/bubbly UI.

Motion: slow, cinematic fades and reveal-on-scroll (300–600ms ease-out), not bouncy or playful easing.

5. Page-by-Page Structure

A. Sticky Header

Logo mark centered (a simple monogram/emblem in gold line-art), nav links split left/right of it

Left: Home, Women, Collections

Right: Search icon, Wishlist icon, Cart icon (with item-count badge)

Transparent over hero, solidifies to ivory background with a subtle shadow on scroll

Mobile: hamburger → full-screen overlay menu, serif headlines for each link, slow slide/fade transition

B. Hero Section

Full-viewport-height, full-bleed editorial photo or short muted video loop (fabric movement, draping) as background

Deep wine/emerald color-wash overlay (30–40% opacity) so text stays legible

Centered or left-aligned: eyebrow label → large serif headline (brand line, e.g. a one-line positioning statement) → one-line supporting copy → two CTA buttons (primary solid gold, secondary outline)

Subtle scroll-cue arrow at the bottom, slow bounce animation

C. "Built for Brands That Sell Through Story" — Editorial Trio

Three-column (stacks on mobile) feature blocks, each: full-bleed image + short serif subhead + one-line description

Alternate image/text order per block for rhythm

On hover (desktop): image scales slightly (1.03–1.05x) with a slow ease

D. Featured Collections / Best Sellers

Horizontally scrollable or grid product carousel

Each card: product photo (portrait ratio), hover reveals a second lifestyle shot (cross-fade), product name in serif, price in Jost, small color-swatch dots below

"View All" link styled as understated text + arrow, not a button

E. Full-Bleed Story/Values Banner

One large image with a short serif quote or brand story line overlaid, gold hairline frame inset from the edge

F. Product Discovery / Collection Grid (Collection Page)

Collection hero banner (image + collection name in serif, item count)

Left sidebar (desktop) or slide-up drawer (mobile): filters — category, size, color swatches, price range, sort dropdown

Responsive product grid (2 cols mobile, 3–4 cols desktop), consistent aspect ratio, subtle image-hover crossfade to alt shot

Breadcrumbs above grid in small Jost caps

G. Product Detail Page

Two-column: left = image gallery (large hero image + thumbnail strip or dot pagination; supports pinch/lightbox zoom), right = sticky product info panel

Product info panel: eyebrow (category), serif product name, price, color swatches, size selector (with "Size Guide" link opening a modal), quantity stepper, primary "Add to Bag" button (solid wine/gold), secondary "Buy Now"

Below fold: accordion sections — Details & Fabric, Care Instructions, Shipping & Returns — thin gold-line dividers between each

"You May Also Like" — related products carousel at the bottom

H. Newsletter / CTA Band

Full-width deep emerald or wine band, centered serif headline ("Join the Atelier" style framing), simple email input + gold button inline

I. Footer

Deep charcoal or wine background, ivory/gold text

Logo mark, short brand line

Columns: Shop, Information (Shipping, Returns, Contact), Follow (social icons as thin line icons)

Bottom bar: copyright, small legal links

6. Interaction & Micro-detail Checklist

Cart drawer slides in from the right, shows line items with thumbnail, qty stepper, subtotal, sticky checkout button

Search opens as a full-screen overlay with large serif input and live suggested products below

Image hover crossfades (not hard cuts) throughout the product grid

Color swatches show a thin gold ring on the selected state

All buttons: subtle scale/opacity shift on hover, no harsh color inversion

Page transitions and section reveals use fade + slight upward translate (20–30px), staggered for grids

7. Mobile-Specific Notes

Bottom-fixed mini cart/CTA bar on product pages ("Add to Bag — ₹X,XXX")

Filters and size guide open as bottom sheets, not modals

Hero copy left-aligned, reduced to 1–2 lines max

Nav collapses to hamburger + centered logo + cart icon

8. What Makes This Feel "High-End" (don't skip these)

Photography-led, not icon-led — every section earns its space with real imagery

Consistent, disciplined color palette — no more than 5 colors on screen at once

Serif + sans pairing used consistently, never mixed within the same text block

Slow, deliberate motion — luxury reads as unhurried

Negative space is a design element, not empty space to fill

How to use this: hand this whole document to your AI builder or dev as the design brief, then layer in the specific brand name, product photography, and copy for your client so the final output is a distinct, original site in this design language.

use jota font

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/108f46a2-95e4-40a9-8225-acb869c19918).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
