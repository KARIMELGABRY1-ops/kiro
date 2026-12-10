(function () {
  "use strict";
  var PHONE = "201055663606";

  /* header state */
  var head = document.querySelector(".site-head");
  function onScroll() {
    if (window.scrollY > 24) head.classList.add("scrolled");
    else head.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile nav */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* floating preview on service rows */
  var peek = document.getElementById("peek");
  var rows = document.querySelectorAll(".index-row");
  if (peek && window.matchMedia("(hover:hover) and (min-width:1081px)").matches) {
    var img = peek.querySelector("img");
    rows.forEach(function (row) {
      row.addEventListener("mouseenter", function () {
        var src = row.getAttribute("data-img");
        if (src) img.src = src;
        peek.classList.add("on");
      });
      row.addEventListener("mouseleave", function () { peek.classList.remove("on"); });
      row.addEventListener("mousemove", function (e) {
        peek.style.left = e.clientX + "px";
        peek.style.top = e.clientY + "px";
      });
    });
  }

  /* plan buttons preselect the package */
  var form = document.getElementById("quoteForm");
  var planSelect = form ? form.querySelector('select[name="plan"]') : null;
  document.querySelectorAll("[data-plan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (planSelect) planSelect.value = btn.getAttribute("data-plan");
    });
  });

  /* quote form -> whatsapp */
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var get = function (n) {
        var el = form.querySelector('[name="' + n + '"]');
        return el ? el.value.trim() : "";
      };
      var name = get("name");
      if (!name) {
        var nameInput = form.querySelector('[name="name"]');
        nameInput.focus();
        nameInput.style.borderColor = "#b0121c";
        return;
      }
      var lines = [
        "السلام عليكم، عايز عرض سعر لباقة إدارة صفحة.",
        "الاسم: " + name,
        "المادة: " + (get("subject") || "—"),
        "الصفحة: " + (get("page") || "—"),
        "الباقة: " + (get("plan") || "مش متأكد لسه")
      ];
      var note = get("note");
      if (note) lines.push("ملاحظات: " + note);
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    });
  }


  /* poster price calculator */
  (function () {
    var qty = document.getElementById("qty");
    if (!qty) return;
    var rateEl = document.getElementById("calcRate");
    var totalEl = document.getElementById("calcTotal");
    var go = document.getElementById("calcGo");
    function rate(n) { return n <= 5 ? 150 : (n <= 20 ? 100 : 75); }
    function render() {
      var n = Math.max(1, Math.min(200, parseInt(qty.value, 10) || 1));
      qty.value = n;
      var r = rate(n);
      rateEl.textContent = "سعر البوستر: " + r + " جنيه";
      totalEl.textContent = (n * r).toLocaleString("en-US");
    }
    qty.addEventListener("input", render);
    qty.addEventListener("change", render);
    document.querySelectorAll(".qty-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        qty.value = (parseInt(qty.value, 10) || 1) + parseInt(b.getAttribute("data-step"), 10);
        render();
      });
    });
    if (go) go.addEventListener("click", function () {
      var n = parseInt(qty.value, 10) || 1;
      window.location.href = "order.html?qty=" + n;
    });
    render();
  })();

  /* order page: carry the calculator hand-off and the chosen package */
  (function () {
    if (!form) return;
    var params = new URLSearchParams(window.location.search);
    var qtyParam = parseInt(params.get("qty"), 10);
    if (qtyParam > 0 && qtyParam <= 200) {
      var r = qtyParam <= 5 ? 150 : (qtyParam <= 20 ? 100 : 75);
      var noteEl = form.querySelector('textarea[name="note"]');
      if (noteEl && !noteEl.value) {
        noteEl.value = "عايز " + qtyParam + " بوستر — الإجمالي " + (qtyParam * r).toLocaleString("en-US") + " جنيه حسب الحاسبة.";
      }
    }
    var planParam = params.get("plan");
    if (planParam && planSelect) {
      for (var i = 0; i < planSelect.options.length; i++) {
        if (planSelect.options[i].value.indexOf(planParam) === 0) { planSelect.value = planSelect.options[i].value; break; }
      }
    }
  })();

  /* year */
  var copy = document.querySelector(".foot-bottom span");
  if (copy) copy.textContent = copy.textContent.replace("2026", new Date().getFullYear());
})();
