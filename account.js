/* KIRO — teacher account area (Supabase auth + teacher dashboard + admin panel) */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var SUPABASE_URL = "https://slxcpdfglnfehivzjfex.supabase.co";
var SUPABASE_KEY = "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ";
var sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true } });

function T(s) {
  var en = document.documentElement.getAttribute("lang") === "en";
  return en && window.kiroT ? window.kiroT(s) : s;
}

function $(id) { return document.getElementById(id); }
function show(el, on) { if (el) el.hidden = !on; }
function msg(el, text, bad) {
  if (!el) return;
  el.textContent = text || "";
  el.hidden = !text;
  el.className = "acc-msg" + (bad ? " bad" : "");
}
function code() {
  var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
  var buf = new Uint8Array(6);
  (window.crypto || window.msCrypto).getRandomValues(buf);
  for (var i = 0; i < 6; i++) s += a[buf[i] % a.length];
  return "K-" + s;
}
function statusLabel(s) {
  var m = { pending: T("قيد المراجعة"), approved: T("معتمد"), blocked: T("موقوف") };
  return m[s] || s || "—";
}
function refLabel(s) {
  var m = { pending: T("مستني الدفع"), confirmed: T("اتأكد — النقطة اتحسبت"), credited: T("اتأكد — النقطة اتحسبت") };
  return m[s] || s;
}

function list(el, rows, empty, render) {
  if (!el) return;
  el.innerHTML = "";
  if (!rows || !rows.length) { el.innerHTML = '<li class="acc-empty">' + empty + "</li>"; return; }
  rows.forEach(function (r) {
    var li = document.createElement("li");
    li.innerHTML = "<b></b><span></span>";
    var out = render(r);
    li.querySelector("b").textContent = out[0];
    li.querySelector("span").textContent = out[1];
    el.appendChild(li);
  });
}

