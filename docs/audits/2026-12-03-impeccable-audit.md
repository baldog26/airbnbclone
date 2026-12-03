# Impeccable audit: whole site (3 December 2026)

Scope: every page and state of the Next.js app after the design-system polish pass (`b6df943` + axe fixes). Production build served locally, Chromium via Playwright, desktop 1440×900 and phone 390×844 (overflow also at 360, 768, 1024, 1920).

Evidence used: axe-core 4.10.2 (WCAG 2.0/2.1/2.2 A+AA and best-practice rules) on 9 pages plus the open mobile menu and the login error state; computed contrast for every token pair; computed styles for focus rings; PerformanceObserver CLS/LCP; resource timing; a forced database outage for the error page. Impeccable's own detector binary was **not** run (unvetted download), so the Implementation Integrity score rests on code review and the checks above.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | axe: 0 violations everywhere; form errors are form-level, not tied to the field at fault |
| 2 | Performance | 3 | A home's main photo is preloaded twice (phone strip and desktop grid) on every viewport |
| 3 | Theming | 3 | Full token system, no hard-coded colours; light-only by design (no dark mode) |
| 4 | Responsive Design | 4 | No overflow at 360–1920; every control ≥ 40px tall; native scroll-snap strip on phones |
| 5 | Implementation Integrity | 3 | Coherent shared components; a few unused exports and two gallery markups for one photo set |
| **Total** | | **16/20** | **Good** |

## Implementation Integrity Verdict
**Pass.** Every page is built from one set of shared components (`Button`, `Container`, `Heading`, `Field`, `Alert`, `EmptyState`) over one token set, documented in `DESIGN.md`. A sweep for `bg-white`, `red-*`, `rgba(`, hex colours, `text-[15px]`, ad-hoc tracking and hand-rolled containers returns nothing in components. The one oversized type moment (the home hero) is a documented exception. Remaining drift is small: an unused `inverse` button variant, an unused `containerStyles` export, and the listing gallery rendered twice.

## Executive Summary
- Audit Health Score: **16/20 (Good)**
- Issues: P0 0 · P1 0 · P2 3 · P3 4
- Top issues:
  1. Main listing photo preloaded twice on every viewport (P2, performance)
  2. Login and sign-up errors aren't attached to the field at fault (P2, accessibility)
  3. Error page answers HTTP 200 instead of 5xx (P2, implementation)
- Fixed during this audit: search-pill labels inherited light text on the pine hero (axe color-contrast, serious), and the phone photo strip couldn't be scrolled by keyboard (axe scrollable-region-focusable, serious). Both re-verified at 0 violations.

## Detailed Findings by Severity

### [P2] Main listing photo preloaded twice
- **Location**: `src/app/listings/[slug]/page.tsx`, phone strip (`priority={i === 0}`, `sizes="88vw"`) and desktop grid (`priority`, `sizes="75vw"`)
- **Category**: Performance
- **Impact**: Both `<link rel=preload>` tags are emitted whichever layout is visible (confirmed: preloads `88vw` and `75vw` on the 1440px page). Phones download a ~1800px image they never show; desktop downloads the strip copy. Wastes bandwidth on the slowest connections and competes with the real LCP image.
- **Recommendation**: Render one gallery whose lead `<Image>` is shared by both layouts (CSS grid on `sm:` and a scroll-snap row below it), with a single `priority` image and a `sizes` that covers both.
- **Suggested command**: `/impeccable optimize`

### [P2] Form errors aren't tied to a field
- **Location**: `src/app/auth/actions.ts` returns one message; `src/app/login/auth-form.tsx` shows it in an `Alert`
- **Category**: Accessibility
- **Impact**: "Use a password of at least 8 characters" is announced (role=alert) but the password input isn't marked `aria-invalid` and keeps no reference to it, so a screen-reader user tabbing back to the field doesn't hear what's wrong. `Field` already supports `error`; the action just doesn't return per-field errors.
- **WCAG/Standard**: 3.3.1 Error Identification (met at form level, best practice is field level)
- **Recommendation**: Return `{ fieldErrors: { email?, password? } }` from the actions and pass them to each `Field`'s `error` prop.
- **Suggested command**: `/impeccable harden`

### [P2] Error page responds with HTTP 200
- **Location**: `src/app/error.tsx` (the streaming render has already sent its status)
- **Category**: Implementation Integrity
- **Impact**: During an outage, uptime checks and crawlers see a healthy 200 page reading "We couldn't load this page". Monitoring won't alert, and search engines may index the error copy.
- **Recommendation**: Fetch the listings before streaming starts (no `loading.tsx` above the failing segment, or `export const dynamic` with an awaited query in a layout) so a thrown error yields 500. Or add a `/api/keepalive`-style health check that monitoring calls instead.
- **Suggested command**: `/impeccable harden`

### [P3] Light theme only
- **Location**: `src/app/globals.css` (`color-scheme: light`)
- **Category**: Theming
- **Impact**: People with dark mode on get the light site. This was a deliberate scene decision in `DESIGN.md`. The tokens are semantic, so a dark theme is now a token swap, not a rewrite.
- **Recommendation**: Leave it as is unless dark mode is wanted; if so, redefine the surface, text and line tokens under `prefers-color-scheme: dark`.
- **Suggested command**: `/impeccable colorize`

