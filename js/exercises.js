/* أدوات العرض، والتصحيح، وكروت الجلسة */
"use strict";

/* ── أدوات عرض: كل النصوص بتتحط كنص عادي، مفيش HTML ── */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== "list" && typeof v !== "string") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  return add(el, ...kids);
}
function add(el, ...kids) {
  el.append(...kids.flat(9).filter((x) => x != null && x !== false));
  return el;
}
const de = (t, cls = "") => h("span", { lang: "de", dir: "ltr", class: "de " + cls }, t);
// أي كلمة لاتيني جوه العربي بتتعزل عشان الترتيب مايتلخبطش
const rich = (t) => String(t).split(/\{([^}]*)\}/).map((p, i) => (i % 2 ? de(p)
  : /[\u0600-\u06FF]/.test(p) ? p.split(/([A-Za-zÄÖÜäöüß]+(?:[ \/'-]+[A-Za-zÄÖÜäöüß]+)*)/).map((x, j) => (j % 2 ? h("bdi", {}, x) : x)) : p));
const btn = (label, on, cls = "") => h("button", { type: "button", class: "btn " + cls, onclick: on }, label);
const ART = { der: "m", die: "f", das: "n" };
const wordEl = (w, cls = "") => h("span", { lang: "de", dir: "ltr", class: "de " + cls }, w.art ? h("b", { class: "art-" + ART[w.art] }, w.art + " ") : null, w.de);

function icon(name) {
  const P = {
    today: "M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z", path: "M6 4v16M6 6h9a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h9",
    chat: "M4 5h16v11H10l-5 4v-4H4z", review: "M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5", me: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4-6 8-6s7 2 8 6",
    play: "M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12", mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v4",
    stop: "M7 7h10v10H7z", check: "M5 12.5 10 17 19 7", close: "M6 6l12 12M18 6 6 18", lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3", send: "M20 12H5M11 5l-7 7 7 7", next: "M14 6l-6 6 6 6"
  };
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "ic"); s.setAttribute("aria-hidden", "true");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", P[name]); s.append(p);
  return s;
}
/* زراير الصوت: اسمع، وأبطأ */
const listenBtns = (text, cls = "") => h("span", { class: "listen " + cls },
  h("button", { type: "button", class: "round", "aria-label": "اسمع", onclick: () => Sound.speak(text) }, icon("play")),
  h("button", { type: "button", class: "slow", onclick: () => Sound.speak(text, { rate: 0.6 }) }, "أبطأ"));

/* زراير ä ö ü ß، من غير ما الكيبورد يقفل */
function umlauts(input) {
  const put = (c) => {
    const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a;
    input.value = input.value.slice(0, a) + c + input.value.slice(b);
    input.focus(); input.setSelectionRange(a + c.length, a + c.length);
    input.dispatchEvent(new Event("input"));
  };
  return h("div", { class: "keys", dir: "ltr" }, ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) =>
    h("button", { type: "button", lang: "de", onpointerdown: (e) => e.preventDefault(), onclick: () => put(c) }, c)));
}
const deInput = (attrs = {}, tag = "input") => h(tag, { class: "field de", lang: "de", dir: "ltr", autocomplete: "off", autocorrect: "off", autocapitalize: "none", spellcheck: "false", ...attrs });

const Exercises = (() => {
  const TAG = { mc: "grammar", gap: "grammar", order: "order", tr: "translate", dict: "listen", speak: "speak" };
  const tagOf = (ex) => ex.tag || TAG[ex.t];

  /* ── التصحيح ── */
  const norm = (s) => String(s).normalize("NFC").replace(/[.,!?;:…"„“”«»'’‘`()\-–]/g, " ").replace(/\s+/g, " ").trim();
  const flat = (s) => s.replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss");
  const plain = (s) => s.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "s");
  function dist(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  function check(given, answers) {
    const g = norm(given);
    if (!g) return { ok: false, notes: [], best: answers[0] };
    const SIE = "{Sie} بحرف كبير يعني حضرتك، و{sie} بحرف صغير يعني هي أو هم.";
    if (/^sie$/i.test(g) && answers.some((a) => /^sie$/i.test(norm(a))) && !answers.some((a) => norm(a) === g)) return { ok: false, notes: [SIE], best: answers[0] };
    for (const a of answers) if (norm(a) === g) return { ok: true, notes: [], best: a };
    for (const a of answers) {
      const n = norm(a);
      if (flat(n).toLowerCase() !== flat(g).toLowerCase()) continue;
      const notes = [];
      if (n.toLowerCase() !== g.toLowerCase()) notes.push("قبلتها، بس الكتابة الأصلية: {" + a + "}");
      const gw = g.split(" "), polite = n.split(" ").some((w, i) => i > 0 && /^(Sie|Ihr|Ihre)$/.test(w) && gw[i] === w.toLowerCase());
      if (polite) notes.push(SIE + " الصح هنا: {" + a + "}");
      else if (flat(n) !== flat(g)) notes.push("خد بالك من الحروف الكبيرة والصغيرة: {" + a + "}. أي اسم في الألماني وأول الجملة بحرف كبير.");
      return { ok: true, notes, best: a };
    }
    let best = answers[0], d = Infinity;
    for (const a of answers) { const x = dist(norm(a).toLowerCase(), g.toLowerCase()); if (x < d) { d = x; best = a; } }
    const notes = [];
    if (plain(norm(best)) === plain(g)) notes.push("الفرق في النقطتين أو الـ ß، ودول بيغيروا الكلمة.");
    else if (d === 1 && norm(best).length > 4) notes.push("قريب قوي، الفرق حرف واحد.");
    return { ok: false, notes, best };
  }

  /* ── كارت النتيجة ── */
  function feedback(root, { ok, notes = [], best, ex, given }, go) {
    const right = best || "";
    const report = "بلاغ عن غلطة في ماكس\nالسؤال: " + (ex.q || ex.ar || ex.de) + "\nإجابتي: " + given + "\nالإجابة في التطبيق: " + right;
    const next = btn("كمّل", go, "main");
    const box = h("div", { class: "fb " + (ok ? "good" : "bad"), role: "status" },
      h("strong", {}, ok ? Max.right() : Max.wrong()),
      !ok && right ? h("p", {}, "الصح: ", rich(/[\u0600-\u06FF]/.test(right) ? right : "{" + right + "}")) : null,
      notes.map((n) => h("p", {}, rich(n))),
      ex.why && (!ok || notes.length === 0) ? h("p", {}, rich(ex.why)) : null,
      ex.t === "dict" ? h("p", { class: "muted" }, ex.ar) : null,
      h("div", { class: "row" },
        right && !/[\u0600-\u06FF_]/.test(right) ? listenBtns(right) : null,
        h("button", { type: "button", class: "link", onclick: async (e) => {
          const b = e.currentTarget;
          try { await navigator.clipboard.writeText(report); b.textContent = "اتنسخ، ابعته لـ Claude"; } catch (x) { b.textContent = "النسخ مش متاح"; }
        } }, "بلّغ عن غلطة")),
      next);
    add(root, box);
    box.scrollIntoView({ block: "nearest" });
    next.focus({ preventScroll: true });
  }

  const noVoice = (go) => h("div", { class: "notice" }, "مش لاقي صوت ألماني على الجهاز. على الآيفون نزّله من: الإعدادات، تسهيلات الاستخدام، المحتوى المنطوق، الأصوات، الألمانية.",
    btn("تخطّي السؤال", go, "ghost"));

  /* ── عرض التمارين. answer بتتنادى لحظة الإجابة عشان تتحفظ، وnext بعد «كمّل» ── */
  function render(ex, root, answer, next, exam, same = []) {
    let locked = false;
    const finish = (res) => {
      if (locked) return;
      locked = true;
      root.querySelectorAll("input, .opt, .tok, .check, .keys button").forEach((x) => (x.disabled = true));
      Sound.stop();
      answer(res);
      if (exam) return next();
      feedback(root, { ...res, ex }, next);
    };
    const skip = () => { if (!locked) { locked = true; answer({ skip: true }); next(); } };
    const dunno = (best) => btn("مش عارف", () => finish({ ok: false, given: "", best }), "ghost check");
    const isAr = (t) => /[\u0600-\u06FF]/.test(t);
    const line = (t) => (isAr(t) && !/^[A-Za-zÄÖÜ_]/.test(t) ? h("p", { class: "q" }, rich(t)) : h("p", { class: "q de", lang: "de", dir: "ltr" }, t));

    if (ex.t === "mc") {
      add(root, h("p", { class: "task" }, ex.audio ? "اسمع واختار" : "اختار الصح"));
      if (ex.audio) { add(root, h("div", { class: "row center" }, listenBtns(ex.audio, "big"))); if (!Sound.has("de")) add(root, noVoice(skip)); setTimeout(() => { if (root.isConnected) Sound.speak(ex.audio); }, 350); }
      add(root, line(ex.q));
      if (ex.tag === "vocab") add(root, h("div", { class: "row center" }, listenBtns(ex.q)));
      add(root, h("div", { class: "opts" }, ex.opts.map((o, i) => h("button", { type: "button", class: "opt", onclick: (e) => {
        if (!exam) { e.currentTarget.classList.add(i === ex.a ? "yes" : "no"); root.querySelectorAll(".opt")[ex.a].classList.add("yes"); }
        finish({ ok: i === ex.a, given: o, best: ex.opts[ex.a] });
      } }, isAr(o) ? o : de(o)))));
      return;
    }
    if (ex.t === "order") {
      const pool = ex.words.map((w, i) => ({ w, i }));
      const picked = [];
      const line1 = h("div", { class: "build de", dir: "ltr", lang: "de", "aria-label": "جملتك" });
      const bank = h("div", { class: "bank", dir: "ltr", lang: "de" });
      const ok = btn("راجع", () => { const g = picked.map((x) => x.w).join(" "); const r = check(g, [ex.a, ...(ex.alt || [])]); finish({ ok: r.ok, given: g, best: ex.a }); }, "main check");
      const draw = () => {
        if (locked) return;
        line1.replaceChildren(...picked.map((x) => h("button", { type: "button", class: "tok", onclick: () => { picked.splice(picked.indexOf(x), 1); draw(); } }, x.w)));
        bank.replaceChildren(...pool.map((x) => h("button", { type: "button", class: "tok", disabled: picked.includes(x), onclick: () => { picked.push(x); draw(); } }, x.w)));
        ok.disabled = picked.length !== pool.length;
      };
      add(root, h("p", { class: "task" }, "رتّب الجملة"), h("p", { class: "q" }, ex.ar), line1, bank, ok, dunno(ex.a));
      draw();
      return;
    }
    if (ex.t === "speak") return speakCard(ex, root, (r) => { if (!locked) { locked = true; Sound.cancel(); Sound.stop(); answer(r); next(); } });

    // gap / tr / dict
    const input = deInput({ enterkeyhint: "done", "aria-label": "إجابتك بالألماني", placeholder: ex.t === "gap" && ex.hint ? "(" + ex.hint + ")" : "" });
    const go = () => {
      if (!input.value.trim()) { input.focus(); return; }
      let r = check(input.value, ex.t === "dict" ? [ex.de] : ex.a);
      if (!r.ok && same.length) { const x = check(input.value, same); if (x.ok) r = { ok: true, best: ex.a[0], notes: ["{" + x.best + "} صح برضه. اللي كنت أقصدها: {" + ex.a[0] + "}"] }; }
      finish({ ...r, given: input.value });
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } });
    if (ex.t === "gap") add(root, h("p", { class: "task" }, "كمّل الناقص"), line(ex.q), ex.ar ? h("p", { class: "muted center" }, ex.ar) : null, ex.hint ? h("p", { class: "muted center" }, "الفعل: ", de(ex.hint)) : null);
    if (ex.t === "tr") add(root, h("p", { class: "task" }, "اكتبها بالألماني"), h("p", { class: "q" }, rich(ex.ar)));
    if (ex.t === "dict") {
      add(root, h("p", { class: "task" }, "اسمع واكتب. الأرقام بالحروف"), h("div", { class: "row center" }, listenBtns(ex.de, "big")));
      if (!Sound.has("de")) add(root, noVoice(skip));
      setTimeout(() => { if (root.isConnected) Sound.speak(ex.de); }, 350);
    }
    add(root, input, umlauts(input), btn("راجع", go, "main check"), dunno(ex.t === "dict" ? ex.de : ex.a[0]));
  }

  /* ── النطق: مفيش درجات ── */
  function speakCard(ex, root, done) {
    const out = h("div", { "aria-live": "polite" });
    let wav = null, busy = false;
    const mic = h("button", { type: "button", class: "mic", onclick: toggle }, icon("mic"), h("span", {}, "دوس وقولها"));
    const set = (on, label) => { mic.classList.toggle("on", on); mic.lastChild.textContent = label; };
    async function toggle() {
      if (busy) return;
      busy = true;
      try {
        if (!Sound.recording) { await Sound.start(toggle); if (!root.isConnected) return Sound.cancel(); set(true, "بسمعك… دوس لما تخلص"); }
        else { set(false, "لحظة…"); wav = await Sound.finish(); set(false, "سجّل تاني"); show(); }
      } catch (e) { set(false, "دوس وقولها"); out.replaceChildren(h("p", { class: "notice" }, e.message)); }
      finally { busy = false; }
    }
    function show() {
      const ask = btn("ماكس، سمعتني إزاي؟", async () => {
        ask.disabled = true; ask.textContent = "ماكس بيسمع…";
        try {
          const r = await Max.pronounce(ex.de, wav);
          res.replaceChildren(h("div", { class: "fb" }, h("p", {}, "اللي فهمته: ", de(r.heard || "—")), h("p", { dir: "auto" }, r.reply_ar),
            r.correction && r.correction.why_ar ? h("p", { dir: "auto" }, h("b", {}, "نصيحة: "), r.correction.why_ar) : null, r.note ? h("p", { class: "muted" }, r.note) : null));
          ask.remove();
        } catch (e) { res.replaceChildren(h("p", { class: "notice" }, e.message)); ask.disabled = false; ask.textContent = "جرب تاني"; }
      }, "ghost");
      const res = h("div");
      out.replaceChildren(h("div", { class: "row center" }, btn("اسمع نفسك", () => Sound.play(wav), "ghost"), ask), res);
    }
    add(root, h("p", { class: "task" }, "اسمع، وقول زيه"), h("p", { class: "q de", lang: "de", dir: "ltr" }, ex.de), h("p", { class: "muted center" }, ex.ar),
      h("div", { class: "row center" }, listenBtns(ex.de, "big")), mic, out, btn("كمّل", () => done({ skip: true }), "main"));
  }

  return { check, render, tagOf, norm };
})();

/* ── مشغّل الجلسات: بيحفظ مكانك بعد كل سؤال ── */
const Session = (() => {
  let root = null;
  const cur = () => Store.s.session;

  function start(items, title, done, exam = false) {
    if (!items.length) return App.toast("مفيش حاجة هنا دلوقتي.");
    Store.s.session = { title, items, i: 0, done, log: [], exam };
    Store.save();
    open();
  }
  function open() {
    root = document.getElementById("session");
    root.hidden = false;
    document.body.classList.add("in-session");
    document.getElementById("app").inert = true;
    document.getElementById("tabs").inert = true;
    show();
  }
  function close() {
    Sound.stop(); Sound.cancel();
    root.hidden = true; root.replaceChildren();
    document.body.classList.remove("in-session");
    document.getElementById("app").inert = false;
    document.getElementById("tabs").inert = false;
    App.render();
  }
  function advance(entry, again) { commit(entry, again); show(); }
  function commit(entry, again) {
    const s = cur();
    if (entry) s.log.push(entry);
    if (again && !s.exam) s.items.push({ ...again, again: true });
    s.i++;
    Store.save();
  }

  function show() {
    const s = cur();
    if (!s) return close();
    if (s.i >= s.items.length) return end();
    const it = s.items[s.i];
    const card = h("div", { class: "card-in" });
    root.replaceChildren(
      h("header", { class: "sess-top" },
        h("button", { type: "button", class: "round", "aria-label": "اقفل واحفظ مكاني", onclick: close }, icon("close")),
        h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(s.items.length), "aria-valuenow": String(s.i), "aria-label": s.title }, h("i")),
        h("span", { class: "count", dir: "ltr" }, s.i + 1 + "/" + s.items.length)),
      h("div", { class: "sess-body" }, card));
    root.querySelector(".bar i").style.width = (s.i / s.items.length) * 100 + "%";
    root.scrollTop = 0;
    draw(it, card, s);
  }

  function draw(it, c, s) {
    const next = () => advance();
    if (it.k === "ex") {
      return Exercises.render(it.ex, c, (r) => {
        if (r.skip) return commit();
        if (!r.ok) Store.addError(it.ex, it.u, r.given, s.exam ? it.u : 0);
        else if (!it.again) Store.fixError(it.ex);
        commit({ ok: r.ok, tag: Exercises.tagOf(it.ex), again: !!it.again, q: it.ex.audio || it.ex.q || it.ex.ar || it.ex.de, given: String(r.given).slice(0, 300), right: r.best || "", why: it.ex.why || "" }, !r.ok && !it.again ? it : null);
      }, show, s.exam);
    }
    if (it.k === "word" || it.k === "flip" || it.k === "type") {
      const w = Store.words.get(it.id);
      if (!w) return advance();
      if (it.k === "word") {
        Store.learn(w.id);
        add(c, h("p", { class: "task" }, "كلمة جديدة"), h("p", { class: "big-word" }, wordEl(w)), w.pl ? h("p", { class: "muted center" }, w.art && /^die /.test(w.pl) ? ["الجمع: ", de(w.pl)] : rich(w.pl.replace(/([A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß ,]*)/g, "{$1}"))) : null,
          h("p", { class: "mean" }, w.ar), h("div", { class: "row center" }, listenBtns(w.full, "big")),
          h("div", { class: "example" }, h("p", {}, de(w.ex)), h("p", { class: "muted" }, w.exAr), listenBtns(w.ex)), btn("فهمتها", next, "main"));
        setTimeout(() => { if (c.isConnected) Sound.speak(w.full); }, 250);
        return;
      }
      const grade = (ok, go = advance) => { if (!it.again) Store.grade(w.id, ok); go({ ok, tag: "vocab", again: !!it.again, q: w.ar, given: "", right: w.full, why: "" }, !ok && !it.again ? it : null); };
      if (it.k === "flip") {
        const back = h("div", { hidden: true }, h("p", { class: "mean" }, w.ar), h("p", { class: "center" }, de(w.ex)), h("p", { class: "muted center" }, w.exAr),
          h("div", { class: "row two" }, btn("نسيتها", () => grade(false), "bad"), btn("عرفتها", () => grade(true), "good")));
        const show1 = btn("وريني المعنى", () => { back.hidden = false; show1.remove(); }, "main");
        add(c, h("p", { class: "task" }, "فاكر معناها؟"), h("p", { class: "big-word" }, wordEl(w)), h("div", { class: "row center" }, listenBtns(w.full, "big")), show1, back);
        return;
      }
      const label = w.full.replace(/ \(.*\)$/, "");
      const same = (MAX_SAME.find((g) => g.includes(w.full)) || []).filter((x) => x !== w.full);
      return Exercises.render({ t: "tr", ar: w.ar + (w.art ? " (بالأداة)" : ""), a: [label], why: "{" + w.ex + "}" }, c, (r) => grade(r.ok, commit), show, false, same);
    }
    const u = Store.unit(it.u);
    if (!u) return advance();
    if (it.k === "rule") {
      const r = u.rules[it.n];
      add(c, h("h2", {}, rich(r.t)), r.p.map((p) => h("p", { class: "para" }, rich(p))), table(r.table), btn("فهمت، هات التمارين", next, "main"));
    } else if (it.k === "pron") {
      add(c, h("h2", {}, "أصوات لازم ودنك تتعود عليها"), h("p", { class: "para" }, "دوس على كل صف واسمع، وقول وراه بصوت عالي."),
        u.pron.map(([a, b, x]) => h("button", { type: "button", class: "pron", onclick: () => Sound.speak(x) }, de(a, "snd"), h("span", {}, b), de(x))), btn("خلصت", next, "main"));
    } else if (it.k === "dialog") dialog(u, c, next);
    else if (it.k === "write") write(u, c, next);
    else if (it.k === "speakstep") {
      add(c, h("h2", {}, "موقف مع ماكس"), h("p", { class: "para" }, u.speak.ar), h("div", { class: "example" }, h("p", {}, de(u.speak.start[0])), h("p", { class: "muted" }, u.speak.start[1]), listenBtns(u.speak.start[0])),
        btn("كلّم ماكس", () => {
          if (Store.s.chat.length > 1 && !confirm("هنبدأ موقف جديد ونمسح المحادثة اللي فاتت. تمام؟")) return;
          const dn = cur().done; Store.s.session = null; App.scene({ id: "u" + u.n, ar: u.ar, role: u.speak.role, start: u.speak.start });
          if (dn.kind === "step") Store.s.talk = { u: dn.u, d: dn.d }; // الخطوة تتقفل بعد أول رسالة ليك
          Store.save(); close(); App.go("chat"); }, "main"),
        h("p", { class: "muted center" }, "من غير نت أو مفتاح: اقرا حوار الوحدة بصوت عالي ومثّل دور كريم."),
        btn("اتدربت لوحدي", next, "ghost"));
    }
  }

  const table = (rows) => h("div", { class: "scroll", dir: "ltr" }, h("table", { dir: "ltr", lang: "de" }, rows.map((r, i) => h("tr", {}, r.map((x, j) => h(i === 0 && rows[0].length > 2 || j === 0 ? "th" : "td", {}, x))))));

  function dialog(u, c, next) {
    let run = 0;
    const rows = u.dialog.lines.map(([who, d, a]) => h("div", { class: "dl" }, h("b", { lang: "de", dir: "ltr" }, who), h("p", { class: "dt" }, de(d)), h("p", { class: "muted da" }, a), listenBtns(d)));
    const box = h("div", { class: "dialog hide-de hide-ar" }, rows);
    async function all(rate) {
      const me = ++run;
      for (let i = 0; i < rows.length; i++) {
        if (me !== run || !box.isConnected) break;
        rows.forEach((r, j) => r.classList.toggle("on", i === j));
        await Sound.speak(u.dialog.lines[i][1], { rate });
        await new Promise((r) => setTimeout(r, 350));
      }
      if (me === run) rows.forEach((r) => r.classList.remove("on"));
    }
    const tg = (cls, a, b) => { const x = btn(a, () => { x.textContent = box.classList.toggle(cls) ? a : b; }, "ghost"); return x; };
    add(c, h("h2", {}, "اسمع الحوار"), h("p", { class: "para" }, u.dialog.ar + ". اسمع مرتين الأول من غير ما تقرا."),
      h("div", { class: "row center" }, btn("شغّل", () => all(0.9), "main"), btn("أبطأ", () => all(0.6), "ghost"), btn("وقّف", () => { run++; Sound.stop(); }, "ghost")),
      h("div", { class: "row center" }, tg("hide-de", "وريني الألماني", "خبّي الألماني"), tg("hide-ar", "وريني العربي", "خبّي العربي")),
      box, btn("جاهز للأسئلة", () => { run++; Sound.stop(); next(); }, "main"));
  }

  function write(u, c, next) {
    const ta = deInput({ rows: "7", "aria-label": "النص بتاعك" }, "textarea");
    ta.value = Store.s.drafts[u.n] || "";
    ta.addEventListener("input", () => { Store.s.drafts[u.n] = ta.value; Store.save(); });
    const out = h("div", { "aria-live": "polite" });
    const ask = btn("صحّحلي يا ماكس", async () => {
      if (!ta.value.trim()) return ta.focus();
      ask.disabled = true; ask.textContent = "ماكس بيقرا…";
      try {
        const r = await Max.correctText(u.write.ar, ta.value);
        out.replaceChildren(h("div", { class: "fb" }, h("p", { dir: "auto" }, r.reply_ar),
          r.correction ? [h("p", {}, h("b", {}, "بعد التصحيح:")), h("p", { class: "de", lang: "de", dir: "ltr" }, r.correction.fixed), h("p", { dir: "auto" }, r.correction.why_ar)] : null, r.note ? h("p", { class: "muted" }, r.note) : null));
      } catch (e) { out.replaceChildren(h("p", { class: "notice" }, e.message)); }
      ask.disabled = false; ask.textContent = "صحّحلي يا ماكس";
    }, "main");
    const model = h("div", { class: "example", hidden: true }, h("p", {}, de(u.write.model)), listenBtns(u.write.model));
    add(c, h("h2", {}, "كتابة"), h("p", { class: "para" }, u.write.ar), h("ul", {}, u.write.tips.map((t) => h("li", {}, rich(t)))), ta, umlauts(ta), ask, out,
      h("div", { class: "row two" }, btn("وريني نموذج", () => { model.hidden = !model.hidden; }, "ghost"), btn("خلصت", next, "ghost")), model);
  }

  function end() {
    const s = cur();
    const res = Review.complete(s.done, s.log);
    const first = s.log.filter((x) => typeof x.ok === "boolean" && !x.again);
    const right = first.filter((x) => x.ok).length, bad = first.filter((x) => !x.ok);
    Store.s.session = null; Store.save();
    const list = bad.length ? h("details", { class: "wrongs", open: !!res }, h("summary", {}, "الغلطات (" + bad.length + ")"), bad.map((x) => h("div", { class: "wrong" },
      h("p", { dir: "auto" }, rich(x.q)), x.given ? h("p", { class: "muted" }, "إجابتك: ", h("bdi", {}, x.given)) : null, h("p", {}, "الصح: ", h("bdi", { lang: "de" }, x.right)), x.why ? h("p", { class: "muted" }, rich(x.why)) : null))) : null;
    root.replaceChildren(h("div", { class: "sess-body" }, h("div", { class: "card-in end" },
      res ? [h("p", { class: "score" + (res.score >= Review.PASS ? " pass" : ""), dir: "ltr" }, res.score + "%"), h("p", { class: "muted center" }, res.right + " صح من " + res.total + ". امتحان تجريبي، مش رسمي."), h("p", { class: "para" }, Max.examTalk(res.score, res.weak))]
        : [h("h2", {}, "خلصت: " + s.title), first.length ? h("p", { class: "para" }, right + " صح من " + first.length + " من أول مرة." + (bad.length ? " الغلط راح دفتر الأخطاء وهيرجعلك." : " ولا غلطة.")) : h("p", { class: "para" }, "كده الخطوة دي اتقفلت.")],
      list, btn("تمام", close, "main"))));
    root.scrollTop = 0;
  }
  return { start, open, close, get pending() { return cur(); } };
})();
