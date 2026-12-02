/**
 * Layout audit. Paste into DevTools console, or evaluate through browser tools
 * with returnByValue. Run once per breakpoint.
 *
 *   auditLayout()                      // auto-detect grids and flex rows
 *   auditLayout(['.card-grid'])        // audit specific selectors
 *
 * Reports viewport, resolved column counts, horizontal overflow with the
 * elements causing it, images whose rendered box crops the source, missing
 * intrinsic sizing, small touch targets and encoding damage.
 *
 * Findings need judgement, not blind obedience. Deliberate crops are normal:
 * document thumbnails previewing the top of a page, and atmospheric or
 * background photography, both legitimately use cover. Investigate every
 * flagged image, then decide.
 */
function auditLayout(selectors) {
  const round = (n) => Math.round(n * 100) / 100;

  const columnCount = (el) => {
    const tracks = getComputedStyle(el).gridTemplateColumns;
    if (!tracks || tracks === 'none') return null;
    return tracks.split(/\s+/).filter(Boolean).length;
  };

  // Grids worth reporting: explicit selectors, or any grid with children.
  const grids = selectors
    ? selectors.flatMap((s) => [...document.querySelectorAll(s)])
    : [...document.querySelectorAll('*')].filter((el) => {
        const cs = getComputedStyle(el);
        return cs.display.includes('grid') && el.children.length > 1;
      });

  const describe = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = el.classList.length ? `.${[...el.classList].join('.')}` : '';
    return `${el.tagName.toLowerCase()}${id}${cls}`;
  };

  const gridReport = grids.map((el) => {
    const cols = columnCount(el);
    const items = el.children.length;
    const trailing = cols ? items % cols : null;
    return {
      el: describe(el),
      columns: cols,
      items,
      // A partly filled last row leaves a visible hole.
      orphanedCells: trailing ? cols - trailing : 0,
    };
  });

  // Horizontal overflow, plus what is causing it.
  const docWidth = document.documentElement.clientWidth;
  const overflowing = [...document.querySelectorAll('*')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > docWidth + 1 || r.left < -1);
    })
    .slice(0, 15)
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { el: describe(el), left: round(r.left), right: round(r.right) };
    });

  // Images cropped by object-fit: cover against a mismatched box ratio.
  const images = [...document.querySelectorAll('img')]
    .filter((img) => img.naturalWidth && img.clientWidth)
    .map((img) => {
      const cs = getComputedStyle(img);
      const sourceRatio = img.naturalWidth / img.naturalHeight;
      const boxRatio = img.clientWidth / img.clientHeight;
      const drift = Math.abs(sourceRatio - boxRatio) / sourceRatio;
      return {
        src: img.getAttribute('src'),
        fit: cs.objectFit,
        source: `${img.naturalWidth}x${img.naturalHeight}`,
        box: `${Math.round(img.clientWidth)}x${Math.round(img.clientHeight)}`,
        // >2% ratio drift under cover means visible cropping.
        cropped: cs.objectFit === 'cover' && drift > 0.02,
        missingIntrinsicSize: !img.getAttribute('width') || !img.getAttribute('height'),
        emptyAlt: img.getAttribute('alt') === null,
      };
    });

  // Touch targets below the 44px guideline.
  const smallTargets = [...document.querySelectorAll('a, button, input, select, textarea, [role="button"]')]
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && Math.min(r.width, r.height) < 44)
    .slice(0, 15)
    .map(({ el, r }) => ({
      el: describe(el),
      size: `${Math.round(r.width)}x${Math.round(r.height)}`,
      text: (el.textContent || '').trim().slice(0, 40),
    }));

  // U+FFFD means the source was decoded with the wrong encoding.
  const mojibake = document.body.innerText.includes('\uFFFD');

  const report = {
    viewport: window.innerWidth,
    horizontalOverflow: document.documentElement.scrollWidth > docWidth,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: docWidth,
    overflowingElements: overflowing,
    grids: gridReport,
    gridsWithOrphanedCells: gridReport.filter((g) => g.orphanedCells > 0),
    croppedImages: images.filter((i) => i.cropped),
    imagesMissingIntrinsicSize: images.filter((i) => i.missingIntrinsicSize).map((i) => i.src),
    imagesMissingAlt: images.filter((i) => i.emptyAlt).map((i) => i.src),
    smallTouchTargets: smallTargets,
    encodingDamage: mojibake,
  };

  console.table(report.grids);
  console.log(report);
  return JSON.stringify(report, null, 1);
}

if (typeof module !== 'undefined') module.exports = { auditLayout };