async function loadDashboard(row, user, subs) {
  show($("accSignin"), false); show($("accForm"), false); show($("accDash"), true); show($("accLoading"), false);
  $("accName").textContent = row.full_name || "—";
  $("accMail").textContent = row.email || user.email || "—";
  $("accAva").textContent = (row.full_name || "K").trim().charAt(0);
  $("accStatus").textContent = statusLabel(row.status);
  $("accStatus").className = "acc-badge st-" + (row.status || "pending");
  $("accPoints").textContent = row.points_total || 0;
  $("accCode").textContent = row.referral_code || "—";
  var link = window.location.origin + window.location.pathname.replace(/account\.html$/, "signup.html") + "?ref=" + (row.referral_code || "");
  $("accLink").textContent = link;

  $("accCopy").onclick = function () {
    if (navigator.clipboard) navigator.clipboard.writeText(row.referral_code || "");
    $("accCopy").textContent = T("اتنسخ");
    setTimeout(function () { $("accCopy").textContent = T("انسخ الكود"); }, 1600);
  };
  $("accCopyLink").onclick = function () {
    if (navigator.clipboard) navigator.clipboard.writeText(link);
    $("accCopyLink").textContent = T("اتنسخ");
    setTimeout(function () { $("accCopyLink").textContent = T("انسخ اللينك"); }, 1600);
  };

  var refs = (await sb.rpc("my_referrals")).data || [];
  $("accRefs").textContent = refs.filter(function (r) { return r.status === "confirmed" || r.confirmed_at; }).length;
  list($("accRefList"), refs, T("مفيش ترشيحات لسه."), function (r) {
    var st = r.status === "confirmed" && r.source === "code_activation" ? T("اتفعّل — النقطة اتحسبت") : refLabel(r.status);
    var who = r.referred_name || r.referred_code || T("مدرس");
    var extra = r.package_name ? " — " + r.package_name + " " + (r.amount_paid_egp || 0) + T(" جنيه") : "";
    return [who, st + extra];
  });

  var offers = (await sb.rpc("my_offers")).data || [];
  list($("accOfferList"), offers, T("مفيش عروض لسه."), function (o) {
    var v = o.percent ? o.percent + T("٪ خصم") : (o.amount_egp ? o.amount_egp + T(" جنيه خصم") : T("عرض"));
    return [o.title || T("عرض"), v + (o.note ? " — " + o.note : "")];
  });

  var rws = (await sb.rpc("my_rewards")).data || [];
  $("accRewards").textContent = rws.filter(function (w) { return w.status !== "cancelled"; }).length;
  list($("accRewardList"), rws, T("مفيش مكافآت لسه."), function (w) {
    var st = w.status === "delivered" ? T("اتسلّمت") : w.status === "cancelled" ? T("ملغية") : T("قيد التنفيذ");
    return [w.label || T("مكافأة"), st + " — " + (w.points_spent || 0) + T(" نقطة")];
  });

  subs = subs || [];
  $("accSubs").textContent = subs.filter(function (x) { return x.status === "reserved" || x.status === "active"; }).length;
  list($("accSubList"), subs, T("مفيش باقات لسه."), function (s) {
    var st = s.status === "active" ? T("شغالة") : s.status === "reserved" ? T("محجوزة") : s.status === "completed" ? T("خلصت") : T("ملغية");
    return [(s.packages && s.packages.name_ar) || T("باقة"), (s.price_paid_egp || 0).toLocaleString("en-US") + T(" جنيه — ") + st];
  });

  var act = $("accActBtn");
  if (act) act.onclick = async function () {
    var m = $("accActMsg");
    var c = ($("accActCode").value || "").trim().toUpperCase();
    if (!c) { msg(m, T("اكتب الكود الأول."), true); return; }
    act.disabled = true; act.textContent = T("بنفعّل…");
    var r = await sb.rpc("activate_referral_code", { p_code: c });
    act.disabled = false; act.textContent = T("فعّل الكود");
    if (r.error) { msg(m, T("مش قادرين نفعّل الكود دلوقتي: ") + r.error.message, true); return; }
    var d = r.data || {};
    if (!d.ok) {
      var errs = { code_not_found: T("الكود مش موجود. راجع الحروف."), self: T("ده كودك انت."), already: T("انت متسجل بترشيح قبل كده."), no_teacher: T("كمّل بيانات حسابك الأول.") };
      msg(m, errs[d.error] || T("مش قادرين نفعّل الكود."), true);
      return;
    }
    msg(m, T("اتفعّل. اتسجل باسم ") + (d.referrer || T("المدرس")) + T(" والنقطة اتحسبت على طول."));
    $("accActCode").value = "";
    refresh();
  };
}


/* ---------- perks: offers, coupons and gifts the teacher can actually use ---------- */
function waPerk(p, pkg, final) {
  var isEn = document.documentElement.getAttribute("lang") === "en";
  var name = pkg.name_ar;
  var disc = p.percent ? p.percent + (isEn ? "% off" : "٪ خصم") : (p.amount ? p.amount + (isEn ? " EGP off" : " جنيه خصم") : (isEn ? "gift" : "هدية"));
  var gift = final === 0;
  var label = (p.title || "").replace(/^هدية\s*[:：]\s*/, "").replace(/^Gift\s*[:：]\s*/i, "");
  var lines = isEn ? (gift ? [
    "Hello 👋",
    "I'd like to claim my gift from KIRO Creative Agency: " + (label || name) + ".",
    "Total: gift, nothing to pay.",
    "Can we start?"
  ] : [
    "Hello 👋",
    "I'd like to order *" + name + "* from KIRO Creative Agency.",
    "My offer: " + (label || "") + " (" + disc + ")",
    "Price after the discount: EGP " + final + " (was EGP " + pkg.price_egp + ").",
    "Can we start?"
  ]) : (gift ? [
    "السلام عليكم 👋",
    "عايز أستلم هديتي من كيرو: " + (label || name) + ".",
    "الإجمالي: هدية، مفيش فلوس.",
    "ممكن نبدأ؟"
  ] : [
    "السلام عليكم 👋",
    "عايز أطلب *" + name + "* من KIRO Creative Agency.",
    "العرض بتاعي: " + (label || "") + " (" + disc + ")",
    "السعر بعد الخصم: " + final + " جنيه (بدل " + pkg.price_egp + ").",
    "ممكن نبدأ؟"
  ]);
  return "https://wa.me/201055663606?text=" + encodeURIComponent(lines.join("\n"));
}

