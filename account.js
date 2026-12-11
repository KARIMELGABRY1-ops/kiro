/* KIRO — teacher account area (Supabase auth + teacher dashboard) */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var SUPABASE_URL = "https://slxcpdfglnfehivzjfex.supabase.co";
var SUPABASE_KEY = "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ";
var sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true } });

function $(id) { return document.getElementById(id); }
function show(el, on) { if (el) el.hidden = !on; }
function msg(text, bad) {
  var el = $("accMsg");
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
var STATUS = { pending: "قيد المراجعة", approved: "معتمد", blocked: "موقوف" };

async function loadDashboard(row, user, subs, rws, refs) {
  show($("accSignin"), false); show($("accForm"), false); show($("accDash"), true); show($("accLoading"), false);
  $("accName").textContent = row.full_name || "—";
  $("accMail").textContent = row.email || user.email || "—";
  $("accAva").textContent = (row.full_name || "K").trim().charAt(0);
  $("accStatus").textContent = STATUS[row.status] || row.status || "—";
  $("accStatus").className = "acc-badge st-" + (row.status || "pending");
  $("accPoints").textContent = row.points_total || 0;
  $("accRefs").textContent = (refs || []).filter(function (r) { return !!r.converted_at; }).length;
  $("accRewards").textContent = (rws || []).filter(function (w) { return w.status !== "cancelled"; }).length;
  $("accSubs").textContent = (subs || []).filter(function (x) { return x.status === "reserved" || x.status === "active"; }).length;
  $("accCode").textContent = row.referral_code || "—";
  $("accCopy").onclick = function () {
    var t = row.referral_code || "";
    if (navigator.clipboard) navigator.clipboard.writeText(t);
    $("accCopy").textContent = "اتنسخ";
    setTimeout(function () { $("accCopy").textContent = "انسخ"; }, 1600);
  };
  subs = subs || [];
  var sl = $("accSubList");
  sl.innerHTML = "";
  if (!subs.length) { sl.innerHTML = '<li class="acc-empty">مفيش باقات لسه.</li>'; }
  else subs.forEach(function (s) {
    var li = document.createElement("li");
    li.innerHTML = "<b></b><span></span>";
    li.querySelector("b").textContent = (s.packages && s.packages.name_ar) || "باقة";
    li.querySelector("span").textContent = (s.price_paid_egp || 0).toLocaleString("en-US") + " جنيه — " + (s.status === "active" ? "شغالة" : s.status === "reserved" ? "محجوزة" : s.status === "completed" ? "خلصت" : "ملغية");
    sl.appendChild(li);
  });
  var rw = rws || [];
  var rl = $("accRewardList");
  rl.innerHTML = "";
  if (!rw.length) { rl.innerHTML = '<li class="acc-empty">مفيش مكافآت لسه.</li>'; }
  else rw.forEach(function (w) {
    var li = document.createElement("li");
    li.innerHTML = "<b></b><span></span>";
    li.querySelector("b").textContent = w.reward_type === "free_poster" ? "بوستر مجاني" : (w.reward_type || "مكافأة");
    li.querySelector("span").textContent = (w.status === "delivered" ? "اتسلّمت" : w.status === "cancelled" ? "ملغية" : "قيد التنفيذ") + " — " + (w.points_spent || 0) + " نقطة";
    rl.appendChild(li);
  });
}

async function refresh() {
  var sess = (await sb.auth.getSession()).data.session;
  show($("accLoading"), false);
  if (!sess) {
    show($("accSignin"), true); show($("accForm"), false); show($("accDash"), false);
    return;
  }
  var user = sess.user;
  var res = await sb.from("teacher_dashboard").select("*").limit(1);
  if (res.error) { msg("مش قادرين نقرا حسابك دلوقتي: " + res.error.message, true); show($("accSignin"), true); return; }
  if (res.data && res.data.length) {
    var bundle = await Promise.all([
      sb.from("subscriptions").select("price_paid_egp,status,created_at,packages(name_ar)").order("created_at", { ascending: false }),
      sb.from("rewards").select("reward_type,status,points_spent,created_at").order("created_at", { ascending: false }),
      sb.from("referrals").select("converted_at")
    ]);
    await loadDashboard(res.data[0], user,
      (bundle[0] && bundle[0].data) || [], (bundle[1] && bundle[1].data) || [], (bundle[2] && bundle[2].data) || []);
    return;
  }
  show($("accForm"), true); show($("accSignin"), false); show($("accDash"), false);
  var f = $("accForm");
  f.full_name.value = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || "";
  f.email = user.email;
}

document.addEventListener("DOMContentLoaded", function () {
  var btn = $("accGoogle");
  if (btn) btn.addEventListener("click", async function () {
    msg("");
    btn.disabled = true; btn.textContent = "بنجهّز الدخول…";
    var back = window.location.origin + window.location.pathname;
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } });
    if (r.error) { msg("الدخول مش شغال دلوقتي: " + r.error.message, true); btn.disabled = false; btn.textContent = "الدخول بحساب جوجل"; }
  });

  var form = $("accForm");
  if (form) form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var fm = $("accFormMsg");
    fm.hidden = false; fm.className = "acc-msg"; fm.textContent = "بنحفظ…";
    var sess = (await sb.auth.getSession()).data.session;
    if (!sess) { fm.className = "acc-msg bad"; fm.textContent = "لازم تدخل تاني."; return; }
    var payload = {
      user_id: sess.user.id,
      full_name: form.full_name.value.trim(),
      email: sess.user.email,
      phone: form.phone.value.trim() || null,
      subject: form.subject.value.trim() || null,
      page_url: form.page_url.value.trim() || null,
      referral_code: code()
    };
    var ins = await sb.from("teachers").insert(payload).select("id").limit(1);
    if (ins.error) { fm.className = "acc-msg bad"; fm.textContent = "مش قادرين نحفظ: " + ins.error.message; return; }
    fm.textContent = "اتحفظ. بنجهّز لوحتك…";
    await refresh();
  });

  var out = $("accOut");
  if (out) out.addEventListener("click", async function () { await sb.auth.signOut(); location.reload(); });

  refresh();
});
