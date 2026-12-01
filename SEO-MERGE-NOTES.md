# SEO merge, 25 Nov 2026

The content team's SEO pages, structured footer and target markets are now in this build, in the site's own design.

## New pages (static, in public/_handoff, each has a rewrite in next.config.mjs)
- /capabilities (overview of all four capabilities, ItemList + Service schema)
- /industries/healthcare-clinics, /industries/d2c-consumer-brands
- /india, /usa, /uae (market pages)
- /pricing ("How we price": no figures, on purpose)
- /faq (FAQPage schema)
- /insights/the-first-answer-is-free-now, /insights/taste-is-not-a-feeling, /insights/why-thirteen, /insights/use-the-machines-keep-the-judgement (BlogPosting schema; the notes on /insights now link to them)
- /privacy, /terms

## Changed on every existing page
- Nav: second dropdown "Industries"; Capabilities dropdown gains "All capabilities". Mobile menu has matching folds. The existing nav JS already handles multiple [data-nav-drop]/[data-nav-fold].
- Footer: five columns (brand, Capabilities, Industries, Markets, Studio) + Privacy / Terms / Sitemap. ONE MORE LINE sign kept.
- New SEO titles, meta descriptions and og tags (see titles in each file). WebPage schema name/description updated to match.
- Extra CSS is appended inside each page's <style> under the comment "added 25 Nov".

## Sitemap
public/sitemap.xml: 31 URLs, lastmod 2026-11-25.

