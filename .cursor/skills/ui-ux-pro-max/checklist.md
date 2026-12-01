# Pre-ship QA gate

Run before declaring UI work finished. Do not report success on unverified work; say what was checked and what was not.

## 0. Confirm the browser has your code

The first check, because failing it makes every later check meaningless.

- [ ] Stylesheet link is versioned or cache-busted after edits
- [ ] The page was fully reloaded, not hash-navigated
- [ ] Replaced images at existing paths are cache-busted too

If a change appears to have no effect, verify the fetch before rewriting working code.

## 1. Layout across breakpoints

Render at 1440, 1024, 768 and 390. Paste [scripts/audit-layout.js](scripts/audit-layout.js) at each width.

- [ ] Column counts step down sensibly, no 3-to-1 jump that wastes tablet width
- [ ] `document.scrollWidth === clientWidth`, no horizontal overflow at any width
- [ ] No orphaned grid cell, or the gap is filled deliberately
- [ ] Cards in a row end level; footers align despite unequal text
- [ ] Nothing overlaps the sticky header, anchors have `scroll-margin-top`
- [ ] Long strings, names and prices do not overflow their container

## 2. Images

- [ ] No image cropped against its intent; the audit script flags mismatched ratios
- [ ] `width` and `height` set to intrinsic size, no layout shift on load
- [ ] Below-fold images use `loading="lazy"`
- [ ] No image duplicated in two nearby sections
- [ ] Text over imagery stays legible against the brightest frame, including video

## 3. Keyboard and screen reader

- [ ] Tab through every interactive element; focus is always visible
- [ ] Tab order follows visual order
- [ ] No keyboard trap; dialogs return focus on close
- [ ] Headings run in order with a single `h1`
- [ ] Buttons are `button`, links are `a`
- [ ] Images have real `alt`, decorative ones have `alt=""`
- [ ] Icon-only controls carry an accessible name

## 4. Colour and contrast

- [ ] Body text at least 4.5:1, large text at least 3:1
- [ ] Contrast holds over gradients, imagery and translucent panels
- [ ] State is never signalled by colour alone
- [ ] Placeholder text is not the only label

## 5. Touch

- [ ] Interactive targets at least 44px in the smaller dimension
- [ ] Every hover affordance has a non-hover equivalent
- [ ] Adjacent targets are not so close that taps land wrong
- [ ] Horizontal rails scroll by touch and are not the only route to the content

## 6. Motion

- [ ] `prefers-reduced-motion` honoured
- [ ] Reveal-on-scroll content is present in the DOM for crawlers and assistive tech
- [ ] Nothing animates indefinitely near text
- [ ] No animation of layout-triggering properties in hot paths; prefer `transform` and `opacity`

## 7. Content integrity

- [ ] No encoding damage; check for the replacement character where dashes and quotes belong
- [ ] No placeholder copy left behind, and any invented content is flagged to the user
- [ ] Links resolve, including downloads and deep anchors
- [ ] Phone, email and address match across every page
- [ ] Page title and meta description are specific to the page

## 8. Code quality

- [ ] New styles use existing tokens, no hardcoded duplicates
- [ ] Inline `style` attributes moved into classes
- [ ] Narrow media queries sit after broader ones, or specificity is deliberate
- [ ] Stylesheet braces balance; a stray brace silently kills every rule after it
- [ ] No dead rules for markup that was removed

## Reporting

State what you verified and how. Name the widths tested and the checks run. If something could not be verified, say so plainly rather than implying full coverage.
