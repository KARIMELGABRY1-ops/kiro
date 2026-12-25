/* ==========================================================================
   KIRO V2 — home page behaviour
   Calculator, order form and the work lightbox. Language-correct by
   construction: every generated string comes from kiroPick(ar, en), and a
   package name is never translated — it goes out exactly as written on the
   card, which is the name Karim uses on WhatsApp.
   ========================================================================== */
(function () {
  "use strict";

  function lang() { return document.documentElement.getAttribute("lang") === "en" ? "en" : "ar"; }
  function pick(ar, en) { return lang() === "en" ? en : ar; }
  function $(s, r) { return (r || document).querySelector(s); }

  /* ---------- poster calculator --------------------------------------- */
  (function () {
    var qty = document.getElementById("qty");
    if (!qty) return;
    var grid = document.getElementById("calcGrid");
    var qtyVal = document.getElementById("qtyVal");
    var rateEl = document.getElementById("calcRate");
    var totalEl = document.getElementById("calcTotal");
    var tipEl = document.getElementById("calcTip");
    var tiers = document.getElementById("calcTiers");
    var go = document.getElementById("calcGo");
    var ART = ["p1", "p2", "p3", "p4", "p5", "p6"];
    var MAX_DRAWN = 9;

    function rate(n) { return n <= 5 ? 150 : (n <= 20 ? 100 : 75); }

    function card(n, i) {
      var el = document.createElement("div");
      el.className = "h-pc";
      var img = document.createElement("img");
      img.src = "assets/img/" + ART[i % ART.length] + ".webp";
      img.alt = "";
      img.width = 300; img.height = 400;
      img.loading = "lazy";
      var tag = document.createElement("i");
      tag.textContent = n;
      el.appendChild(img); el.appendChild(tag);
      return el;
    }

    function draw(n) {
      if (!grid) return;
      var shown = Math.min(n, MAX_DRAWN);
      var more = grid.querySelector(".h-pc-more");
      if (more) more.remove();
      var cards = grid.querySelectorAll(".h-pc");
      for (var i = cards.length; i < shown; i++) grid.appendChild(card(i + 1, i));
      for (var j = cards.length - 1; j >= shown; j--) grid.removeChild(cards[j]);
      if (n > MAX_DRAWN) {
        var badge = document.createElement("div");
        badge.className = "h-pc-more";
        badge.innerHTML = '<span dir="ltr">+' + (n - MAX_DRAWN) + "</span>";
        grid.appendChild(badge);
      }
    }

    function render() {
      var n = Math.max(1, Math.min(200, parseInt(qty.value, 10) || 1));
      qty.value = n;
      var r = rate(n);
      if (qtyVal) qtyVal.textContent = n;
      if (rateEl) rateEl.textContent = pick("سعر البوستر: ", "Poster price: ") + r + pick(" جنيه", " EGP");
      if (totalEl) totalEl.textContent = (n * r).toLocaleString("en-US");
      if (tiers) {
        var t = n <= 5 ? 1 : (n <= 20 ? 2 : 3);
        Array.prototype.forEach.call(tiers.querySelectorAll("li"), function (li) {
          li.classList.toggle("on", parseInt(li.getAttribute("data-tier"), 10) === t);
        });
      }
      /* the 6-cheaper-than-5 step is a real rule: say it before it confuses anyone */
      if (tipEl) {
        if (n === 5) {
          tipEl.hidden = false;
          tipEl.textContent = pick(
            "زوّد بوستر واحد وهتدفع 600 جنيه بدل 750 — سعر الستة أرخص.",
            "Add one more poster and pay EGP 600 instead of 750 — six cost less than five."
          );
        } else if (n === 20) {
          tipEl.hidden = false;
          tipEl.textContent = pick(
            "بوستر واحد كمان بيدخلك شريحة الـ 75 جنيه.",
            "One more poster puts you on the EGP 75 tier."
          );
        } else {
          tipEl.hidden = true;
        }
      }
      draw(n);
    }

    qty.addEventListener("input", render);
    qty.addEventListener("change", render);
    Array.prototype.forEach.call(document.querySelectorAll(".h-step"), function (b) {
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
    document.addEventListener("kiro:lang", render);
  })();

  /* ---------- order form → WhatsApp ----------------------------------- */
  (function () {
    var form = document.getElementById("quoteForm");
    if (!form) return;

    function val(name) {
      var el = form.querySelector('[name="' + name + '"]');
      return el ? el.value.trim() : "";
    }

    function build() {
      var plan = val("plan") || pick("مش متأكد لسه", "Not sure yet");
      var lines = [
        pick("السلام عليكم كيرو 👋", "Hello KIRO 👋"),
        pick("عايز أطلب: ", "I'd like to order: ") + plan,
        pick("الاسم: ", "Name: ") + val("name"),
        pick("المادة: ", "Subject: ") + (val("subject") || "—"),
        pick("الصفحة: ", "Page: ") + (val("page") || "—")
      ];
      var note = val("note");
      if (note) lines.push(pick("ملاحظات: ", "Notes: ") + note);
      return "https://wa.me/201055663606?text=" + encodeURIComponent(lines.join("\n"));
    }

    function showError(input, text) {
      input.setAttribute("aria-invalid", "true");
      var field = input.closest(".k-field");
      var err = field ? field.querySelector(".err") : null;
      if (!err && field) {
        err = document.createElement("span");
        err.className = "err";
        field.appendChild(err);
      }
      if (err) { err.textContent = text; err.hidden = false; }
      input.focus();
    }

    function clearError(input) {
      input.removeAttribute("aria-invalid");
      var field = input.closest(".k-field");
      var err = field ? field.querySelector(".err") : null;
      if (err) { err.hidden = true; err.textContent = ""; }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      if (!name.value.trim()) {
        showError(name, pick("اكتب اسمك الأول الأول.", "Please write your name first."));
        return;
      }
      clearError(name);
      window.open(build(), "_blank", "noopener");
    });

    form.addEventListener("input", function (e) {
      if (e.target && e.target.name === "name" && e.target.value.trim()) clearError(e.target);
    });

    /* hand-offs from the calculator and from the plan buttons */
    var params = new URLSearchParams(window.location.search);
    var qtyParam = parseInt(params.get("qty"), 10);
    if (qtyParam > 0 && qtyParam <= 200) {
      var r = qtyParam <= 5 ? 150 : (qtyParam <= 20 ? 100 : 75);
      var noteEl = form.querySelector('[name="note"]');
      if (noteEl && !noteEl.value) {
        noteEl.value = pick("عايز ", "I want ") + qtyParam + pick(" بوستر — الإجمالي ", " posters — total ") +
          (qtyParam * r).toLocaleString("en-US") + pick(" جنيه حسب الحاسبة.", " EGP by the calculator.");
      }
    }
    var planParam = params.get("plan");
    if (planParam) {
      var sel = form.querySelector('select[name="plan"]');
      if (sel) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value.indexOf(planParam) === 0) { sel.selectedIndex = i; break; }
        }
      }
    }
  })();

  /* ---------- work lightbox ------------------------------------------- */
  (function () {
    var lb = document.getElementById("lb");
    if (!lb) return;
    var img = document.getElementById("lbImg");
    var cnt = document.getElementById("lbCount");
    var items = [], idx = 0, opener = null;

    function collect() {
      items = Array.prototype.slice.call(document.querySelectorAll(".h-tile:not([hidden]) img"));
    }
    function show(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      img.src = items[idx].currentSrc || items[idx].src;
      img.alt = items[idx].alt || "";
      cnt.textContent = (idx + 1) + " / " + items.length;
    }
    function open(i, el) {
      collect(); opener = el; show(i);
      lb.hidden = false;
      document.body.classList.add("k-locked");
      document.getElementById("lbClose").focus();
    }
    function close() {
      lb.hidden = true;
      document.body.classList.remove("k-locked");
      img.removeAttribute("src");
      if (opener) opener.focus();
    }
    document.addEventListener("click", function (e) {
      var tile = e.target.closest ? e.target.closest(".h-tile") : null;
      if (!tile) return;
      e.preventDefault();
      collect();
      open(items.indexOf(tile.querySelector("img")), tile);
    });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) {
        if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("h-tile")) {
          e.preventDefault();
          collect();
          open(items.indexOf(e.target.querySelector("img")), e.target);
        }
        return;
      }
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(idx - 1);
      else if (e.key === "ArrowLeft") show(idx + 1);
    });
    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbPrev").addEventListener("click", function () { show(idx - 1); });
    document.getElementById("lbNext").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  })();

  /* ---------- footer year --------------------------------------------- */
  var fine = document.querySelector(".h-foot-fine");
  if (fine) fine.textContent = fine.textContent.replace("2026", String(new Date().getFullYear()));
})();

/* order page: the package cards fill the form's package field */
(function () {
  var picks = document.querySelectorAll("[data-pick]");
  var sel = document.getElementById("fPlan");
  if (!picks.length || !sel) return;
  function nums(text) { return (text.replace(/,/g, "").match(/\d+/g) || []); }
  Array.prototype.forEach.call(picks, function (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function () {
      var want = (btn.getAttribute("data-price") || "").replace(/,/g, "");
      var hit = null;
      Array.prototype.forEach.call(sel.options, function (o) {
        if (!hit && nums(o.textContent).indexOf(want) !== -1) hit = o;
      });
      if (hit) sel.value = hit.value;
      Array.prototype.forEach.call(picks, function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      sel.dispatchEvent(new Event("change"));
      var f = document.getElementById("quoteForm");
      if (f) f.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();
