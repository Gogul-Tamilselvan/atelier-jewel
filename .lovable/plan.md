# Kira — High-End Ethnic Wear Storefront

## Goal
Build a complete, photography-led visual storefront prototype for **Kira**: quiet Indian luxury, editorial pacing, jewel tones, and deliberately restrained motion. The uploaded portrait film will guide mood and art direction only; it will not appear in the site.

## Pages and navigation
- Build the home page at `/`, a collection page at `/collections/women`, and a representative product page at `/products/zarina-silk-anarkali`.
- Add a shared sticky header with split desktop navigation, centered Kira monogram, icon actions, and an ivory scrolled state.
- Add a full-screen mobile menu, full-screen search overlay, wishlist feedback, and right-side cart drawer.
- Keep all navigation paths real and connected across pages.

## Home page
- Full-height editorial image opening with wine-to-plum wash, Kira positioning statement, two calls to action, and a restrained scroll cue.
- Three alternating editorial story blocks with textile-focused imagery.
- Best-seller carousel with portrait products, secondary-image crossfades, prices, and swatches.
- Full-bleed values image with inset antique-gold frame and short brand statement.
- “Join the Atelier” email band and tailored multi-column footer.

## Collection page
- Editorial collection banner, breadcrumb, collection name, and item count.
- Desktop filter sidebar for category, size, color, price, and sort.
- Mobile filter bottom sheet.
- Two-column mobile and four-column desktop product grid with consistent portrait crops, swatches, and image crossfades.
- Filters, sorting, and product links will behave locally as part of the prototype.

## Product page
- Responsive image gallery with thumbnails, image selection, and enlarged-image view.
- Sticky product panel with category, serif product name, INR price, swatches, sizes, size guide, quantity stepper, Add to Bag, and Buy Now.
- Mobile bottom purchase bar with selected price.
- Details, fabric, care, and shipping accordions plus a related-products carousel.
- Size guide will use a centered dialog on desktop and a bottom sheet on mobile.

## Visual system
- Palette: oxblood/wine, bottle emerald, antique gold, warm ivory, and warm charcoal; no pure white or pure black.
- Typography: **Cormorant Garamond** for display text and **Jost** for body/interface text. “Jota” is interpreted as the Jost font named in the brief.
- Sharp 2–4px corners, low-opacity gold hairlines, generous negative space, full-bleed imagery alternating with 1280px-contained sections.
- Create a minimal gold line-art **K** monogram for Kira.
- Generate a cohesive set of original editorial ethnic-wear images: silk, zari, hand-block print, studio dusk lighting, and visible textile detail.

## Motion and interaction
- Use slow 300–600ms fades, slight upward reveals, restrained grid staggering, and subtle image scale/crossfade effects.
- Add gentle button opacity/scale feedback and gold selected rings on swatches.
- Respect reduced-motion preferences and avoid bouncy or playful effects.
- Keep cart, search, filters, newsletter, wishlist, selectors, and quantity controls interactive without checkout, accounts, or saved data.

## Technical details
- Build with the existing TanStack Start and Tailwind setup, reusing the current interface primitives where appropriate.
- Keep catalogue and cart state in the browser for this presentation prototype; no Lovable Cloud or payment integration.
- Add page-specific titles, descriptions, Open Graph metadata, semantic headings, alt text, keyboard support, focus states, and accessible drawer/dialog behavior.
- Use the uploaded film only as a mood reference; app imagery will be generated and stored as project assets.
- Verify desktop and mobile layouts, major overlays, filtering, cart controls, gallery behavior, and navigation in the live preview.

## Out of scope
- Checkout, payments, customer accounts, inventory, order storage, and production catalogue management.
