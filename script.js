(function () {
  "use strict";
  window.__kiroMotion = true;
  var T = function (s) { return window.kiroT ? window.kiroT(s) : s; };
  var PHONE = "201055663606";

  /* header state */
  var head = document.querySelector(".site-head");
  if (document.querySelector(".offer-band:not(.band-static)")) document.body.classList.add("has-band");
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
        T("السلام عليكم، عايز عرض سعر لباقة إدارة صفحة."),
        T("الاسم: ") + name,
        T("المادة: ") + (get("subject") || "—"),
        T("الصفحة: ") + (get("page") || "—"),
        T("الباقة: ") + T(get("plan") || "مش متأكد لسه")
      ];
      var note = get("note");
      if (note) lines.push(T("ملاحظات: ") + note);
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    });
  }


  /* poster price calculator — one card per poster */
  (function () {
    var qty = document.getElementById("qty");
    if (!qty) return;
    var grid = document.getElementById("calcGrid");
    var qtyVal = document.getElementById("qtyVal");
    var rateEl = document.getElementById("calcRate");
    var totalEl = document.getElementById("calcTotal");
    var tiers = document.getElementById("calcTiers");
    var go = document.getElementById("calcGo");
    var ART = ["p1", "p2", "p3", "p4", "p5", "p6"];
    var MAX_DRAWN = 9;
    function rate(n) { return n <= 5 ? 150 : (n <= 20 ? 100 : 75); }
    function makeCard(n, i) {
      var el = document.createElement("div");
      el.className = "pc";
      var img = document.createElement("img");
      img.src = "assets/img/" + ART[i % ART.length] + ".webp";
      img.alt = "";
      img.width = 300; img.height = 400;
      var tag = document.createElement("i");
      tag.textContent = n;
      el.appendChild(img);
      el.appendChild(tag);
      return el;
    }
    function draw(n) {
      if (!grid) return;
      var shown = Math.min(n, MAX_DRAWN);
      var more = grid.querySelector(".pc-more");
      if (more) more.parentNode.removeChild(more);
      var cards = grid.querySelectorAll(".pc");
      for (var i = cards.length; i < shown; i++) grid.appendChild(makeCard(i + 1, i));
      for (var j = cards.length - 1; j >= shown; j--) grid.removeChild(cards[j]);
      if (n > MAX_DRAWN) {
        var badge = document.createElement("div");
        badge.className = "pc-more";
        badge.innerHTML = '<span dir="ltr">+' + (n - MAX_DRAWN) + "</span>";
        grid.appendChild(badge);
      }
    }
    function render() {
      var n = Math.max(1, Math.min(200, parseInt(qty.value, 10) || 1));
      qty.value = n;
      var r = rate(n);
      if (qtyVal) qtyVal.textContent = n;
      rateEl.textContent = T("سعر البوستر: ") + r + T(" جنيه");
      totalEl.textContent = (n * r).toLocaleString("en-US");
      if (tiers) {
        var t = n <= 5 ? 1 : (n <= 20 ? 2 : 3);
        tiers.querySelectorAll("li").forEach(function (li) {
          li.classList.toggle("on", parseInt(li.getAttribute("data-tier"), 10) === t);
        });
      }
      draw(n);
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
    document.addEventListener("kiro:lang", render);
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
        noteEl.value = T("عايز ") + qtyParam + T(" بوستر — الإجمالي ") + (qtyParam * r).toLocaleString("en-US") + T(" جنيه حسب الحاسبة.");
      }
    }
    var planParam = params.get("plan");
    if (planParam && planSelect) {
      for (var i = 0; i < planSelect.options.length; i++) {
        if (planSelect.options[i].value.indexOf(planParam) === 0) { planSelect.value = planSelect.options[i].value; break; }
      }
    }
  })();



  /* theme + language preferences */
  (function () {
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
  })();


  /* pointer light + card spotlight: one listener, one composited layer, fine pointers only */
  (function () {
    var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    var calm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (!fine || calm) return;
    var light = document.createElement("div");
    light.className = "cursor-light";
    light.setAttribute("aria-hidden", "true");
    document.body.appendChild(light);
    var tx = window.innerWidth / 2, ty = window.innerHeight / 3, cx = tx, cy = ty, raf = 0, started = false, last = 0;
    /* time-based easing: same feel at 60 Hz and 144 Hz, no frame counting */
    function frame(now) {
      var dt = last ? Math.min(now - last, 64) : 16.7;
      last = now;
      var k = 1 - Math.pow(1 - 0.16, dt / 16.7);
      cx += (tx - cx) * k; cy += (ty - cy) * k;
      light.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      if (Math.abs(tx - cx) > 0.6 || Math.abs(ty - cy) > 0.6) raf = requestAnimationFrame(frame);
      else { raf = 0; last = 0; }
    }
    document.addEventListener("pointermove", function (e) {
      if (!started) { started = true; light.classList.add("on"); }
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(frame);
      var card = e.target.closest ? e.target.closest(".gana,.plan") : null;
      if (card) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
        if (!card.classList.contains("lit")) card.classList.add("lit");
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { light.classList.remove("on"); }, { passive: true });
  })();

  /* pause ambient motion on the flagship card while it is off screen */
  (function () {
    var card = document.querySelector(".gana");
    if (!card || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        card.classList.toggle("offscreen", !en.isIntersecting);
      });
    }, { rootMargin: "120px" });
    io.observe(card);
  })();

  /* work gallery: click any poster to see it full size */
  (function () {
    var lb = document.getElementById("lb");
    if (!lb) return;
    var img = document.getElementById("lbImg"),
        cnt = document.getElementById("lbCount"),
        items = [], idx = 0, opener = null;

    function collect() {
      items = Array.prototype.slice.call(document.querySelectorAll(".gal-item img"));
    }
    function show(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      img.src = items[idx].currentSrc || items[idx].src;
      img.alt = items[idx].alt || "";
      cnt.textContent = (idx + 1) + " / " + items.length;
    }
    function open(i, el) {
      collect();
      opener = el;
      show(i);
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      document.getElementById("lbClose").focus();
    }
    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      img.removeAttribute("src");
      if (opener) opener.focus();
    }
    document.addEventListener("click", function (e) {
      var fig = e.target.closest ? e.target.closest(".gal-item") : null;
      if (!fig) return;
      e.preventDefault();
      collect();
      open(items.indexOf(fig.querySelector("img")), fig);
    });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) {
        if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("gal-item")) {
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

  /* year */
  var copy = document.querySelector(".foot-bottom span");
  if (copy) copy.textContent = copy.textContent.replace("2026", new Date().getFullYear());
})();

/* ---------- motion: numbers count up once, where a number is the point ---------- */
(function () {
  var nums = document.querySelectorAll(".price b .n");
  if (!nums.length || !("IntersectionObserver" in window)) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fmt(n) { return n.toLocaleString("en-US"); }
  function run(el) {
    var target = parseInt((el.textContent || "").replace(/[^\d]/g, ""), 10);
    if (!isFinite(target) || target <= 0 || reduce) return;
    var t0 = null, dur = 1100;
    el.textContent = "0";
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e));
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
    });
  }, { threshold: 0.6 });
  nums.forEach(function (el) { io.observe(el); });
})();
