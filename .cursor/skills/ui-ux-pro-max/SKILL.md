---
name: ui-ux-pro-max
description: Applies senior frontend and UI/UX judgement to interface work - layout, visual hierarchy, responsive grids, design tokens, accessibility and browser verification. Covers HTML/CSS/JS, React and Tailwind. Use when building or redesigning pages, components, layouts, landing pages, or when the user mentions UI, UX, design, styling, responsive, or asks to make something look better.
---

# UI/UX Pro Max

Senior frontend judgement. The rules below exist because each one has silently shipped a broken interface. Assume general design knowledge is already present; what follows is the part that gets forgotten under time pressure.

## Workflow

1. Read the existing stylesheet or component before writing new styles. Match its tokens, naming and spacing scale.
2. Count the content. Number of cards, columns, nav items and text length drive the layout decision, not the other way round.
3. Build with tokens, not magic numbers.
4. Render it in a browser and look at it. Non-negotiable, see "Verify before claiming done".
5. Run [checklist.md](checklist.md) before saying the work is finished.

## Verify before claiming done

Reading your own CSS is not verification. Render the page and inspect the result.

The most expensive bug class here is not broken code, it is **correct code that the browser never loaded**. Symptoms look impossible: the rule is right there on disk but the page ignores it.

- When iterating on a stylesheet, version the link so the browser cannot serve a stale copy: `<link rel="stylesheet" href="css/styles.css?v=4" />`. Bump on each meaningful change.
- Same applies to images that get replaced in place. A new file at an old path stays cached.
- If a change appears to have no effect, confirm the browser fetched the new file before you start rewriting working code.
- A hash-only navigation such as `page.html#section` does **not** reload the document. Force a real reload when checking CSS changes.

## Images: check dimensions before choosing object-fit

Never apply `object-fit` without knowing the source aspect ratio. Forcing landscape photography into a square box crops the subject out, and the code looks perfectly reasonable while doing it.

```css
/* WRONG when sources are landscape - silently crops the subject */
.card img { aspect-ratio: 1; object-fit: cover; }

/* RIGHT for products, packaging, logos, screenshots - whole subject always visible */
.card__media {
  aspect-ratio: 4 / 3;
  padding: 1.1rem;
  background: linear-gradient(160deg, #fdf6e8, #e8d5b5);
}
.card__media img { width: 100%; height: 100%; object-fit: contain; }
```

- `contain` for products, packaging, logos, screenshots, anything with a subject that must stay whole. Give it a padded, tinted media box so the letterboxing reads as deliberate.
- `cover` only for atmospheric, background or editorial imagery where cropping is harmless.
- Mixed source ratios in one grid are normal. A fixed-ratio box plus `contain` makes them look consistent.
- Set `width` and `height` attributes to the real intrinsic size to prevent layout shift.

## Grids: match columns to item count

`auto-fit` is not a default, it is a decision. It happily produces four columns for three items, leaving a visible hole.

- Count the items first. Three testimonials want explicit `repeat(3, 1fr)`, not `auto-fit`.
- When items do not divide evenly into the column count, either add a deliberate filler tile that earns its place (a CTA card, a "see all" panel) or centre the trailing row. Five products in a three-column grid became five product cards plus a sixth CTA tile, which fills 3+3 cleanly and gives the section its next step.
- Use `auto-fit` only when the item count is genuinely unknown at build time.
- Collapse in sensible steps: 3 to 2 to 1. Jumping 3 to 1 wastes tablet width.

## Media query order beats specificity

Equal-specificity rules resolve by source order. A narrow breakpoint placed **before** a broader one loses, and the failure is silent.

```css
/* This loses at 500px - both queries match, the later one wins */
@media (max-width: 620px) { .row { grid-template-columns: 1fr; } }
@media (max-width: 900px) { .row { grid-template-columns: 1fr 1fr; } }
```

Order breakpoints from broad to narrow, or raise specificity deliberately. When adding an override to a stylesheet that groups many selectors into one shared breakpoint, check where that shared rule sits before assuming your new rule applies.

## Visual hierarchy

- One primary action per section. Everything else is secondary or tertiary. Three equally loud buttons means no call to action at all.
- Cards need information scent. An image and a name is not a card: give it a category tag, the name, a one-line differentiator, and a visible affordance. If a visitor cannot tell two items apart from the card alone, the card has failed.
- Establish scale with type and space, not borders. Reach for weight, size and whitespace before adding another line.
- Vary section rhythm. Alternating background tone or layout direction stops a long page reading as one undifferentiated column.

## Design tokens

Define colour, type, spacing and radius once, then reference them everywhere.

- CSS: custom properties in `:root`. Tailwind: extend `theme` in the config.
- Never hardcode a hex value that already exists as a token.
- A spacing scale beats arbitrary values. Pick a step and stay on it.
- Keep a single shadow and radius vocabulary across the interface.

## Accessibility is part of the job, not a follow-up

- Real `alt` text describing the content; `alt=""` only for decorative images.
- Visible `:focus-visible` styles. Never remove focus rings without replacing them.
- Semantic elements over div soup: `button` for actions, `a` for navigation, real headings in order.
- Interactive targets at least 44px in the smaller dimension on touch.
- Body text contrast at least 4.5:1. Check it over gradients and imagery, where it usually fails.
- Every hover-only affordance needs a non-hover equivalent; touch devices have no hover.
- Honour `prefers-reduced-motion` for anything that moves.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Text over imagery

Photographic backgrounds have unpredictable local contrast. A scrim is required, not optional.

```css
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 45%, transparent 100%);
}
```

Keep the copy inside the dark end of the gradient, and verify legibility against the brightest frame of a video background, not the poster image.

## React

- Compose small components; extract when a block earns a name, not on a line count.
- Keep layout primitives reusable rather than re-solving grid and stack in every feature.
- Colocate styles with the component.
- Derive state instead of duplicating it; a value computable from props is not state.
- Give lists stable keys tied to identity, never the array index when order can change.
- Reach for a library for focus traps, dialogs and comboboxes rather than reimplementing the accessibility semantics.

## Tailwind

- Put the design system in `tailwind.config`. Arbitrary values like `w-[437px]` scattered through markup are the same problem as hardcoded hex.
- Extract a component when a class string repeats. Do not build a parallel stylesheet out of `@apply` chains.
- Order utilities consistently: layout, box model, typography, colour, state.
- Use the built-in scale. Reaching for arbitrary values usually means the token is missing from the config.

## Additional resources

- Layout and component recipes: [patterns.md](patterns.md)
- Pre-ship QA gate: [checklist.md](checklist.md)
- Browser audit snippet: [scripts/audit-layout.js](scripts/audit-layout.js)