async function loadPerks() {
  var box = $("accPerkList");
  if (!box) return;
  var pr = await sb.rpc("my_perks");
  var perks = (pr && pr.data) || [];
  var pk = ((await sb.from("packages").select("id,name_ar,price_egp").eq("is_active", true).order("sort_order")).data) || [];
  var live = perks.filter(function (p) { return p.state !== "used"; });
  box.innerHTML = "";
  if (!live.length) {
    box.innerHTML = '<p class="acc-empty">' + T("مفيش عروض أو هدايا دلوقتي.") + "</p>";
    return;
  }
  live.forEach(function (p) {
    var card = document.createElement("div");
    card.className = "acc-perk";
    var head = document.createElement("div");
    head.className = "acc-perk-head";
    head.innerHTML = "<b></b><span></span>";
    head.querySelector("b").textContent = p.title || T("عرض");
    head.querySelector("span").textContent = p.percent ? p.percent + T("٪ خصم") : (p.amount ? p.amount + T(" جنيه خصم") : T("هدية من كيرو"));
    card.appendChild(head);
    if (p.note) {
      var n = document.createElement("p");
      n.className = "acc-perk-note";
      n.textContent = p.note;
      card.appendChild(n);
    }
    var rows = document.createElement("div");
    rows.className = "acc-perk-rows";
    var pkgs = (p.kind === "gift" && p.package_id) ? pk.filter(function (x) { return x.id === p.package_id; }) : pk;
    if (!pkgs.length) pkgs = pk;
    pkgs.forEach(function (pkg) {
      var final = p.percent ? Math.round(pkg.price_egp * (100 - p.percent) / 100)
        : (p.amount ? Math.max(0, pkg.price_egp - p.amount) : 0);
      var row = document.createElement("div");
      row.className = "acc-perk-row";
      row.innerHTML = "<span class='nm'></span><span class='pr'></span><a class='btn btn-gold mini' target='_blank' rel='noopener'></a>";
      row.querySelector(".nm").textContent = pkg.name_ar;
      row.querySelector(".pr").textContent = final === 0
        ? T("ببلاش")
        : final.toLocaleString("en-US") + T(" جنيه") + " (" + pkg.price_egp.toLocaleString("en-US") + ")";
      var a = row.querySelector("a");
      a.href = waPerk(p, pkg, final);
      a.textContent = final === 0 ? T("استلم هديتك") : T("اطلب بالخصم");
      a.addEventListener("click", function () {
        sb.rpc("perk_mark", { p_kind: p.kind, p_ref: p.ref_id, p_action: "used" });
      });
      rows.appendChild(row);
    });
    card.appendChild(rows);
    box.appendChild(card);
  });
}

/* ---------- admin ---------- */
function couponMessage(c) {
  var pct = c.percent ? c.percent + T("٪") : "";
  return T("أهلاً 👋\nمعاك كود خصم ") + pct + T(" على خدمات وباقات KIRO Creative Agency.\nالكود: ") + c.code + T("\nقولّي عليه وانت بتحجز وأنا أخصمها ليك على طول.");
}

