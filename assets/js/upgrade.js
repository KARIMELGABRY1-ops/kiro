/* KIRO upgrade layer — sticky mobile CTA + back-to-top.
   Texts follow the site language (kiro:lang event); the WhatsApp link swaps with it. */
(function () {
  "use strict";
  var PHONE = "201055663606";
  var WA_AR = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("السلام عليكم، عايز أعرف تفاصيل أكتر عن باقات كيرو.");
  var WA_EN = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hello, I'd like to know more about KIRO's packages.");

  var lang = (window.kiroLangNow && window.kiroLangNow()) || "ar";
  function t(ar, en) { return lang === "en" ? en : ar; }

  var bar = document.createElement("div");
  bar.className = "k-sticky";

  var wa = document.createElement("a");
  wa.className = "btn btn-gold";
  wa.target = "_blank";
  wa.rel = "noopener";

  var calc = document.createElement("a");
  calc.className = "btn btn-ghost";
  calc.href = "calc.html";

  bar.appendChild(wa);
  bar.appendChild(calc);

  var top = document.createElement("button");
  top.type = "button";
  top.className = "k-top";
  top.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  function sync() {
    lang = (window.kiroLangNow && window.kiroLangNow()) || "ar";
    wa.href = lang === "en" ? WA_EN : WA_AR;
    wa.textContent = t("اطلب واتساب", "WhatsApp us");
    calc.textContent = t("احسب السعر", "Price calc");
    bar.setAttribute("aria-label", t("اطلب على واتساب", "Order on WhatsApp"));
    top.setAttribute("aria-label", t("ارجع لأعلى", "Back to top"));
  }

  document.body.appendChild(bar);
  document.body.appendChild(top);
  sync();
  document.addEventListener("kiro:lang", sync);

  function onScroll() { top.classList.toggle("on", window.scrollY > 600); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
