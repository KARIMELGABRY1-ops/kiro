/* KIRO — create account page (sign-in lives on login.html) */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var sb = createClient("https://slxcpdfglnfehivzjfex.supabase.co", "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ",
  { auth: { flowType: "pkce", detectSessionInUrl: true } });

var $ = function (id) { return document.getElementById(id); };

/* i18n: the dictionary lives inside another script's closure, so this module needs its own */
function T(s) {
  var en = document.documentElement.getAttribute("lang") === "en";
  return en && window.kiroT ? window.kiroT(s) : s;
}

/* GoTrue errors arrive in English; say the useful ones in the site language */
function friendly(err) {
  var m = ((err && err.message) || "").toLowerCase();
  if (!m) return T("حصلت مشكلة، جرّب تاني.");
  if (m.indexOf("rate limit") > -1) return T("الإيميلات بتتبعت بعدد محدود في الساعة. استنى شوية وجرّب تاني، أو كلّمنا على واتساب وإحنا نفتحلك الحساب.");
  if (m.indexOf("already registered") > -1 || m.indexOf("already been registered") > -1) return T("الإيميل ده متسجل قبل كده. ادخل من صفحة الدخول بدل ما تعمل حساب جديد.");
  if (m.indexOf("invalid") > -1 && m.indexOf("email") > -1) return T("الإيميل ده مش مقبول. اتأكد إنه مكتوب صح وجرّب تاني.");
  if (m.indexOf("password") > -1) return T("الباسورد لازم 6 حروف أو أرقام على الأقل.");
  if (m.indexOf("signups not allowed") > -1 || m.indexOf("disabled") > -1) return T("فتح الحسابات مقفول دلوقتي. كلّمنا على واتساب وإحنا نفتحلك حساب.");
  return (err && err.message) ? err.message : T("حصلت مشكلة، جرّب تاني.");
}

var PENDING = null;

function showCodeStep(email) {
  var f = $("suForm"), c = $("suCodeForm");
  if (c) {
    c.hidden = false;
    if ($("suCodeMail")) $("suCodeMail").textContent = email;
    var inp = $("suCode"); if (inp) { inp.value = ""; setTimeout(function () { inp.focus(); }, 120); }
  }
  if (f) f.hidden = true;
  msg("");
}

function msg(text, bad) {
  var el = $("suMsg");
  if (!el) return;
  el.textContent = text || "";
  el.hidden = !text;
  el.className = "su-msg" + (bad ? " bad" : "");
}

async function ensureTeacher(user, extra) {
  var r = await sb.from("teachers").select("id, referral_code").eq("user_id", user.id).limit(1);
  if (r.error) throw r.error;
  if (r.data && r.data.length) return r.data[0];
  var code = "K-" + Math.random().toString(36).slice(2, 8).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  var payload = {
    user_id: user.id,
    full_name: (extra.full_name || (user.user_metadata && user.user_metadata.full_name) || user.email || T("مدرس")).trim(),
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
    var refId = (await sb.rpc("referrer_id", { p_code: refCode })).data;
    try { localStorage.removeItem("kiro_ref"); } catch (e) {}
    if (refId && refId !== me.id) {
      await sb.from("referrals").insert({
        referrer_teacher_id: refId,
        referred_teacher_id: me.id,
        referral_code: refCode,
        status: "pending",
        source: "signup_link"
      });
    }
  }
  return me;
}

async function applyRefFromUrl() {
  var ref = (new URLSearchParams(window.location.search).get("ref") || "").trim().toUpperCase();
  if (!ref) return;
  try { localStorage.setItem("kiro_ref", ref); } catch (e) {}
  var f = $("suForm");
  var field = f.querySelector('[name="referral_code"]');
  if (field) field.value = ref;
  var who = await sb.rpc("referrer_name", { p_code: ref });
  var name = (who && who.data) ? who.data : "";
  var banner = document.createElement("p");
  banner.className = "su-ref-banner";
  banner.textContent = name ? (T("انت جاي بترشيح من ") + name + T(" — الترشيح هيتسجل باسمه لما تعمل الحساب.")) : (T("كود الترشيح ") + ref + T(" هيتسجل مع حسابك."));
  f.insertBefore(banner, f.firstChild);
}

