/* KIRO — sign up / sign in page */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var sb = createClient("https://slxcpdfglnfehivzjfex.supabase.co", "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ",
  { auth: { flowType: "pkce", detectSessionInUrl: true } });

var $ = function (id) { return document.getElementById(id); };
var mode = "signup";

function msg(text, bad) {
  var el = $("suMsg");
  el.textContent = text || "";
  el.hidden = !text;
  el.className = "su-msg" + (bad ? " bad" : "");
}

function setMode(next) {
  mode = next;
  var isSignup = next === "signup";
  $("tabSignup").classList.toggle("on", isSignup);
  $("tabSignin").classList.toggle("on", !isSignup);
  var f = $("suForm");
  ["full_name", "phone", "subject", "page_url", "referral_code"].forEach(function (n) {
    var row = f.querySelector('[name="' + n + '"]');
    var label = row.closest("label");
    if (label) label.hidden = !isSignup;
  });
  f.querySelector('[name="password"]').setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
  f.querySelector(".su-submit").textContent = isSignup ? "اعمل حسابي" : "ادخل على حسابي";
  msg("");
}

async function ensureTeacher(user, extra) {
  var r = await sb.from("teachers").select("id, referral_code").limit(1);
  if (r.error) throw r.error;
  if (r.data && r.data.length) return r.data[0];
  var code = "K-" + Math.random().toString(36).slice(2, 8).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  var payload = {
    user_id: user.id,
    full_name: (extra.full_name || (user.user_metadata && user.user_metadata.full_name) || user.email || "مدرس").trim(),
    email: user.email,
    phone: extra.phone || null,
    subject: extra.subject || null,
    page_url: extra.page_url || null,
    referral_code: code
  };
  var ins = await sb.from("teachers").insert(payload).select("id, referral_code").limit(1);
  if (ins.error) throw ins.error;
  var me = ins.data[0];
  var refCode = (extra.referral_code || "").trim().toUpperCase();
  if (refCode) {
    var ref = await sb.from("teachers").select("id").eq("referral_code", refCode).limit(1);
    if (!ref.error && ref.data && ref.data.length && ref.data[0].id !== me.id) {
      await sb.from("referrals").insert({
        referrer_teacher_id: ref.data[0].id,
        referred_teacher_id: me.id,
        referral_code: refCode
      });
    }
  }
  return me;
}

async function applyRefFromUrl() {
  var ref = (new URLSearchParams(window.location.search).get("ref") || "").trim().toUpperCase();
  if (!ref) return;
  var f = $("suForm");
  var field = f.querySelector('[name="referral_code"]');
  if (field) field.value = ref;
  var who = await sb.rpc("referrer_name", { p_code: ref });
  var name = (who && who.data) ? who.data : "";
  var banner = document.createElement("p");
  banner.className = "su-ref-banner";
  banner.textContent = name ? ("انت جاي بترشيح من " + name + " — الترشيح هيتسجل باسمه لما تعمل الحساب.") : ("كود الترشيح " + ref + " هيتسجل مع حسابك.");
  f.insertBefore(banner, f.firstChild);
}

document.addEventListener("DOMContentLoaded", function () {
  setMode("signup");
  applyRefFromUrl();
  $("tabSignup").addEventListener("click", function () { setMode("signup"); });
  $("tabSignin").addEventListener("click", function () { setMode("signin"); });

  $("suGoogle").addEventListener("click", async function () {
    var back = window.location.origin + window.location.pathname.replace(/signup\.html$/, "account.html");
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } });
    if (r.error) msg("الدخول بجوجل مش شغال دلوقتي: " + r.error.message, true);
  });

  $("suForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var f = e.target;
    var email = f.email.value.trim();
    var password = f.password.value;
    msg("لحظة…");
    try {
      if (mode === "signin") {
        var si = await sb.auth.signInWithPassword({ email: email, password: password });
        if (si.error) throw si.error;
        window.location.href = "account.html";
        return;
      }
      var extra = {
        full_name: f.full_name.value.trim(),
        phone: f.phone.value.trim(),
        subject: f.subject.value.trim(),
        page_url: f.page_url.value.trim(),
        referral_code: f.referral_code.value.trim()
      };
      var su = await sb.auth.signUp({
        email: email,
        password: password,
        options: { data: extra, emailRedirectTo: window.location.origin + window.location.pathname.replace(/signup\.html$/, "account.html") }
      });
      if (su.error) throw su.error;
      if (su.data.session && su.data.user) {
        await ensureTeacher(su.data.user, extra);
        window.location.href = "account.html";
        return;
      }
      msg("بعتنا رسالة تأكيد على " + email + ". افتحها واضغط اللينك، وبعدها ادخل على حسابك.");
      f.querySelector(".su-submit").disabled = true;
    } catch (err) {
      msg((err && err.message) ? err.message : "حصلت مشكلة، جرّب تاني.", true);
    }
  });

  sb.auth.getSession().then(function (r) {
    if (r.data && r.data.session) msg("انت داخل بالفعل. تقدر تروح لحسابك من غير ما تسجل تاني.");
  });
});