## Please check
- /about/* stay as your Next routes. Add the new nav + footer to those routes too so the site is consistent.
- The brief form on the new pages is the same desk form and posts to /api/briefs as before.
- Privacy and Terms need the legal entity name, address and (for India) a grievance officer before launch. Have a lawyer review.
- Deliberately not built: /thank-you (form confirms in place), public prices, any founder mentions, the "How much does branding cost in India" post.

## Round 2 (25 Nov)
- PLACEHOLDERS, replace before launch. Search the HTML for data-placeholder:
  - WhatsApp: https://wa.me/910000000000 (data-placeholder="whatsapp"): floating button, header icon, mobile menu, the brief desk, footer.
  - Booking: https://cal.com/13thpencil-placeholder/20min (data-placeholder="booking"): mobile menu, brief desk, footer.
- Currency switch (INR / USD / AED) on the brief form's budget question and on /pricing. It defaults from the phone code / time zone and remembers the choice (localStorage "tp-cur"). The budget chips now carry data-aed values.
- Lamp: the observer now watches the lamp and sheet (.pad) and fires when it is about a fifth into view, so the flicker is seen on phones and desktop. The taller footer had stopped the old 25%-of-desk threshold from firing.
- "Your time" board now shows on phones too.
- "Five ways in" rails now pin and slide left on phones as well as desktop, and the cards slide to the screen edge.
- /capabilities redesigned: index tiles, then one pinned sideways rail per capability (intro tile + the five video cards with their includes). It reuses each capability page's cards, so new loops for AI & Innovation and Experiences flow in automatically when those pages are updated.

## Round 3 (25 Nov)
- Creative Studio "Every detail" section: stays desktop-only pinned (the phone rail change no longer touches it), so no empty gap on phones.
- Card loops: the poster sits underneath and the video fades in only once it is actually playing, so no black flash. Each rail starts fetching its loops one screen before it arrives.
- Alt text on every image and an aria-label on every video (film player, teaser loop, card loops). Terms description lengthened. Every page has its own title and meta description.
- Phones (max-width 760px): section spacing tightened site-wide (about half the old top/bottom padding), and the pinned rail starts below the header so the header never sits on a card. All in the "added 25 Nov (2)" CSS block.

## Round 4 (25 Nov): industry and market pages redesigned
- /industries/healthcare-clinics, /industries/d2c-consumer-brands, /india, /usa, /uae rebuilt with one scroll-driven idea each instead of bordered text cards:
  clinics = a wall of twelve generic clinic marks, then Her Circle; D2C = a shelf of black-and-gold bottles sliding past, then the orange Beard Man bottle;
  India = a phone feed of look-alike posts, then one that stops the thumb; USA = two working days on one New York timeline, with a four-step overnight relay;
  UAE = Dubai and India working days drawn together (7.5 hours overlap). Live local clocks on the market pages.
- Shared pieces: a numbered patient/launch journey, a full-bleed case study, typeset "who it's for" lists, four capability "doors", and a paper terms sheet written in the brief's handwriting.
- All scroll stages fall back to a static layout with prefers-reduced-motion. Time bands use real time-zone offsets, so US daylight saving is handled.
- New asset: public/assets/media/beard-man/bm-wash-shelf.webp (crop of pack-1).

## Round 5 (30 Nov 2026): Dr Manju's final identity

- `/work/dr-manjus` rewritten around the final, approved identity ("A trusted doorway into motherhood"): new hero, nine panels, and the compare slider now shows the real site photo against the finished floor.
- New images in `public/assets/media/dr-manjus/` (`door-*`, `site-*`). The old `hc-*` and `hoc-*` files can stay; only `hc-symbol` is still used (panel 01).
- Home, Work, Clinics & Healthcare and every "work" card now use `door-signage-1400` and the new line. SEO title stays; description and schema updated.

## Round 6 (30 Nov 2026): new colours (approved)

Colour only. Fonts are unchanged (Bricolage Grotesque, Newsreader, Caveat). No copy, layout, animation, form or URL changes. Nothing extra to install.

- Palette: background #0A0A0A (was #181A1C), cards and surfaces #1A1A1A (was #23272B), text and light sections #F7F5F2 (was cream #EDE5D6), secondary text #B5B5B5, borders #292929.
- Coral #F2737D is the primary colour: buttons ("Explore our capabilities", "Sharpen it"), hovers, underlines, selection. Gold #E9B949 stays for small labels and counts, darkened to #8A6A1F on light sections so it stays readable.
- WhatsApp button: black pill with a green icon.
- Static pages (`public/_handoff`) are themed at build time. Next.js side: `public/assets/css/styles.css`, `about.css`, `loader.css`, `brief.css`, `app/not-found.css`, `app/layout.tsx` (theme colour), `app/not-found.tsx`, `components/site/about/OurApproachScene.tsx`, `lib/default-content.ts`. CSS cache keys bumped (styles v60, about v11, loader v2, brief v2).
- Please check the About pages and /start-a-project on staging; they are React pages and were not reviewed in the static preview.

## Round 7 (30 Nov 2026): pacing, film cards, insight visuals

- Scroll-pinned stages on the industry and market pages are shorter (220vh desktop, 200vh phone, was 300vh / 260vh), so there is less scrolling with nothing changing.
- "Two AI films" card on India, USA and UAE: now a muted looping preview (`/assets/media/films-preview-640.*`, 9 s, plays only when on screen) with a "Watch the films" badge.
- The four insight posts each get a cover (studio image or the Greatness loop) and one scroll moment built from the post (crossed-off answers, 1 to 12 struck and 13 circled, four reasons of taste, the heart crossed off for the door, many takes keep a fraction). Reduced motion shows the end state.
- Clinics & Healthcare: the icon wall is now a scroll story. You walk down a street of look-alike clinic signs, the hearts light up, each sign is crossed out in coral as it passes, then the lit Dr Manju's signboard appears with a "See how we made it" button. A "Scroll to walk" hint shows at the start.
- Clinics street: boards now in the usual clinic colours (blue, red, teal, green), the non-heart boards dim when the hearts light up. Its classes are `.csign*` (an earlier `.sign` name clashed with the footer's "One more line" sign and broke it; fixed).
- All scroll-pinned stages now start near the top of the screen instead of being vertically centred, which removes the empty band after each page hero.
- Principle page: the hero is no longer pinned (it is as tall as its words, fades as it scrolls away), the twelve pencils start drawing as soon as their stage enters from the bottom of the screen (custom progress in the "tw" Scrub.add), and the empty 55vh "beat" pause before the stepper is removed. Source: `principle_fix.py`.
- Industry and market pages: less space between the page hero and the first scroll stage (hero bottom padding and stage top padding reduced; on phones the stage no longer centres vertically).
- Gap pass across all 27 static pages at 1440x900, 1000x1350 (tall window) and 390x844 (phone). Pinned scroll stages on the industry, market and Principle pages are now only as tall as their content and held in the middle of the screen (`fitpin.py`: sets each pin's `top`; progress is measured from that point), so nothing empty scrolls past before, during or after a stage. Section heights: `.scrub` 190vh (180vh phone), Principle `.tw` 230vh, `.st` 280vh; Principle closing line has less top padding.
- Creative Studio "Every detail makes a difference": same treatment for its pinned poster (`cs_detail_fix.py`), which removes the empty half-screen before "Five ways in" on tall windows.
