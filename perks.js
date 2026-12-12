/* KIRO — perks popup: an offer or a gift waiting for a signed-in teacher */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var sb = createClient("https://slxcpdfglnfehivzjfex.supabase.co", "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ",
  { auth: { flowType: "pkce", detectSessionInUrl: true } });

function en() { return document.documentElement.getAttribute("lang") === "en"; }
function T(s) { return en() && window.kiroT ? window.kiroT(s) : s; }

function savings(p) {
  if (p.percent) return T("خصم ") + p.percent + T("٪");
  if (p.amount) return T("خصم ") + p.amount + T(" جنيه");
  return T("هدية");
}
function cleanTitle(p) {
  return (p.title || "").replace(/^هدية\s*[:：]\s*/, "").replace(/^Gift\s*[:：]\s*/i, "").trim();
}
function subline(list) {
  var first = list[0];
  if (list.length > 1) {
    return T("عندك ") + list.length + T(" حاجات مستنياك، أولها ") + (cleanTitle(first) || T("هدية من كيرو")) + ".";
  }
  if (first.kind === "gift") return (first.note || "").trim() || T("على حساب كيرو، مفيش فلوس تدفعها.");
  return savings(first) + (first.note ? " — " + first.note : "");
}
function build(list) {
  var wrap = document.createElement("div");
  wrap.className = "perk-pop";
  wrap.setAttribute("role", "dialog");
  wrap.setAttribute("aria-modal", "true");
  var first = list[0];
  wrap.innerHTML =
    '<div class="perk-pop-card">' +
      '<button class="perk-pop-x" type="button" aria-label="' + T("إغلاق") + '">×</button>' +
      '<span class="perk-pop-kicker">' + (first.kind === "gift" ? T("هدية من كيرو") : T("عرض ليك")) + "</span>" +
      '<h3 class="perk-pop-title"></h3>' +
      '<p class="perk-pop-sub"></p>' +
      '<div class="perk-pop-actions">' +
        '<a class="btn btn-gold" href="account.html#perks">' + T("استخدمه دلوقتي") + "</a>" +
        '<button class="btn btn-ghost perk-pop-later" type="button">' + T("في وقت لاحق") + "</button>" +
      "</div>" +
      '<p class="perk-pop-fine">' + T("العرض محفوظ في حسابك، هتلاقيه في أي وقت تحت «عروضك».") + "</p>" +
    "</div>";
  wrap.querySelector(".perk-pop-title").textContent = (first.kind === "gift" ? cleanTitle(first) : first.title) || T("عرض من كيرو");
  wrap.querySelector(".perk-pop-sub").textContent = subline(list);
  return wrap;
}

function dismiss(wrap, list, later) {
  wrap.classList.add("out");
  setTimeout(function () { wrap.remove(); }, 220);
  list.forEach(function (p) {
    sb.rpc("perk_mark", { p_kind: p.kind, p_ref: p.ref_id, p_action: later ? "later" : "seen" });
  });
}

(async function () {
  try {
    var sess = (await sb.auth.getSession()).data.session;
    if (!sess) return;
    var r = await sb.rpc("my_perks");
    var list = (r && r.data) || [];
    var fresh = list.filter(function (p) { return p.state === "new"; });
    if (!fresh.length) return;
    if (document.querySelector(".perk-pop")) return;
    var wrap = build(fresh);
    document.body.appendChild(wrap);
    wrap.querySelector(".perk-pop-x").addEventListener("click", function () { dismiss(wrap, fresh, false); });
    wrap.querySelector(".perk-pop-later").addEventListener("click", function () { dismiss(wrap, fresh, true); });
    wrap.querySelector(".btn-gold").addEventListener("click", function () { dismiss(wrap, fresh, false); });
    fresh.forEach(function (p) { sb.rpc("perk_mark", { p_kind: p.kind, p_ref: p.ref_id, p_action: "seen" }); });
  } catch (e) { /* the popup must never break a page */ }
})();