async function loadAdmin() {
  var me = (await sb.auth.getUser()).data.user;
  var adm = await sb.from("admins").select("user_id").eq("user_id", me ? me.id : "00000000-0000-0000-0000-000000000000").limit(1);
  if (adm.error || !adm.data || !adm.data.length) return;
  var box = $("accAdmin");
  if (!box) return;

  var [dir, tch, svc, pend, names, pkgs, cpn, offs] = await Promise.all([
    sb.rpc("admin_teacher_directory"),
    sb.rpc("admin_teachers_award"),
    sb.rpc("admin_services"),
    sb.rpc("admin_pending_referrals"),
    sb.rpc("admin_referral_names"),
    sb.from("packages").select("id,name_ar,price_egp").eq("is_active", true).order("sort_order"),
    sb.rpc("admin_coupons"),
    sb.rpc("admin_offers")
  ]);
  if (dir.error) { msg($("accMsg"), T("لوحة الإدارة مش متاحة للحساب ده."), true); return; }
  box.hidden = false;

  var teachers = (tch && tch.data) || [];
  var services = (svc && svc.data) || [];
  var tOpts = teachers.map(function (t) {
    return '<option value="' + t.id + '">' + t.name + " — " + (t.points_total || 0) + " نقطة</option>";
  }).join("");
  ["accAwardTeacher", "accOffTeacher", "accDiscTeacher"].forEach(function (id) {
    if ($(id)) $(id).innerHTML = tOpts || '<option value="">' + T("مفيش مدرسين") + '</option>';
  });
  if ($("accAwardService")) {
    $("accAwardService").innerHTML = services.map(function (s) {
      return '<option value="' + s.id + '">' + s.name_ar + " — " + s.price_egp + " جنيه</option>";
    }).join("") || '<option value="">' + T("مفيش خدمات") + '</option>';
  }

  /* teacher directory */
  var tb = $("accDir") && $("accDir").querySelector("tbody");
  if (tb) {
    tb.innerHTML = "";
    var rows = (dir && dir.data) || [];
    if (!rows.length) { tb.innerHTML = '<tr><td colspan="8">' + T("مفيش مدرسين لسه.") + '</td></tr>'; }
    rows.forEach(function (t) {
      var tr = document.createElement("tr");
      var cells = [t.full_name || "—", t.phone || "—", t.subject || "—", t.email || "—",
                   t.package_name || "—", String(t.points || 0), statusLabel(t.status)];
      cells.forEach(function (v) {
        var td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
      });
      var td = document.createElement("td");
      if (t.page_url) {
        var a = document.createElement("a");
        a.href = t.page_url; a.target = "_blank"; a.rel = "noopener"; a.textContent = T("الصفحة");
        td.appendChild(a);
      } else { td.textContent = "—"; }
      tr.appendChild(td);
      tb.appendChild(tr);
    });
  }

  /* pending referrals */
  var pRows = (pend && pend.data) || [];
  var nm = {};
  ((names && names.data) || []).forEach(function (n) { nm[n.id] = n; });
  var options = ((pkgs && pkgs.data) || []).map(function (p) {
    return '<option value="' + p.id + '" data-price="' + p.price_egp + '">' + p.name_ar + " — " + p.price_egp + " جنيه</option>";
  }).join("");
  var ul = $("accPending");
  if (ul) {
    ul.innerHTML = "";
    if (!pRows.length) { ul.innerHTML = '<li class="acc-empty">' + T("مفيش ترشيحات مستنية.") + '</li>'; }
    pRows.forEach(function (r) {
      var n = nm[r.id] || {};
      var li = document.createElement("li");
      li.innerHTML = '<span class="who"></span><select class="pkg">' + options + "</select>" +
                     '<input class="amt" inputmode="numeric" placeholder="' + T("المبلغ") + '"><button class="mini">أكّد</button>';
      li.querySelector(".who").textContent = (n.referrer || "—") + " ← " + (n.referred || r.referral_code || "—");
      var sel = li.querySelector(".pkg"), amt = li.querySelector(".amt"), btn = li.querySelector(".mini");
      sel.addEventListener("change", function () {
        var opt = sel.options[sel.selectedIndex];
        if (!amt.value) amt.value = opt.getAttribute("data-price") || "";
      });
      btn.addEventListener("click", async function () {
        var pkg = sel.value, amount = parseInt(amt.value, 10);
        if (!pkg || !amount) { btn.textContent = T("ناقص"); return; }
        btn.disabled = true; btn.textContent = "…";
        var rpc = await sb.rpc("admin_confirm_referral", { p_ref: r.id, p_package: pkg, p_amount: amount });
        if (rpc.error) { btn.textContent = T("خطأ"); btn.disabled = false; return; }
        btn.textContent = T("اتأكد");
        setTimeout(function () { refresh(); }, 900);
      });
      ul.appendChild(li);
    });
  }

  /* award a service */
  var awardBtn = $("accAwardSave");
  if (awardBtn) awardBtn.onclick = async function () {
    var m = $("accAwardMsg");
    var t = $("accAwardTeacher").value, s = $("accAwardService").value;
    if (!t || !s) { msg(m, T("اختار مدرس وخدمة."), true); return; }
    awardBtn.disabled = true; awardBtn.textContent = "…";
    var r = await sb.rpc("admin_award_service", { p_teacher: t, p_service: s, p_note: ($("accAwardNote").value || "").trim() });
    awardBtn.disabled = false; awardBtn.textContent = T("امنح الخدمة");
    if (r.error) { msg(m, T("مش اتحفظ: ") + r.error.message, true); return; }
    var d = r.data || {};
    if (!d.ok) {
      msg(m, d.error === "not_enough_points" ? (T("المدرس عنده ") + (d.points || 0) + T(" نقطة بس، محتاج ١٠.")) : T("مش قادرين نمنح الخدمة."), true);
      return;
    }
    msg(m, T("اتمنحت: ") + d.service + T(". فاضل للمدرس ") + d.points_left + T(" نقطة."));
    $("accAwardNote").value = "";
    setTimeout(function () { refresh(); }, 900);
  };


  /* gifts */
  if ($("accGiftTeacher")) {
    $("accGiftTeacher").innerHTML = tOpts || '<option value="">' + T("مفيش مدرسين") + "</option>";
    $("accGiftPackage").innerHTML = ((pkgs && pkgs.data) || []).map(function (p) {
      return '<option value="' + p.id + '">' + p.name_ar + " — " + p.price_egp + T(" جنيه") + "</option>";
    }).join("") || '<option value="">' + T("مفيش باقات") + "</option>";
    $("accGiftService").innerHTML = services.map(function (s2) {
      return '<option value="' + s2.id + '">' + s2.name_ar + " — " + s2.price_egp + T(" جنيه") + "</option>";
    }).join("") || '<option value="">' + T("مفيش خدمات") + "</option>";
    $("accGiftKind").addEventListener("change", function () {
      var isPkg = this.value === "package";
      $("accGiftPackage").hidden = !isPkg;
      $("accGiftService").hidden = isPkg;
    });
  }
  var giftSave = $("accGiftSave");
  if (giftSave) giftSave.onclick = async function () {
    var m = $("accGiftMsg");
    var t = $("accGiftTeacher").value, kind = $("accGiftKind").value;
    var pkg = kind === "package" ? $("accGiftPackage").value : null;
    var svc = kind === "service" ? $("accGiftService").value : null;
    if (!t || (kind === "package" && !pkg) || (kind === "service" && !svc)) { msg(m, T("اختار مدرس واللي هتدهوله."), true); return; }
    giftSave.disabled = true; giftSave.textContent = "…";
    var r = await sb.rpc("admin_gift_grant", { p_teacher: t, p_kind: kind, p_package: pkg, p_service: svc, p_label: null, p_note: ($("accGiftNote").value || "").trim() });
    giftSave.disabled = false; giftSave.textContent = T("امنح الهدية");
    if (r.error) { msg(m, T("مش اتحفظ: ") + r.error.message, true); return; }
    var d = r.data || {};
    if (!d.ok) { msg(m, d.error === "not_admin" ? T("الحساب ده مش إدمن.") : T("مش قادرين نمنح الهدية."), true); return; }
    msg(m, T("الهدية اتمنحت. هتظهرله أول ما يفتح حسابه."));
    $("accGiftNote").value = "";
    setTimeout(function () { refresh(); }, 900);
  };

  /* gift list */
  var giftList = $("accGiftList");
  if (giftList) {
    giftList.innerHTML = "";
    var gr = ((await sb.rpc("admin_gifts")).data) || [];
    if (!gr.length) { giftList.innerHTML = '<li class="acc-empty">' + T("مفيش هدايا لسه.") + "</li>"; }
    gr.forEach(function (g) {
      var li = document.createElement("li");
      li.innerHTML = "<b></b><span></span>";
      li.querySelector("b").textContent = g.teacher_name || "—";
      li.querySelector("span").textContent = g.label + (g.status === "used" ? T(" · اتسلّمت") : T(" · مستنية"));
      giftList.appendChild(li);
    });
  }

  /* coupons */
  var cpnList = $("accCpnList");
  if (cpnList) {
    cpnList.innerHTML = "";
    var cr = (cpn && cpn.data) || [];
    if (!cr.length) { cpnList.innerHTML = '<li class="acc-empty">' + T("مفيش كوبونات لسه.") + '</li>'; }
    cr.forEach(function (c) {
      var li = document.createElement("li");
      li.innerHTML = '<b></b><span></span><button class="mini">رسالة</button><button class="mini">' + (c.is_active ? T("إيقاف") : T("تشغيل")) + "</button>";
      li.querySelector("b").textContent = c.code + " — " + c.percent + T("٪");
      li.querySelector("span").textContent = (c.teacher_name || T("لكل المدرسين")) + (c.is_active ? "" : T(" · موقوف"));
      li.querySelectorAll(".mini")[0].onclick = function () {
        show($("accCpnMsgBox"), true);
        $("accCpnMsg").value = couponMessage(c);
        $("accCpnCopy").onclick = function () {
          if (navigator.clipboard) navigator.clipboard.writeText($("accCpnMsg").value);
          $("accCpnCopy").textContent = T("اتنسخت");
          setTimeout(function () { $("accCpnCopy").textContent = T("انسخ الرسالة"); }, 1600);
        };
      };
      li.querySelectorAll(".mini")[1].onclick = async function () {
        var r = await sb.rpc("admin_toggle_coupon", { p_id: c.id, p_active: !c.is_active });
        if (!r.error) refresh();
      };
      cpnList.appendChild(li);
    });
  }
  var cpnSave = $("accCpnSave");
  if (cpnSave) cpnSave.onclick = async function () {
    var m = $("accCpnMsgBox");
    var c = ($("accCpnCode").value || "").trim().toUpperCase();
    var pct = parseInt($("accCpnPercent").value, 10);
    if (!c || !pct) { show(m, true); $("accCpnMsg").value = T("اكتب الكود ونسبة الخصم."); return; }
    cpnSave.disabled = true; cpnSave.textContent = "…";
    var r = await sb.rpc("admin_create_coupon", { p_code: c, p_percent: pct, p_teacher: null, p_note: ($("accCpnNote").value || "").trim() });
    cpnSave.disabled = false; cpnSave.textContent = T("أنشئ كوبون");
    if (r.error) { show(m, true); $("accCpnMsg").value = T("مش اتحفظ: ") + r.error.message; return; }
    var d = r.data || {};
    if (!d.ok) {
      show(m, true);
      $("accCpnMsg").value = d.error === "code_exists" ? T("الكود موجود قبل كده.") : T("مش قادرين نحفظ الكوبون.");
      return;
    }
    $("accCpnCode").value = ""; $("accCpnPercent").value = ""; $("accCpnNote").value = "";
    refresh();
  };

  /* offers */
  var offList = $("accOffList");
  if (offList) {
    offList.innerHTML = "";
    var or = (offs && offs.data) || [];
    if (!or.length) { offList.innerHTML = '<li class="acc-empty">' + T("مفيش عروض لسه.") + '</li>'; }
    or.forEach(function (o) {
      var li = document.createElement("li");
      li.innerHTML = "<b></b><span></span>";
      var v = o.percent ? o.percent + T("٪") : (o.amount_egp ? o.amount_egp + T(" جنيه") : "");
      li.querySelector("b").textContent = (o.teacher_name || "—") + " — " + o.title;
      li.querySelector("span").textContent = (v + (o.note ? " · " + o.note : "") + (o.is_active ? "" : T(" · موقوف")));
      offList.appendChild(li);
    });
  }
  var offSave = $("accOffSave");
  if (offSave) offSave.onclick = async function () {
    var t = $("accOffTeacher").value, title = ($("accOffTitle").value || "").trim();
    if (!t || !title) { alert(T("اختار مدرس واكتب اسم العرض.")); return; }
    offSave.disabled = true; offSave.textContent = "…";
    var r = await sb.rpc("admin_create_offer", {
      p_teacher: t, p_title: title,
      p_percent: parseInt($("accOffPercent").value, 10) || 0,
      p_amount: parseInt($("accOffAmount").value, 10) || 0,
      p_note: ($("accOffNote").value || "").trim()
    });
    offSave.disabled = false; offSave.textContent = T("احفظ العرض");
    if (r.error) { alert(T("مش اتحفظ: ") + r.error.message); return; }
    $("accOffTitle").value = ""; $("accOffPercent").value = ""; $("accOffAmount").value = ""; $("accOffNote").value = "";
    refresh();
  };

  /* discount */
  if ($("accDiscSave")) $("accDiscSave").onclick = async function () {
    var m = $("accDiscMsg");
    var pct = parseInt($("accDiscPercent").value, 10);
    if (!teachers.length || !pct) { msg(m, T("اختار مدرس واكتب نسبة الخصم."), true); return; }
    var r = await sb.rpc("admin_set_discount", { p_teacher: $("accDiscTeacher").value, p_percent: pct, p_note: ($("accDiscNote").value || "").trim() });
    if (r.error) { msg(m, T("مش اتحفظ: ") + r.error.message, true); return; }
    msg(m, T("الخصم اتحفظ."));
    $("accDiscPercent").value = ""; $("accDiscNote").value = "";
  };
}