### [P3] Unused design-system surface
- **Location**: `src/components/ui/button.tsx` (`inverse` variant), `src/components/ui/container.tsx` (`containerStyles` export)
- **Category**: Implementation Integrity
- **Impact**: None for users. Unused API invites inconsistent use later.
- **Recommendation**: Remove both, or keep `inverse` only once a pine field needs a filled light button.
- **Suggested command**: `/impeccable distill`

### [P3] Mobile menu stays open on an outside tap
- **Location**: `src/components/mobile-nav.tsx`
- **Category**: Accessibility / interaction
- **Impact**: It closes on Escape, on its toggle and on navigation, but tapping the page behind it leaves it open over the content.
- **Recommendation**: Close on `pointerdown` outside the menu and toggle.
- **Suggested command**: `/impeccable polish`

### [P3] Touch gesture not exercised
- **Location**: phone photo strip, filter chip row
- **Category**: Responsive
- **Impact**: Both are native `overflow-x: auto` scrollers with no custom gesture code, so the risk is low. The evidence is an emulated 390px viewport in Chromium, not synthesized touch or a real device.
- **Recommendation**: Check both on a phone before launch.
- **Suggested command**: `/impeccable adapt`

## Patterns & Systemic Issues
- None remaining at system level. The patterns found during the polish pass were all fixed at the root rather than per page:
  - 13 hand-rolled buttons, 9 copies of the container and 11 heading recipes, replaced by shared components
  - global styles outside `@layer base` beating utilities, moved into the base layer
  - a focus ring at 1.7:1 contrast, now a token that adapts to its surface
  - an implicit grid column that let one-line text widen the page, now explicit `grid-cols-1`

## Positive Findings
- axe-core: **0 violations** on WCAG 2.2 A/AA and best-practice rules, desktop and phone, across all pages, the open menu and the login error.
- Contrast is deliberate: lowest body text is 5.7:1; input borders and focus rings meet the 3:1 non-text minimum on every surface.
- CLS 0 on every page; LCP is the photo and lands in about 260–410ms locally (unthrottled); about 120KB of JS; below-the-fold images lazy-load and every image reserves its box.
- Every data page has loading, empty, error and not-found states, verified in the browser (including a forced database outage).
- Keyboard: visible focus on every control, skip link, the mobile menu returns focus on Escape, and the active section is marked with `aria-current`.
- No console errors or failed requests on any page.

## Recommended Actions
1. **[P2] `/impeccable optimize`**: one gallery with a single `priority` lead image instead of two preloads per page.
2. **[P2] `/impeccable harden`**: per-field errors from the auth actions, and a real 5xx when a page can't load its data.
3. **[P3] `/impeccable distill`**: drop the unused `inverse` variant and `containerStyles` export.
4. **[P3] `/impeccable polish`**: close the mobile menu on an outside tap; check the two scrollers on a real phone.

---

## Follow-up: fixes applied the same day

| Finding | Status | How it was fixed | Verified by |
|---|---|---|---|
| [P2] Main photo preloaded twice | Fixed | One `ListingGallery` renders each photo once: a swipe strip on phones, the 1+2 grid from `sm`. Only the lead photo is `priority`, with `sizes="(min-width: 640px) 75vw, 88vw"`. | One preload per page; the lead photo is fetched once, at 1080px on desktop and 640px on a phone (was twice) |
| [P2] Form errors not tied to a field | Fixed | Auth actions return `fieldErrors` and the typed `values`; each `Field` gets its error (`aria-invalid` + `aria-describedby`); focus moves to the first invalid field; the email survives a failed submit. `Field` no longer points at a hidden hint. | Playwright: invalid email focused and announced with its message; the email kept after a wrong password |
| [P2] Error page responds 200 | Mitigated | New public `/api/health` returns 503 when the database can't be read (shares `checkDatabase()` with the keep-alive). The error page adds `<meta name="robots" content="noindex">`. Pages without a loading skeleton (home) now return a real 500. | Forced outage: `/api/health` 503, `/` 500 + noindex; `/listings` and a home's page render noindex but still answer 200 |
| [P3] Unused `inverse` variant, `containerStyles` export | Fixed | Removed; `DESIGN.md` updated | lint, build |
| [P3] Menu stays open on outside tap | Fixed | `pointerdown` outside the menu and its toggle closes it | Playwright with touch emulation: outside tap closes; tapping a link navigates and closes |
| [P3] Light theme only | Open (by design) | | |
| [P3] Touch gesture not exercised on a device | Open | Outside tap and menu taps now covered with synthesized touch; the photo strip swipe still needs a real phone | |

**Remaining limit:** `/listings` and a home's page still answer HTTP 200 during an outage. Their loading skeletons begin streaming before the database call fails, and a streamed response can't change its status. Point uptime monitoring at `/api/health`.

After the fixes, axe-core reports 0 violations on all pages and states at both sizes, with no overflow and no control under 24px at 360/390/768/1024/1920. Re-scored: Accessibility 4, Performance 4, Theming 3, Responsive 4, Implementation Integrity 4: **19/20 (Excellent)**.
