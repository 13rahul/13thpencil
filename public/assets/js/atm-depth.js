(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var depthNodes = Array.prototype.slice.call(document.querySelectorAll("[data-depth]"));
  var tiltNodes = Array.prototype.slice.call(document.querySelectorAll("[data-tilt]"));

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  /* ---------- scroll parallax (GSAP if present, else rAF) ---------- */
  function setupDepthGsap() {
    if (!window.gsap || !window.ScrollTrigger) return false;
    var gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    depthNodes.forEach(function (el) {
      var media = el.querySelector("img, video, picture") || el;
      var amount = parseFloat(el.getAttribute("data-depth") || "0.12");
      if (!isFinite(amount)) amount = 0.12;
      var y = Math.round(amount * 80);

      gsap.fromTo(
        media,
        { y: -y },
        {
          y: y,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    return true;
  }

  function setupDepthFallback() {
    if (!depthNodes.length) return;
    var ticking = false;

    function update() {
      ticking = false;
      var vh = window.innerHeight || 1;
      depthNodes.forEach(function (el) {
        var media = el.querySelector("img, video, picture") || el;
        var amount = parseFloat(el.getAttribute("data-depth") || "0.12");
        if (!isFinite(amount)) amount = 0.12;
        var r = el.getBoundingClientRect();
        var p = (r.top + r.height * 0.5 - vh * 0.5) / vh;
        var y = clamp(p, -1, 1) * amount * -70;
        media.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(1.06)";
      });
    }

    function req() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    update();
  }

  if (!setupDepthGsap()) setupDepthFallback();

  /* ---------- pointer tilt ---------- */
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!fine || !tiltNodes.length) return;

  tiltNodes.forEach(function (el) {
    var max = parseFloat(el.getAttribute("data-tilt") || "5");
    if (!isFinite(max) || max <= 0) max = 5;

    function onMove(e) {
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      var rx = clamp(-py * max * 2, -max, max);
      var ry = clamp(px * max * 2, -max, max);
      el.style.transform =
        "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
    }

    function onLeave() {
      el.style.transform = "";
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
  });
})();
