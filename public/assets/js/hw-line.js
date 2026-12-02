(function () {
  "use strict";
  if (!window.gsap || !window.ScrollTrigger) return;

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".hw").forEach(function (sec) {
    var path = sec.querySelector(".hw__line path");
    if (!path || typeof path.getTotalLength !== "function") return;

    var len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);

    if (reduce) {
      path.style.strokeDashoffset = "0";
      return;
    }

    gsap.fromTo(
      path,
      { strokeDashoffset: len },
      {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top 75%",
          end: "top 30%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  function refresh() {
    window.ScrollTrigger.refresh();
  }
  window.addEventListener("load", refresh);
  window.addEventListener("resize", refresh);
  setTimeout(refresh, 400);
})();