function hasSessionCookie() {
  try {
    return document.cookie.split("; ").some(function (c) { return c.indexOf("kiro_s=") === 0; });
  } catch (e) { return false; }
}
function clearRemember() {
  try { localStorage.removeItem("kiro_ephemeral"); } catch (e) {}
  try { document.cookie = "kiro_s=;path=/;SameSite=Lax;Max-Age=0"; } catch (e) {}
}

async function refreshInner() {
  var sess = (await sb.auth.getSession()).data.session;
  show($("accLoading"), false);
  document.dispatchEvent(new CustomEvent("kiro:acc-ready"));
  if (!sess) {
    window.location.replace("login.html");
    return;
  }
  var eph = false;
  try { eph = localStorage.getItem("kiro_ephemeral") === "1"; } catch (e) {}
  if (eph && !hasSessionCookie()) {
    await sb.auth.signOut();
    clearRemember();
    window.location.replace("login.html");
    return;
  }
  var user = sess.user;
  var res = await sb.from("teacher_dashboard").select("*").eq("user_id", user.id).limit(1);
  if (res.error) { msg($("accMsg"), T("مش قادرين نقرا حسابك دلوقتي: ") + res.error.message, true); show($("accSignin"), true); return; }
  var adm = await sb.from("admins").select("user_id").eq("user_id", user.id).limit(1);
  var isAdmin = !(adm.error || !adm.data || !adm.data.length);
  var dash = $("accDash");
  if (dash) dash.classList.toggle("is-admin", isAdmin);
  if ($("accBox")) $("accBox").classList.toggle("is-admin", isAdmin);
  if (isAdmin) {
    show($("accSignin"), false); show($("accForm"), false); show(dash, true); show($("accLoading"), false);
    if (res.data && res.data.length) {
      var adminSubs = await sb.from("subscriptions").select("price_paid_egp,status,created_at,packages(name_ar)").order("created_at", { ascending: false });
      await loadDashboard(res.data[0], user, (adminSubs && adminSubs.data) || []);
    } else {
      var mdA = user.user_metadata || {};
      $("accName").textContent = mdA.full_name || mdA.name || user.email || "—";
      $("accMail").textContent = user.email || "—";
      $("accAva").textContent = ((mdA.full_name || mdA.name || "K") + "").trim().charAt(0);
      $("accStatus").textContent = "—";
      $("accPoints").textContent = "0";
      $("accCode").textContent = "—";
      $("accLink").textContent = "—";
    }
    await loadAdmin(user);
    return;
  }
  if (res.data && res.data.length) {
    var subs = await sb.from("subscriptions").select("price_paid_egp,status,created_at,packages(name_ar)").order("created_at", { ascending: false });
    await loadDashboard(res.data[0], user, (subs && subs.data) || []);
    await loadPerks();
    return;
  }
  show($("accForm"), true); show($("accSignin"), false); show($("accDash"), false);
  var f = $("accForm");
  var md = user.user_metadata || {};
  if (!f.full_name.value) f.full_name.value = md.full_name || md.name || "";
  if (md.phone && !f.phone.value) f.phone.value = md.phone;
  if (md.subject && !f.subject.value) f.subject.value = md.subject;
  if (md.page_url && !f.page_url.value) f.page_url.value = md.page_url;
  if (f.referral_code && !f.referral_code.value) {
    var stashed = "";
    try { stashed = localStorage.getItem("kiro_ref") || ""; } catch (e) {}
    f.referral_code.value = String(md.referral_code || stashed || "").trim().toUpperCase();
  }
}