document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.setAttribute("data-su-ready", "1");
  try { applyRefFromUrl(); } catch (e) { console.error(e); }

  $("suGoogle").addEventListener("click", async function () {
    var back = window.location.origin + window.location.pathname.replace(/signup\.html$/, "account.html");
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } });
    if (r.error) msg(T("التسجيل بجوجل مش شغال دلوقتي: ") + r.error.message, true);
  });

  $("suForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var f = e.target;
    var btn = f.querySelector(".su-submit");
    try {
      var email = f.email.value.trim();
      var password = f.password.value;
      if (!email) throw new Error(T("اكتب الإيميل الأول."));
      if (!password || password.length < 6) throw new Error(T("الباسورد لازم 6 حروف أو أرقام على الأقل."));
      msg(T("لحظة…"));
      if (btn) btn.disabled = true;
      var extra = {
        full_name: f.full_name.value.trim(),
        phone: f.phone.value.trim(),
        subject: f.subject.value.trim(),
        page_url: f.page_url.value.trim(),
        referral_code: f.referral_code.value.trim()
      };
      var sent = await sb.auth.signInWithOtp({ email: email, options: { shouldCreateUser: true, data: extra } });
      if (sent.error) throw sent.error;
      PENDING = { email: email, password: password, extra: extra };
      showCodeStep(email);
      return;
    } catch (err) {
      if (btn) btn.disabled = false;
      msg(friendly(err), true);
    }
  });

  var cf = $("suCodeForm");
  if (cf) cf.addEventListener("submit", async function (e) {
    e.preventDefault();
    var btn = cf.querySelector(".su-submit");
    try {
      var code = ($("suCode").value || "").trim().replace(/\s+/g, "");
      if (!PENDING) throw new Error(T("الصفحة اتحدثت. ابعت الكود تاني من الأول."));
      if (code.length < 6) throw new Error(T("اكتب الكود اللي وصلك على الإيميل."));
      msg("", false);
      if (btn) btn.disabled = true;
      var v = await sb.auth.verifyOtp({ email: PENDING.email, token: code, type: "email" });
      if (v.error) throw v.error;
      if (!v.data || !v.data.user) throw new Error(T("الكود مش صح. جرّب تاني."));
      /* The account is created by the emailed code, which leaves it with no password.
         Set the one the visitor typed, so email + password works on login.html later. */
      if (PENDING.password) {
        var pw = await sb.auth.updateUser({ password: PENDING.password });
        if (pw.error) throw pw.error;
      }
      await ensureTeacher(v.data.user, PENDING.extra);
      window.location.href = "account.html";
    } catch (err) {
      if (btn) btn.disabled = false;
      var cm = $("suCodeMsg");
      if (cm) {
        var em = ((err && err.message) || "").toLowerCase();
        cm.textContent = (em.indexOf("expired") > -1 || em.indexOf("invalid") > -1)
          ? T("الكود مش صح أو انتهت مدته. ابعت كود جديد.")
          : friendly(err);
        cm.hidden = false; cm.className = "su-msg bad";
      }
    }
  });

  var rs = $("suResend");
  if (rs) rs.addEventListener("click", async function () {
    if (!PENDING) return;
    rs.disabled = true; rs.textContent = T("بنبعت…");
    var r = await sb.auth.signInWithOtp({ email: PENDING.email, options: { shouldCreateUser: true, data: PENDING.extra } });
    rs.disabled = false; rs.textContent = T("ابعت الكود تاني");
    var cm = $("suCodeMsg");
    if (cm) {
      cm.hidden = false;
      cm.className = "su-msg" + (r.error ? " bad" : "");
      cm.textContent = r.error ? friendly(r.error) : T("بعتنا كود جديد على نفس الإيميل.");
    }
  });

  window.addEventListener("error", function (ev) {
    if (ev && ev.message) msg(T("حصلت مشكلة في الصفحة: ") + ev.message, true);
  });

  sb.auth.getSession().then(function (r) {
    if (r.data && r.data.session) msg(T("انت داخل بالفعل. تقدر تروح لحسابك على طول."));
  });
});
