/* خطة اليوم، وتجهيز الجلسات والامتحانات والمراجعة */
"use strict";
const Review = (() => {
  const PASS = 70;
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const st = (n) => Store.s.units[n] || (Store.s.units[n] = { steps: {}, best: 0 });
  const best = (n) => (Store.s.units[n] ? Store.s.units[n].best : 0);
  const isOpen = (n) => !!Store.unit(n) && (n === 1 || Store.s.settings.unlockAll || best(n - 1) >= PASS);
  const allDone = () => MAX_UNITS.every((u) => best(u.n) >= PASS);
  function currentUnit() { const u = MAX_UNITS.find((x) => best(x.n) < PASS); return u ? u.n : MAX_UNITS[MAX_UNITS.length - 1].n; }

  /* ── توليد أسئلة من الكلمات ── */
  const related = (a, b) => [...MAX_SAME, ...MAX_NEAR].some((g) => g.includes(a.full) && g.includes(b.full));
  function meaning(w) {
    const pool = shuffle(Store.unitWords(w.u).filter((x) => x.ar !== w.ar && !related(w, x) && x.de.toLowerCase() !== w.de.toLowerCase()));
    const opts = shuffle([w.ar, ...pool.slice(0, 3).map((x) => x.ar)]);
    return { t: "mc", tag: "vocab", q: w.full, opts, a: opts.indexOf(w.ar), why: "{" + w.full + "} يعني " + w.ar + "." };
  }
  const article = (w) => ({ t: "mc", tag: "article", q: "___ " + w.de, opts: ["der", "die", "das"], a: ["der", "die", "das"].indexOf(w.art), why: "احفظها مع أداتها: {" + w.full + "}." });
  const nouns = (n) => Store.unitWords(n).filter((w) => w.art && !/جمع بس/.test(w.pl));
  const orderEx = ([de, ar, alt]) => ({ ...(alt ? { alt } : {}), t: "order", words: shuffle(de.replace(/[.?!,]/g, "").split(" ")), a: de, ar, tag: "order" });
  const ex = (e, u) => ({ k: "ex", ex: e, u });

  /* كل 5 كلمات جديدة وراهم أسئلة عليهم */
  function wordItems(list) {
    const out = [];
    for (let i = 0; i < list.length; i += 5) {
      const part = list.slice(i, i + 5);
      part.forEach((w) => out.push({ k: "word", id: w.id }));
      shuffle(part).forEach((w) => out.push(ex(meaning(w), w.u)));
      const a = part.filter((w) => w.art && !/جمع بس/.test(w.pl));
      if (a.length) out.push(ex(article(shuffle(a)[0]), a[0].u));
    }
    return out;
  }

  function reviewItems(max = 40, skip = []) {
    const w = Store.dueWords().slice(0, max).map((id) => ({ k: Store.s.srs[id].i >= 2 ? "type" : "flip", id }));
    const e = Store.dueErrors().filter((x) => !skip.includes(x)).slice(0, Math.max(5, Math.floor(max / 3))).map((x) => ({ k: "ex", ex: x.ex, u: x.u, rev: true }));
    return [...w, ...e];
  }
  const examErrors = (n) => Store.dueErrors().filter((e) => e.exam === n);

  /* ── خطوات كل يوم ── */
  function steps(n, d) {
    const u = Store.unit(n), W = Store.unitWords(n), half = Math.ceil(W.length / 2);
    const fix = n > 1 && d <= 3 && !(st(n).steps[d] || {}).fix ? examErrors(n - 1) : []; // دول ليهم خطوة لوحدهم
    const S = [{ id: "review", ar: "مراجعة", sub: "الكلمات والأخطاء اللي ميعادها جه", min: 15, build: () => reviewItems(40, fix) }];
    if (n > 1 && d <= 3 && (fix.length || (st(n).steps[d] || {}).fix)) {
      S.push({ id: "fix", ar: "أخطاء الامتحان اللي فات", sub: "نقفلها قبل ما تكبر", min: 10, build: () => fix.map((x) => ({ k: "ex", ex: x.ex, u: x.u, rev: true })) });
    }
    if (d === 1) {
      if (u.pron) S.push({ id: "pron", ar: "أصوات الألماني", sub: "الحروف اللي بتتنطق غير الإنجليزي", min: 10, build: () => [{ k: "pron", u: n }] });
      S.push({ id: "words", ar: "كلمات جديدة (1 من 2)", sub: half + " كلمة", min: 30, build: () => wordItems(W.slice(0, half)) });
      S.push({ id: "rule", ar: "القاعدة الأولى", sub: u.rules[0].t, min: 25, build: () => [{ k: "rule", u: n, n: 0 }, ...u.ex.filter((e) => e.r === 0).map((e) => ex(e, n))] });
    } else if (d === 2) {
      S.push({ id: "words", ar: "كلمات جديدة (2 من 2)", sub: W.length - half + " كلمة", min: 30, build: () => wordItems(W.slice(half)) });
      S.push({ id: "rule", ar: "القاعدة التانية", sub: u.rules[1].t, min: 25, build: () => [{ k: "rule", u: n, n: 1 }, ...u.ex.filter((e) => e.r === 1).map((e) => ex(e, n))] });
    } else if (d === 3) {
      S.push({ id: "dialog", ar: "سماع: الحوار", sub: u.dialog.ar, min: 25, build: () => [{ k: "dialog", u: n }, ...u.dialog.q.map((e) => ex(e, n))] });
      S.push({ id: "dict", ar: "إملاء", sub: "اسمع واكتب", min: 25, build: () => u.sents.slice(0, 6).map(([de, ar]) => ex({ t: "dict", de, ar }, n)) });
      S.push({ id: "ex", ar: "تمارين", sub: "ترجمة وسماع ونطق", min: 15, build: () => u.ex.filter((e) => e.r === undefined).map((e) => ex(e, n)) });
    } else if (d === 4) {
      S.push({ id: "build", ar: "ابني الجملة", sub: "10 جمل", min: 25, build: () => u.sents.map((s) => ex(orderEx(s), n)) });
      S.push({ id: "write", ar: "كتابة", sub: "نص قصير وماكس يصححه", min: 40, build: () => [{ k: "write", u: n }] });
    } else if (d === 5) {
      S.push({ id: "say", ar: "نطق", sub: "اسمع وقول وسجّل", min: 30, build: () => u.sents.slice(4).map(([de, ar]) => ex({ t: "speak", de, ar }, n)) });
      S.push({ id: "talk", ar: "موقف مع ماكس", sub: u.speak.ar, min: 35, build: () => [{ k: "speakstep", u: n }] });
    } else {
      S.push({ id: "exam", ar: "امتحان الوحدة", sub: "النجاح من 70%", min: 40, exam: true, build: () => examItems(n) });
    }
    const done = (Store.s.units[n] && Store.s.units[n].steps[d]) || {};
    S.forEach((x) => {
      x.done = !!done[x.id] || (x.id === "exam" && best(n) >= PASS);
      if (x.id === "review" && !x.done && !Store.dueWords().length && !Store.dueErrors().some((e) => !fix.includes(e))) { x.empty = true; x.done = true; x.sub = "مفيش حاجة ميعادها النهارده"; }
    });
    return S;
  }
  // اليوم لما يخلص بيتقفل، عشان مراجعة بكرة ماترجعوش مفتوح
  function dayDone(n, d) {
    const r = (Store.s.units[n] && Store.s.units[n].steps[d]) || {};
    if (r.closed) return true;
    if (!steps(n, d).every((s) => s.done) || !(Object.keys(r).length || best(n) >= PASS)) return false;
    if (Object.keys(r).length) { r.closed = true; Store.save(); }
    return true;
  }
  function currentDay(n) { for (let d = 1; d <= 6; d++) if (!dayDone(n, d)) return d; return 6; }

  function examItems(n) {
    const u = Store.unit(n), W = shuffle(Store.unitWords(n)), N = shuffle(nouns(n));
    const gen = [
      ...W.slice(0, 5).map(meaning),
      ...N.slice(0, 3).map(article),
      ...shuffle(u.sents).slice(0, 2).map(([de, ar]) => ({ t: "dict", de, ar }))
    ];
    return shuffle([...u.exam, ...gen]).map((e) => ex(e, n));
  }

  /* جلسة 10 دقايق: مراجعة، وكام سؤال، وحوار لو مفيش غيره */
  function quick() {
    const n = currentUnit(), u = Store.unit(n), items = reviewItems(12);
    const known = Store.learned();
    if (items.length < 8 && known.length) shuffle(known).slice(0, 8 - items.length).forEach((id) => items.push(ex(meaning(Store.words.get(id)), Store.words.get(id).u)));
    if (!known.length) items.push(...wordItems(Store.unitWords(n).slice(0, 5)));
    shuffle(u.sents).slice(0, 3).forEach((s) => items.push(ex(orderEx(s), n)));
    return items;
  }

  function complete(done, log) {
    if (done.kind === "step") {
      const u = st(done.u), r = u.steps[done.d] || (u.steps[done.d] = {}), was = r.closed;
      r[done.id] = true;
      if (!was && dayDone(done.u, done.d)) Store.s.lastClosed = Store.day();
    }
    if (done.kind === "exam") {
      const c = log.filter((x) => typeof x.ok === "boolean");
      const score = c.length ? Math.round((c.filter((x) => x.ok).length / c.length) * 100) : 0;
      const weak = {};
      c.forEach((x) => { if (!x.ok) weak[x.tag] = (weak[x.tag] || 0) + 1; });
      const u = st(done.u);
      if (u.best < PASS && score >= PASS) Store.s.lastClosed = Store.day();
      u.best = Math.max(u.best, score);
      Store.s.exams.push({ date: Store.day(), u: done.u, score, weak });
      Store.save();
      return { score, weak, right: c.filter((x) => x.ok).length, total: c.length };
    }
    Store.save();
    return null;
  }

  function weakness() {
    const t = {};
    Store.openErrors().forEach((e) => { const k = Exercises.tagOf(e.ex); t[k] = (t[k] || 0) + 1; });
    return Object.entries(t).sort((a, b) => b[1] - a[1]);
  }

  return { PASS, best, isOpen, allDone, currentUnit, currentDay, dayDone, steps, reviewItems, quick, complete, weakness, shuffle, examItems };
})();