async function refresh() {
  try { await refreshInner(); }
  catch (e) {
    show($("accLoading"), false);
    show($("accDash"), false); show($("accForm"), false); show($("accSignin"), true);
    msg($("accMsg"), T("مش قادرين نحمّل حسابك دلوقتي. جرّب تحديث الصفحة، ولو فضلت واقفة كلّمنا على واتساب."), true);
    try { console.error("account refresh failed", e); } catch (e2) {}
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var btn = $("accGoogle");
  if (btn) btn.addEventListener("click", async function () {
    msg($("accMsg"), "");
    btn.disabled = true; btn.textContent = T("بنجهّز الدخول…");
    var back = window.location.origin + window.location.pathname;
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } });
    if (r.error) { msg($("accMsg"), T("الدخول مش شغال دلوقتي: ") + r.error.message, true); btn.disabled = false; btn.textContent = T("الدخول بحساب جوجل"); }
  });

  var form = $("accForm");
  if (form) form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var fm = $("accFormMsg");
    show(fm, true); fm.className = "acc-msg"; fm.textContent = T("بنحفظ…");
    var sess = (await sb.auth.getSession()).data.session;
    if (!sess) { fm.className = "acc-msg bad"; fm.textContent = T("لازم تدخل تاني."); return; }
    var payload = {
      user_id: sess.user.id,
      full_name: form.full_name.value.trim(),
      email: sess.user.email,
      phone: form.phone.value.trim() || null,
      subject: form.subject.value.trim() || null,
      page_url: form.page_url.value.trim() || null,
      referral_code: code()
    };
    var typedRef = (form.referral_code && form.referral_code.value || "").trim().toUpperCase();
    var ins = await sb.from("teachers").insert(payload).select("id").limit(1);
    if (ins.error) { fm.className = "acc-msg bad"; fm.textContent = T("مش قادرين نحفظ: ") + ins.error.message; return; }
    if (typedRef) {
      var refId = (await sb.rpc("referrer_id", { p_code: typedRef })).data;
      if (refId && refId !== ins.data[0].id) {
        await sb.from("referrals").insert({
          referrer_teacher_id: refId,
          referred_teacher_id: ins.data[0].id,
          referral_code: typedRef,
          status: "pending",
          source: "code_activation"
        });
      }
    }
    try { localStorage.removeItem("kiro_ref"); } catch (e) {}
    fm.textContent = T("اتحفظ. بنجهّز لوحتك…");
    await refresh();
  });

  var out = $("accOut");
  if (out) out.addEventListener("click", async function () { await sb.auth.signOut(); clearRemember(); location.reload(); });

  refresh();
});
