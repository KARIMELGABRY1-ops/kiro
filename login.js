/* KIRO — login page (email or phone + Google) */
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

var SUPABASE_URL = "https://slxcpdfglnfehivzjfex.supabase.co";
var SUPABASE_KEY = "sb_publishable_AedAmgyK6CtcrXn-STPVew_oBGLf_cQ";
var sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true } });

/* "remember me": a session cookie marks a login that should end with the browser */
function hasSessionCookie() {
  try {
    return document.cookie.split("; ").some(function (c) { return c.indexOf("kiro_s=") === 0; });
  } catch (e) { return false; }
}
function setSessionCookie(on) {
  try {
    document.cookie = on ? "kiro_s=1;path=/;SameSite=Lax" : "kiro_s=;path=/;SameSite=Lax;Max-Age=0";
  } catch (e) {}
}
function applyRemember(remember) {
  try {
    if (remember) {
      localStorage.removeItem("kiro_ephemeral");
      setSessionCookie(false);
    } else {
      setSessionCookie(true);
      if (hasSessionCookie()) localStorage.setItem("kiro_ephemeral", "1");
      else localStorage.removeItem("kiro_ephemeral");
    }
  } catch (e) {}
}

function $(id) { return document.getElementById(id); }
var LANG = "ar";
var MSG = {
  ar: {
    need: "اكتب الإيميل أو رقم الموبايل والباسورد.",
    nophone: "مفيش حساب بالرقم ده. جرّب الإيميل أو اعمل حساب جديد.",
    bad: "الإيميل أو الباسورد مش صح. جرّب تاني.",
    wrongpass: "الباسورد مش صح. جرّب تاني.",
    ok: "تمام، بننقلك لحسابك…",
    forgotneed: "اكتب إيميلك في الخانة الأولانية الأول، وبعدها اضغط نسيت الباسورد.",
    forgotok: "بعتنا رسالة فيها لينك تغيير الباسورد على إيميلك.",
    forgotbad: "مش قادرين نبعت الرسالة دلوقتي.",
    googlebad: "الدخول بجوجل مش شغال دلوقتي.",
    busy: "بنجهّز…"
  },
  en: {
    need: "Enter your email or phone number and your password.",
    nophone: "No account with that number. Try your email or create an account.",
    bad: "Email or password is not right. Try again.",
    wrongpass: "That password is not right. Try again.",
    ok: "All good, taking you to your account…",
    forgotneed: "Type your email in the first field, then press forgot password.",
    forgotok: "We sent a password reset link to your email.",
    forgotbad: "We could not send that email right now.",
    googlebad: "Google sign-in is not working right now.",
    busy: "Working…"
  }
};
function t(k) { return (MSG[LANG] || MSG.ar)[k]; }
function say(text, bad) {
  var el = $("loginMsg");
  if (!el) return;
  el.textContent = text || "";
  el.hidden = !text;
  el.className = "login-msg" + (bad ? " bad" : "");
}
function isEmail(v) { return v.indexOf("@") > -1; }
function digits(v) { return (v || "").replace(/[^0-9]/g, ""); }

function setLang(lang) {
  LANG = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar]").forEach(function (el) {
    el.textContent = el.getAttribute("data-" + lang) || el.textContent;
  });
  document.querySelectorAll("[data-ar-ph]").forEach(function (el) {
    el.placeholder = el.getAttribute("data-" + lang + "-ph") || el.placeholder;
  });
  document.querySelectorAll(".login-lang-btn").forEach(function (b) {
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
  try { localStorage.setItem("kiro_lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", async function () {
  try {
    var s0 = await sb.auth.getSession();
    if (s0 && s0.data && s0.data.session) { window.location.replace("account.html"); return; }
  } catch (e) {}
  try {
    var saved = localStorage.getItem("kiro_lang");
    if (saved === "en") setLang("en");
  } catch (e) {}
  document.querySelectorAll(".login-lang-btn").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  var eye = $("loginEye"), pass = $("loginPass");
  if (eye) eye.addEventListener("click", function () {
    pass.type = pass.type === "password" ? "text" : "password";
  });

  var form = $("loginForm");
  if (form) form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var id = ($("loginId").value || "").trim();
    var pw = $("loginPass").value || "";
    var btn = $("loginBtn");
    if (!id || !pw) { say(t("need"), true); return; }
    btn.disabled = true;
    var label = btn.querySelector("span");
    var old = label.textContent;
    label.textContent = t("busy");
    say("");

    var email = id;
    if (!isEmail(id)) {
      var d = digits(id);
      var r = await sb.rpc("email_for_phone", { p_phone: d });
      if (r.error || !r.data) {
        btn.disabled = false; label.textContent = old;
        say(t("nophone"), true);
        return;
      }
      email = r.data;
    }

    var res = await sb.auth.signInWithPassword({ email: email, password: pw });
    btn.disabled = false; label.textContent = old;
    if (res.error) {
      var m = (res.error.message || "").toLowerCase();
      say(m.indexOf("invalid") > -1 ? t("bad") : res.error.message, true);
      return;
    }
    try { sessionStorage.setItem("kiro_login_at", String(Date.now())); } catch (e) {}
    applyRemember(!$("loginRemember") || $("loginRemember").checked);
    say(t("ok"));
    setTimeout(function () { window.location.href = "account.html"; }, 700);
  });

  var g = $("loginGoogle");
  if (g) g.addEventListener("click", async function () {
    g.disabled = true;
    applyRemember(!$("loginRemember") || $("loginRemember").checked);
    var back = window.location.origin + window.location.pathname.replace(/login\.html$/, "account.html");
    var r = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: back, queryParams: { prompt: "select_account" } } });
    if (r.error) { g.disabled = false; say(t("googlebad"), true); }
  });

  var f = $("loginForgot");
  if (f) f.addEventListener("click", async function () {
    var id = ($("loginId").value || "").trim();
    if (!isEmail(id)) { say(t("forgotneed"), true); return; }
    var r = await sb.auth.resetPasswordForEmail(id, { redirectTo: window.location.origin + window.location.pathname });
    say(r.error ? t("forgotbad") : t("forgotok"), !!r.error);
  });
});
