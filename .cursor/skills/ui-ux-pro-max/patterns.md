# Layout and component recipes

Copy-ready starting points. Adapt tokens to the host project rather than pasting these colour values.

## Responsive card grid

Explicit columns because the item count is known. Collapse 3 to 2 to 1.

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

@media (max-width: 900px) {
  .card-grid { grid-template-columns: repeat(2, 1fr); gap: 1.15rem; }
}

@media (max-width: 560px) {
  .card-grid { grid-template-columns: 1fr; }
}
```

When the count is genuinely unknown at build time:

```css
.card-grid { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
```

Trailing-row hole: prefer a filler tile that earns its place. A CTA panel in the final cell turns a layout problem into a conversion opportunity.

## Card that never crops its image

Full-card link, contained media, information scent, arrow affordance.

```html
<a class="card" href="/product/sharbati">
  <span class="card__media">
    <img src="pack.png" alt="Sharbati atta 5 kg pack" width="1024" height="682" loading="lazy" />
    <span class="card__flag">Premium</span>
  </span>
  <span class="card__body">
    <span class="card__tag">Atta &middot; 5 kg</span>
    <span class="card__name">MP Sehori Sharbati Atta</span>
    <span class="card__desc">Stone-ground for the softest phulkas.</span>
    <span class="card__link">View details</span>
  </span>
</a>
```

```css
.card {
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  text-decoration: none;
  transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease),
    border-color 0.35s var(--ease);
}

.card:hover,
.card:focus-visible {
  transform: translateY(-6px);
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.18);
  border-color: var(--accent);
}

.card__media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  padding: 1.1rem;
  background: linear-gradient(160deg, #fdf6e8, #e8d5b5);
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.5s var(--ease);
}

.card:hover .card__media img { transform: scale(1.05); }

.card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.15rem 1.25rem 1.35rem;
}

.card__desc { flex: 1; }

/* Non-breaking space keeps the arrow off the text */
.card__link::after {
  content: "\00a0\2192";
  display: inline-block;
  transition: transform 0.3s var(--ease);
}

.card:hover .card__link::after { transform: translateX(5px); }
```

`flex: 1` on the description is what keeps the footer link aligned across cards of unequal text length.

## CTA filler tile

Fills an odd grid cell with something useful.

```css
.card--cta {
  background: linear-gradient(155deg, var(--ink), #4d3623);
  border-color: var(--accent);
}

.card__cta-inner {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65rem;
  height: 100%;
  padding: 2.25rem 1.5rem;
}
```

## Hero with legible text over media

```css
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: calc(100dvh - var(--header-h));
  overflow: hidden;
  background: var(--ink);
}

.hero-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(105deg, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0.42) 42%, transparent 100%),
    linear-gradient(to top, rgba(0, 0, 0, 0.45), transparent 35%);
  pointer-events: none;
}

.hero-inner { position: relative; z-index: 2; max-width: 560px; }
```

Use `100dvh` rather than `100vh` so mobile browser chrome does not clip the content.

At-a-glance chips under the lead give scannable proof without another paragraph:

```css
.hero-chips li {
  padding: 0.34rem 0.85rem;
  border: 1px solid var(--accent);
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(4px);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.72rem;
}
```

## Sticky header

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-h);
  transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease);
}

/* Transparent over a hero, solid once scrolled */
.site-header--transparent { background: transparent; }
.site-header.is-scrolled {
  background: var(--surface);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
```

Anchor targets need `scroll-margin-top: var(--header-h)` or the sticky header covers them.

## Horizontal scroll rail

Snap plus an edge fade so it reads as swipeable. The mask is background-agnostic, unlike a gradient overlay.

```css
.rail {
  display: flex;
  gap: 0;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 0.5rem max(1.25rem, calc((100vw - var(--max)) / 2));
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 3rem, #000 calc(100% - 3rem), transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 3rem, #000 calc(100% - 3rem), transparent 100%);
}

.rail > * {
  flex: 0 0 min(200px, 70vw);
  scroll-snap-align: start;
}
```

The mask is positioned against the scroll container's border box, so it stays pinned at the visible edges while content scrolls beneath.

## Form layout

```css
.field { display: flex; flex-direction: column; gap: 0.35rem; }

.field input,
.field textarea {
  padding: 0.7rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  font: inherit;
}

.field input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.field__error { color: var(--danger); font-size: 0.85rem; }
```

- Always a real `<label>`, never placeholder-as-label.
- Tie errors to the input with `aria-describedby` and set `aria-invalid`.
- Validate on blur and on submit, not on every keystroke.
- Set `type`, `inputmode` and `autocomplete` so mobile keyboards and autofill work.

## Empty, loading and error states

Design all three before shipping a data-driven view.

- Empty: say what would appear here and give the action that creates it.
- Loading: skeletons matching final layout beat spinners; they prevent the jump when content lands.
- Error: what failed, and a retry. Never a bare error code.

## Section rhythm

```css
.section { padding: 4.5rem 0; }
.section-alt { background: var(--surface-alt); }

@media (max-width: 768px) {
  .section { padding: 3.25rem 0; }
}
```

Alternate tone or layout direction between adjacent sections so a long page does not read as one column.

## Reveal on scroll

```css
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
}

.reveal.is-visible { opacity: 1; transform: translateY(0); }
```

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
```

Content hidden behind a reveal must still be present for search engines and screen readers, and must appear when motion is reduced.
