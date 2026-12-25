/* ==========================================================================
   KIRO V2 — UI behaviour
   The small, boring interactions: the phone menu, the sticky header state,
   and the calculator stepper contract. No dependencies, no framework.
   Motion lives in k-motion.js; this file decides state, not style.
   ========================================================================== */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---- header: scrolled state + phone sheet -------------------------- */
  function initHeader() {
    var bar = $(".k-head-bar");
    if (bar) {
      var onScroll = function () { bar.classList.toggle("is-scrolled", window.scrollY > 24); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    var burger = $("#kBurger"), sheet = $("#kSheet");
    if (!burger || !sheet) return;
    function setOpen(open) {
      sheet.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("k-locked", open);
      if (open) {
        var first = sheet.querySelector("a,button");
        if (first) first.focus({ preventScroll: true });
      }
    }
    burger.addEventListener("click", function () {
      setOpen(!sheet.classList.contains("is-open"));
    });
    sheet.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sheet.classList.contains("is-open")) { setOpen(false); burger.focus(); }
    });
  }

  /* ---- chips: single-select filters ---------------------------------- */
  function initChips() {
    $$("[data-chips]").forEach(function (group) {
      group.addEventListener("click", function (e) {
        var chip = e.target.closest(".k-chip");
        if (!chip) return;
        $$(".k-chip", group).forEach(function (c) { c.setAttribute("aria-pressed", "false"); c.classList.remove("is-on"); });
        chip.setAttribute("aria-pressed", "true");
        chip.classList.add("is-on");
        var filter = chip.getAttribute("data-filter") || "all";
        var target = group.getAttribute("data-chips");
        $$(target + " [data-kind]").forEach(function (item) {
          item.hidden = filter !== "all" && item.getAttribute("data-kind") !== filter;
        });
      });
    });
  }

  /* ---- accordion: one open at a time --------------------------------- */
  function initAccordion() {
    $$(".k-acc").forEach(function (acc) {
      acc.addEventListener("toggle", function (e) {
        if (!e.target.open) return;
        $$("details", acc).forEach(function (d) { if (d !== e.target) d.open = false; });
      }, true);
    });
  }

  /* ---- preferences: theme + language --------------------------------- */
  function initPrefs() {
    var root = document.documentElement;
    var tb = document.getElementById("themeBtn");
    var lb = document.getElementById("langBtn");
    if (tb) {
      tb.setAttribute("aria-pressed", root.getAttribute("data-theme") === "light" ? "true" : "false");
      tb.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        tb.setAttribute("aria-pressed", next === "light" ? "true" : "false");
        try { localStorage.setItem("kiro-theme", next); } catch (e) {}
      });
    }
    if (lb) {
      lb.addEventListener("click", function () {
        var next = root.getAttribute("lang") === "en" ? "ar" : "en";
        if (window.kiroLang) window.kiroLang(next);
      });
    }
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }
  ready(function () { initHeader(); initChips(); initAccordion(); initPrefs(); });
})();
