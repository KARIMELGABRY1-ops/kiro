/* ==========================================================================
   KIRO V2 — motion engine
   ~2 KB, no dependencies. CSS owns the look of every animation (motion.css);
   this file only decides when a hook fires. IntersectionObserver does the
   scroll work, one rAF loop does the parallax, and nothing runs when the
   visitor asks for reduced motion.

   Deliberate choice: no GSAP. The site makes no third-party requests today
   (fonts and video are local); a scroll library would add a CDN dependency,
   ~70 KB and a second animation model for effects CSS already does. If a
   sequence later needs true timeline scrubbing, that is a one-file swap.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  /* ---- 2. entrance: reveal when it scrolls in ------------------------- */
  function initReveal() {
    var els = document.querySelectorAll("[data-reveal], [data-reveal-group]");
    if (!els.length) return;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- 3. scroll: parallax, one rAF loop ------------------------------ */
  function initParallax() {
    var els = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    if (!els.length || reduce) return;
    var ticking = false;
    function frame() {
      var y = window.scrollY || window.pageYOffset;
      els.forEach(function (el) {
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
        var mid = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = "translate3d(0," + (mid * speed).toFixed(2) + "px,0)";
      });
      ticking = false;
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();
  }

  /* ---- 1. micro: magnetic pull, max 6px ------------------------------- */
  function initMagnetic() {
    if (reduce || !fine) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (el) {
      var raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
      function loop() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        el.style.transform = "translate3d(" + cx.toFixed(2) + "px," + cy.toFixed(2) + "px,0)";
        if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) raf = requestAnimationFrame(loop);
        else raf = 0;
      }
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        tx = Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width / 2)) * 0.18));
        ty = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * 0.18));
        if (!raf) raf = requestAnimationFrame(loop);
      });
      el.addEventListener("pointerleave", function () {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(loop);
      });
    });
  }

  /* ---- 1. micro: cursor light ---------------------------------------- */
  function initCursor() {
    if (reduce || !fine) return;
    var light = document.createElement("div");
    light.className = "k-cursor-light";
    light.setAttribute("aria-hidden", "true");
    document.body.appendChild(light);
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, seen = false;
    function loop() {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      light.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
    document.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!seen) { seen = true; cx = tx; cy = ty; light.classList.add("is-on"); }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("pointerleave", function () { light.classList.remove("is-on"); }, { passive: true });
  }

  /* ---- 4. cinematic intro, once per session -------------------------- */
  function initIntro() {
    var parts = document.querySelectorAll("[data-intro]");
    if (!parts.length) { document.documentElement.classList.add("is-ready"); return; }
    var seen = false;
    try { seen = sessionStorage.getItem("kiro-intro") === "1"; } catch (e) {}
    if (reduce || seen) { document.documentElement.classList.add("is-ready"); return; }
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add("is-ready");
        try { sessionStorage.setItem("kiro-intro", "1"); } catch (e) {}
      });
    });
  }

  ready(function () {
    initIntro();
    initReveal();
    initParallax();
    initMagnetic();
    initCursor();
  });
})();
