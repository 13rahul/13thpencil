/* Once-per-session preloader gate for handoff + Next pages.
   Head: skip if already seen. Body: mark seen on pages without a loader. */
(function () {
  "use strict";
  var KEY = "13p-loader-seen";
  function seen() {
    try {
      return sessionStorage.getItem(KEY) === "1";
    } catch (e) {
      return false;
    }
  }
  function mark() {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch (e) {}
  }
  if (document.currentScript && document.currentScript.getAttribute("data-phase") === "head") {
    try {
      var u = navigator.userAgent;
      var bot = /Googlebot|Google-InspectionTool|Chrome-Lighthouse|bingbot|BingPreview|DuckDuckBot|Slurp|facebookexternalhit|Twitterbot|LinkedInBot|Applebot|Yandex|Baiduspider|Pingdom|GTmetrix/i.test(u);
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seen() || bot || reduce) document.documentElement.classList.add("skip-loader");
    } catch (e) {}
    return;
  }
  /* Body phase: if this page has no preloader, count the session as started */
  if (!document.getElementById("loader")) mark();
})();
