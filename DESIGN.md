# Design system

Working brand name: **Threshold** (placeholder: change it in `src/config/site.ts`).

## Scene
People planning a trip from home, on a laptop in the evening or on a phone during a break. Bright rooms, daylight to lamplight. That makes it a light interface: a cool paper ground with a deep pine colour owning whole regions.

## Thesis
Whole homes, shown as places. The photograph leads every screen. The interface is the frame around it: a pine field and a docked search bar that bridges the field and the photo. It doesn't use the usual marketplace pastel-and-coral look or a grid of identical feature cards.

## Tokens
Defined once in `src/app/globals.css` (`@theme`) and used only through Tailwind utilities. Components never hard-code a colour, shadow, radius or font size.

### Colour
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `pine` | `#1F3A30` | Committed fields (hero, footer, price card head), secondary buttons, selected states | on-pine text 10.2:1 |
| `pine-deep` | `#172C24` | Hover for pine fills | |
| `marigold` | `#F2B43A` | Primary action fill, selection. Sparingly: one primary action per view | ink on it 9.5:1 |
| `marigold-deep` | `#D99A1F` | Hover for marigold fills | ink on it 7.2:1 |
| `paper` | `#F5F6F2` | Page ground (cool, not cream) | |
| `surface` | `#FFFFFF` | Raised: inputs, search pill, panels | |
| `ink` | `#141B17` | Primary text | 16.1:1 on paper |
| `moss` | `#59645D` | Secondary text, placeholders | 5.7:1 on paper, 6.2:1 on white |
| `on-pine` / `on-pine-muted` | `#E4EBE5` / `#A9BBB0` | Text on pine | 10.2:1 / 6.1:1 |
| `fog` | `#DCE1DA` | Hairlines and dividers (decorative only) | |
| `line-control` | `#858F88` | Input borders: the boundary that identifies an empty field | 3.3:1 on white (WCAG 1.4.11) |
| `line-strong` | `#B9C2BB` | Scrollbar, dashed empty-state outline | |
| `danger` / `danger-soft` | `#9B2C1F` / `#FBEAE6` | Errors | 6.5:1 |
| `success` / `success-soft` | pine / `#E3ECE6` | Confirmations | 10.2:1 |

### Focus
One ring for everything: a 3px outline in `--focus-ring`, offset 2px.
- Pine on light grounds (11:1 on paper).
- Marigold on pine fields (6.7:1). The `surface-pine` utility sets this automatically.
- `surface-raised` resets it to pine for white surfaces placed on pine (the hero search pill).

Inputs use their own focus state instead (pine border plus a soft pine ring), and segments of the search pill show a pine ring.

### Type
One family, **Schibsted Grotesk** (weights 400 / 600 / 800). Prices and counts use tabular numerals (`.tnum`). Body copy stays under about 68ch.

| Role | How |
|---|---|
| Hero (home page only) | 2.5rem to 4.25rem, 800, `tracking-display`. The one oversized moment. |
| `Heading size="display"` | Marketing page titles |
| `Heading size="title"` | App page titles (listings, a home, account, errors) |
| `Heading size="section"` | Section headings on marketing pages |
| `Heading size="heading"` | Section headings inside app pages |
| `Heading size="item"` | Card and list-item titles |
| `text-ui` (15px) | Controls, nav, meta lines |
| `Lead` | The paragraph under a page heading |

Pick `size` for how a heading looks and `as` for its place in the outline, so the visual scale never breaks the heading hierarchy.

### Shape, depth, motion
- Radii: `rounded-full` for controls, `rounded-card` (12px) for listing photos, `rounded-panel` (16px) for panels and large photos.
- Shadows always have an offset and a soft blur: `shadow-raised` (price card), `shadow-float` (hero search), `shadow-menu` (mobile menu), `shadow-bar` (mobile price bar).
- Motion: one load entrance (the hero photo opens from the seam), a 1.03 photo zoom inside its frame on hover, a 1px press on buttons, and a slow skeleton pulse while loading. All of it is turned off under `prefers-reduced-motion`.

## Components (`src/components/ui`)
| Component | Use it for |
|---|---|
| `Button`, `ButtonLink`, `buttonStyles()` | Every button and button-styled link. Variants: `primary` (the screen's one main action), `secondary`, `outline`, `inverse`. Sizes: `sm` (40px), `md` (48px), `lg` (52px). `loading` disables the button and shows "One moment…". |
| `Container` | The one content width and gutter (`max-w-7xl`, 16px / 32px). Every section uses it so left and right edges line up. |
| `Heading`, `Lead` | The heading scale above. |
| `Field`, `Input`, `Select` | Form controls. `Field` wires the label, hint and error to the control (`htmlFor`, `aria-describedby`, `aria-invalid`). |
| `Alert` | Inline messages: `danger` (role=alert), `success` and `note` (role=status). |
| `EmptyState` | A list with nothing in it: what's missing and the action that fills it. |

App-level components (`src/components`) are built from these: `SiteHeader`, `NavLink` (marks the current section), `MobileNav` (Escape closes and returns focus), `SiteFooter`, `SearchBar`, `ListingCard` / `ListingGrid` / `ListingGridSkeleton`, `PriceCard`, `FavoriteButton`.

Helpers: `cn()` joins class names; `formatPrice()` and `plural()` in `src/lib/format.ts` keep prices and counts consistent.

## Page states
Every data page covers: loading (`loading.tsx` skeletons for the listings page and a home's page), empty (`EmptyState`), error (`app/error.tsx` with a retry), and not found (`not-found.tsx`).

## Layout
```
Home, first viewport (desktop)
+------------------------+------------------------------------+
| PINE FIELD             |                                    |
|  h1 (3 lines, 4rem)    |        lake boathouse photo        |
|  fact line             |        (full height, bleeds right) |
|                        |                                    |
+==========[ where | guests | Search homes ]==================+   <- search docked across the seam
```
Then: homes grid (6) → how renting works (a real 3-step sequence, set as large type, no cards) → list-your-home band (photo + text) → pine footer.

Left-aligned throughout. Grids declare their columns explicitly (`grid-cols-1` on phones), so long one-line text can't widen the page.

## Principles
- Photos lead, no captions under them, no decorative gradients or glass.
- No eyebrow labels, no ALL-CAPS labels, no `→` in buttons, no middle-dot meta strings.
- Buttons are a verb and an object: "Search homes", "Log in", "Save home".
- Touch targets are at least 40px tall; nothing is smaller than 24px.
- Browser surfaces are themed: selection, focus ring, `accent-color`, scrollbar.
- Base element styles live in `@layer base`, so a component's utilities can always override them.
