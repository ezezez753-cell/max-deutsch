/* الحفظ على التليفون، والتواريخ، والتكرار، والنسخة الاحتياطية */
"use strict";
const Store = (() => {
  const KEY = "max_state_v1";
  const API = "max_gemini_key"; // منفصل عن باقي البيانات عشان مايدخلش النسخة الاحتياطية
  const OLD = "max_state_before_import";

  const blank = () => ({
    v: 1,
    profile: { name: "", job: "", goal: "", done: false },
    settings: { model: "gemini-3.8-flash", fallback: "gemini-3.5-flash-lite", unlockAll: false, theme: "auto", goalMin: 90 },
    created: day(),
    days: {},      // {"2027-01-01": ثواني}
    units: {},     // {1: {steps: {"1": {review: true}}, best: 85}}
    srs: {},       // {"1:der Name": {i, due, ok, bad}}
    errors: [],
    exams: [],
    drafts: {},
    chat: [],
    scene: "",
    talk: null,       // موقف محادثة مستني أول رسالة عشان خطوته تتقفل
    lastClosed: "",   // آخر تاريخ خلص فيه يوم من الخطة
    early: "",
    session: null,
    lastBackup: ""
  });

  function day(offset = 0) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  const diff = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);

  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  const isDay = (x) => typeof x === "string" && /^\d{4}-\d\d-\d\d$/.test(x);
  const str = (x, max = 4000) => (typeof x === "string" ? x.slice(0, max) : "");
  const num = (x, d = 0) => (Number.isFinite(x) ? x : d);

  /* بياخد أي بيانات محفوظة أو مستوردة ويرجع نسخة سليمة منها */
  function clean(raw) {
    const s = blank();
    if (!isObj(raw)) return s;
    if (isObj(raw.profile)) {
      for (const k of ["name", "job", "goal"]) s.profile[k] = str(raw.profile[k], 200);
      s.profile.done = raw.profile.done === true;
    }
    if (isObj(raw.settings)) {
      const r = raw.settings;
      for (const k of ["model", "fallback"]) if (/^[\w.-]{3,80}$/.test(r[k] || "")) s.settings[k] = r[k];
      s.settings.unlockAll = r.unlockAll === true;
      if (["auto", "light", "dark"].includes(r.theme)) s.settings.theme = r.theme;
    }
    if (isDay(raw.created)) s.created = raw.created;
    if (isDay(raw.lastBackup)) s.lastBackup = raw.lastBackup;
    if (isObj(raw.days)) for (const [k, v] of Object.entries(raw.days)) if (isDay(k)) s.days[k] = Math.max(0, num(v));
    if (isObj(raw.units)) for (const [k, u] of Object.entries(raw.units)) {
      if (!/^\d{1,2}$/.test(k) || !isObj(u)) continue;
      const steps = {};
      if (isObj(u.steps)) for (const [d, st] of Object.entries(u.steps)) {
        if (!/^[1-6]$/.test(d) || !isObj(st)) continue;
        steps[d] = {};
        for (const [n, v] of Object.entries(st)) if (/^\w{1,20}$/.test(n) && v) steps[d][n] = true;
      }
      s.units[k] = { steps, best: num(u.best) };
    }
    if (isObj(raw.srs)) for (const [k, c] of Object.entries(raw.srs)) {
      if (!/^\d{1,2}:/.test(k) || !isObj(c) || !isDay(c.due)) continue;
      s.srs[k] = { i: Math.min(5, Math.max(0, Math.floor(num(c.i)))), due: c.due, ok: num(c.ok), bad: num(c.bad) };
    }
    if (Array.isArray(raw.errors)) for (const e of raw.errors) {
      if (!isObj(e) || !isDay(e.due) || !validEx(e.ex)) continue;
      s.errors.push({ id: str(e.id, 300), ex: e.ex, u: num(e.u, 1), given: str(e.given, 500), streak: num(e.streak), times: num(e.times, 1), due: e.due, fixed: e.fixed === true, exam: num(e.exam) });
    }
    if (Array.isArray(raw.exams)) for (const x of raw.exams) {
      if (!isObj(x) || !isDay(x.date) || !isObj(x.weak)) continue;
      const weak = {};
      for (const [k, v] of Object.entries(x.weak)) if (/^\w{1,20}$/.test(k)) weak[k] = num(v);
      s.exams.push({ date: x.date, u: num(x.u, 1), score: num(x.score), weak });
    }
    if (isObj(raw.drafts)) for (const [k, v] of Object.entries(raw.drafts)) if (/^\d{1,2}$/.test(k)) s.drafts[k] = str(v);
    if (Array.isArray(raw.chat)) s.chat = raw.chat.filter(isObj).slice(-40).map((m) => ({
      me: m.me === true, de: str(m.de), ar: str(m.ar), note: str(m.note, 500), voice: m.voice === true,
      cor: isObj(m.cor) ? { original: str(m.cor.original), fixed: str(m.cor.fixed), why_ar: str(m.cor.why_ar) } : null
    }));
    s.scene = str(raw.scene, 20);
    for (const k of ["lastClosed", "early"]) if (isDay(raw[k])) s[k] = raw[k];
    if (isObj(raw.talk) && Number.isInteger(raw.talk.u) && raw.talk.d >= 1 && raw.talk.d <= 6) s.talk = { u: raw.talk.u, d: Math.floor(raw.talk.d) };
    if (isObj(raw.session) && Array.isArray(raw.session.items) && isObj(raw.session.done) && Array.isArray(raw.session.log)
        && raw.session.log.every((x) => isObj(x) && ["q", "given", "right", "why"].every((k) => typeof x[k] === "string"))
        && raw.session.items.every(validItem)) {
      const t = raw.session;
      s.session = { title: str(t.title, 200), items: t.items, i: Math.max(0, Math.floor(num(t.i))), done: t.done, log: t.log, exam: t.exam === true };
      if (s.session.i > s.session.items.length) s.session = null;
    }
    return s;
  }

  const strs = (a) => Array.isArray(a) && a.length > 0 && a.every((x) => typeof x === "string");
  function validEx(ex) {
    if (!isObj(ex)) return false;
    for (const k of ["q", "ar", "why", "hint", "tag", "audio", "de", "src"]) if (ex[k] !== undefined && typeof ex[k] !== "string") return false;
    if (ex.t === "mc") return strs(ex.opts) && Number.isInteger(ex.a) && ex.a >= 0 && ex.a < ex.opts.length && typeof ex.q === "string";
    if (ex.t === "gap") return strs(ex.a) && typeof ex.q === "string";
    if (ex.t === "tr") return strs(ex.a) && typeof ex.ar === "string";
    if (ex.t === "order") return strs(ex.words) && typeof ex.a === "string" && (ex.alt === undefined || strs(ex.alt));
    if (ex.t === "dict" || ex.t === "speak") return typeof ex.de === "string";
    return false;
  }
  function validItem(it) {
    if (!isObj(it)) return false;
    if (it.k === "ex") return validEx(it.ex);
    if (["word", "flip", "type"].includes(it.k)) return typeof it.id === "string";
    if (it.k === "rule" && ![0, 1].includes(it.n)) return false;
    return ["rule", "pron", "dialog", "sent", "write", "speakstep"].includes(it.k) && Number.isInteger(it.u);
  }

  let s;
  let saveFailed = false;
  try { s = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { s = blank(); }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(s)); saveFailed = false; return true; }
    catch (e) {
      if (!saveFailed) { saveFailed = true; document.dispatchEvent(new CustomEvent("max-save-failed")); }
      return false;
    }
  }

  /* ── المفتاح ── */
  const key = {
    get: () => { try { return localStorage.getItem(API) || ""; } catch (e) { return ""; } },
    set: (v) => { try { v ? localStorage.setItem(API, v) : localStorage.removeItem(API); return true; } catch (e) { return false; } }
  };

  /* ── الكلمات ── */
  const words = new Map();
  for (const u of MAX_UNITS) for (const w of u.words) {
    const id = u.n + ":" + (w[0] ? w[0] + " " : "") + w[1];
    words.set(id, { id, u: u.n, art: w[0], de: w[1], pl: w[2], ar: w[3], ex: w[4], exAr: w[5], full: (w[0] ? w[0] + " " : "") + w[1] });
  }
  const unit = (n) => MAX_UNITS.find((u) => u.n === n);
  const unitWords = (n) => [...words.values()].filter((w) => w.u === n);

  /* ── التكرار المتباعد ── */
  const STEPS = [1, 3, 7, 14, 30, 60];
  function learn(id) { if (!s.srs[id]) { s.srs[id] = { i: 0, due: day(STEPS[0]), ok: 0, bad: 0 }; save(); } }
  function grade(id, ok) {
    const c = s.srs[id] || (s.srs[id] = { i: 0, due: day(), ok: 0, bad: 0 });
    if (ok) { c.ok++; c.i = Math.min(STEPS.length - 1, c.i + 1); } else { c.bad++; c.i = 0; }
    c.due = day(STEPS[c.i]);
    save();
  }
  const dueWords = () => Object.keys(s.srs).filter((id) => words.has(id) && s.srs[id].due <= day()).sort((a, b) => (s.srs[a].due < s.srs[b].due ? -1 : 1));
  const learned = () => Object.keys(s.srs).filter((id) => words.has(id));

  /* ── دفتر الأخطاء: الغلطة بتتقفل بعد 3 مرات صح في أيام مختلفة ── */
  const exId = (ex) => (ex.t + "|" + (ex.audio || "") + "|" + (ex.q || ex.de || ex.ar) + "|" + (Array.isArray(ex.a) ? ex.a[0] : ex.t === "mc" ? ex.opts[ex.a] : ex.a || "")).slice(0, 300);
  function addError(ex, u, given, exam) {
    if (ex.t === "speak") return;
    if (ex.src) ex = { ...ex, audio: ex.src }; // سؤال الحوار يرجع ومعاه الجملة بتاعته
    const id = exId(ex);
    let e = s.errors.find((x) => x.id === id);
    if (!e) { e = { id, ex, u, given: "", streak: 0, times: 0, due: day(1), fixed: false, exam: 0 }; s.errors.push(e); }
    e.times++; e.streak = 0; e.fixed = false; e.due = day(1); e.given = String(given || "").slice(0, 500);
    if (exam) e.exam = exam;
    save();
  }
  function fixError(ex) {
    const e = s.errors.find((x) => x.id === exId(ex) && !x.fixed);
    if (!e || e.due > day()) return;
    e.streak++;
    if (e.streak >= 3) e.fixed = true; else e.due = day([1, 3][e.streak - 1]);
    save();
  }
  const openErrors = () => s.errors.filter((e) => !e.fixed);
  const dueErrors = () => openErrors().filter((e) => e.due <= day());

  /* ── الوقت والالتزام ── */
  function addSeconds(n) { s.days[day()] = (s.days[day()] || 0) + n; save(); }
  const seconds = (d = day()) => s.days[d] || 0;
  const DONE = 600; // 10 دقايق تحسب يوم
  function streak() {
    let n = 0, sinceRest = 7, i = seconds() >= DONE ? 0 : 1;
    for (; i < 2000; i++) {
      if (seconds(day(-i)) >= DONE) { n++; sinceRest++; }
      else if (n > 0 && sinceRest >= 6 && seconds(day(-i - 1)) >= DONE) sinceRest = 0; // يوم راحة كل أسبوع
      else if (n === 0 && i === 1 && seconds(day(-2)) >= DONE) sinceRest = 0;
      else break;
    }
    return n;
  }
  function absent() { // كام يوم من آخر مذاكرة
    const last = Object.keys(s.days).filter((d) => s.days[d] >= 60 && d < day()).sort().pop();
    return last ? diff(last, day()) : diff(s.created, day());
  }

  /* ── النسخة الاحتياطية ── */
  function exportText() {
    return JSON.stringify({ app: "max", exported: new Date().toISOString(), data: s }, null, 1);
  }
  function importText(text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { throw new Error("الملف ده مش نسخة احتياطية سليمة."); }
    if (!isObj(o) || o.app !== "max" || !isObj(o.data) || o.data.v !== 1 || !isDay(o.data.created) || !isObj(o.data.srs) || !isObj(o.data.units)) throw new Error("الملف ده مش من تطبيق ماكس.");
    const next = clean(o.data);
    try { localStorage.setItem(OLD, JSON.stringify(s)); } catch (e) { /* النسخة القديمة اختيارية */ }
    s = next;
    if (!save()) throw new Error("مساحة التخزين مش كفاية.");
  }
  const hasPrev = () => { try { return !!localStorage.getItem(OLD); } catch (e) { return false; } };
  function undoImport() { s = clean(JSON.parse(localStorage.getItem(OLD))); localStorage.removeItem(OLD); return save(); }
  function reset() { s = blank(); key.set(""); try { localStorage.removeItem(OLD); } catch (e) { /* مش موجودة */ } save(); }

  return {
    get s() { return s; }, save, key, day, diff, words, unit, unitWords, learn, grade, dueWords, learned,
    addError, fixError, openErrors, dueErrors, addSeconds, seconds, streak, absent, exportText, importText, hasPrev, undoImport, reset, STEPS, validEx
  };
})();
