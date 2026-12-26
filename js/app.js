/* الشاشات الخمسة، ووضع المواصلات، والإعدادات */
"use strict";
const App = (() => {
  const VERSION = "7"; // نفس رقم الكاش في sw.js
  const main = document.getElementById("app"), tabs = document.getElementById("tabs"), sheet = document.getElementById("sheet");
  let tab = "today", openUnit = 0;
  const S = () => Store.s;

  /* ── عام ── */
  let toastTimer;
  function toast(t) {
    const el = document.getElementById("toast");
    el.textContent = t; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 4000);
  }
  const TABS = [["today", "اليوم"], ["path", "المنهج"], ["chat", "ماكس"], ["review", "المراجعة"], ["me", "أنا"]];
  function go(t) { tab = t; openUnit = 0; Sound.stop(); Sound.cancel(); render(); window.scrollTo(0, 0); }
  function render() {
    tabs.hidden = !S().profile.done;
    if (!S().profile.done) return welcome();
    tabs.replaceChildren(...TABS.map(([id, ar]) => h("button", { type: "button", class: id === tab ? "on" : "", "aria-current": id === tab ? "page" : null, onclick: () => go(id) },
      icon(id), h("span", {}, ar), id === "review" && dueCount() ? h("i", { class: "dot", "aria-label": "فيه مراجعة" }) : null)));
    main.className = "screen " + tab;
    main.replaceChildren(...{ today, path: openUnit ? unitPage : path, chat, review, me }[tab]().flat(9).filter(Boolean));
    if (tab === "chat") window.scrollTo(0, document.body.scrollHeight);
  }
  const dueCount = () => Store.dueWords().length + Store.dueErrors().length;
  const face = (cls = "") => h("img", { src: "icons/face.svg", alt: "", class: "face " + cls });
  const say = (t) => h("div", { class: "say" }, face(), h("p", {}, t));
  const title = (t, sub) => h("header", { class: "head" }, h("h1", {}, t), sub ? h("p", { class: "muted" }, sub) : null);

  function welcome() {
    const name = h("input", { class: "field", type: "text", maxlength: "30", placeholder: "اسمك", "aria-label": "اسمك", autocomplete: "given-name" });
    main.className = "screen welcome";
    main.replaceChildren(face("big"), h("h1", {}, "أنا ماكس."), h("p", { class: "para" }, "هعلمك ألماني بالمصري، 90 دقيقة في اليوم، 6 أيام في الأسبوع. أناديك بإيه؟"), name,
      btn("يلا نبدأ", () => { S().profile.name = name.value.trim(); S().profile.done = true; Store.save(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); render(); }, "main"),
      h("p", { class: "muted center" }, "اسمك محفوظ على تليفونك بس. لما تكلم ماكس، بيتبعت لـ Google كلامك ومستواك وكلماتك وآخر أخطائك عشان يرد على قدك."),
      h("label", { class: "link filebtn" }, "عندي نسخة احتياطية", importInput()));
  }

  /* ── 1: اليوم ── */
  function runStep(n, d, s) { Session.start(s.build(), s.ar, s.exam ? { kind: "exam", u: n } : { kind: "step", u: n, d, id: s.id }, !!s.exam); }

  function today() {
    const n = Review.currentUnit(), u = Store.unit(n), d = Review.currentDay(n), steps = Review.steps(n, d);
    const min = Math.floor(Store.seconds() / 60), goal = 90, nextStep = steps.find((s) => !s.done);
    const p = Session.pending, rest = S().lastClosed === Store.day() && S().early !== Store.day() && !Review.allDone();
    const week = Array.from({ length: 7 }, (_, i) => Store.day(i - 6));
    return [
      h("section", { class: "hero" }, say(Max.greeting()),
        h("div", { class: "meter" }, h("p", {}, h("b", { class: "num" }, String(min)), h("span", {}, " دقيقة من " + goal)), h("div", { class: "bar" }, barFill(Math.min(100, (min / goal) * 100)))),
        h("div", { class: "week", role: "img", "aria-label": "التزام: " + Store.streak() + " يوم" }, week.map((x) => h("span", { class: Store.seconds(x) >= 600 ? "yes" : x === Store.day() ? "now" : "" }, "حنثرخجس"[new Date(x + "T12:00:00").getDay()])),
          h("b", {}, Store.streak() ? Max.days(Store.streak()) + " ورا بعض" : "أول يوم يبدأ من هنا"))),
      p ? h("button", { type: "button", class: "resume", onclick: () => Session.open() }, h("b", {}, "كمّل من مكان ما وقفت"), h("span", {}, p.title + "، " + Math.min(p.i + 1, p.items.length) + " من " + p.items.length)) : null,
      h("div", { class: "row two" }, btn("معايا 10 دقايق", () => begin(() => Session.start(Review.quick(), "10 دقايق", { kind: "free" }))), btn("أنا في المواصلات", commute)),
      h("section", {}, h("h2", {}, "خطة النهارده"), h("p", { class: "muted" }, "الوحدة " + n + ": " + u.ar + "، اليوم " + d + " من 6"),
        Review.allDone() ? h("p", { class: "notice" }, "خلصت كل الوحدات المتاحة. ثبّت اللي فات بالمراجعة لحد ما الوحدات الجديدة تنزل.") : null,
        rest ? h("div", { class: "notice" }, "خلصت يوم كامل من الخطة النهارده. ارتاح، وبكرة نكمّل.", btn("كمّل بدري", () => { S().early = Store.day(); Store.save(); render(); }, "ghost")) : line(steps, n, d, nextStep)),
      nextStep && !rest ? btn("ابدأ: " + nextStep.ar, () => begin(() => runStep(n, d, nextStep)), "main") : null,
      h("button", { type: "button", class: "link center", onclick: () => { toast(Max.tired()); begin(() => Session.start(Review.quick(), "جلسة خفيفة", { kind: "free" })); } }, "أنا تعبان النهارده"),
      backupDue() ? h("p", { class: "notice" }, "بقالك أسبوع من غير نسخة احتياطية. لو التطبيق اتمسح، تقدمك يروح. ", h("button", { type: "button", class: "link", onclick: exportFile }, "خد نسخة دلوقتي")) : null
    ];
  }
  // لو فيه جلسة مفتوحة، نسأل قبل ما نبدأ غيرها
  function begin(fn) { if (Session.pending && !confirm("فيه جلسة ماخلصتش: " + Session.pending.title + ". تسيبها وتبدأ دي؟ إجاباتك اللي فاتت محفوظة في المراجعة.")) return Session.open(); fn(); }
  const barFill = (p) => { const i = h("i"); i.style.width = p + "%"; return i; };
  const line = (steps, n, d, next) => h("ol", { class: "line" }, steps.map((s) => h("li", { class: (s.done ? "done" : "") + (s === next ? " next" : "") },
    h("button", { type: "button", disabled: s.empty, onclick: () => begin(() => runStep(n, d, s)) }, h("i", { class: "stop" }, s.done ? icon("check") : null), h("span", {}, h("b", {}, s.ar), h("small", {}, rich(s.sub))), h("em", {}, s.empty ? "" : "~" + s.min + " د")))));
  const backupDue = () => Object.keys(S().days).length >= 5 && (!S().lastBackup || Store.diff(S().lastBackup, Store.day()) >= 7);

  /* ── 2: المنهج ── */
  function path() {
    const out = [title("المنهج", "24 وحدة، كل أسبوع وحدة. الجديدة بتفتح بعد 70% في امتحان اللي قبلها.")];
    let last = "";
    MAX_PLAN.forEach(([lv, ar], i) => {
      const n = i + 1, has = !!Store.unit(n), open = Review.isOpen(n), best = Review.best(n);
      if (lv !== last) { out.push(h("h2", { class: "lv" }, lv === "محاسبة" ? "ألماني المحاسبة" : lv)); last = lv; }
      out.push(h("button", { type: "button", class: "unit" + (best >= Review.PASS ? " done" : open ? " open" : ""), disabled: !open, onclick: () => { openUnit = n; render(); window.scrollTo(0, 0); } },
        h("i", { class: "stop" }, best >= Review.PASS ? icon("check") : String(n)), h("span", {}, h("b", {}, ar), h("small", {}, best ? "أحسن نتيجة: " + best + "%" : !has ? "لسه ماتكتبتش" : open ? "مفتوحة" : "بتفتح بعد امتحان الوحدة " + (n - 1))), open ? icon("next") : icon("lock")));
    });
    out.push(h("p", { class: "muted center" }, "بعد الـ 24 وحدة هنضيف B1."), links());
    return out;
  }
  function unitPage() {
    const u = Store.unit(openUnit), W = Store.unitWords(u.n);
    return [
      h("button", { type: "button", class: "link", onclick: () => { openUnit = 0; render(); } }, "رجوع للمنهج"),
      h("header", { class: "head" }, h("h1", {}, "الوحدة " + u.n + ": " + u.ar), h("p", {}, de(u.de))),
      [1, 2, 3, 4, 5, 6].map((d) => h("details", { class: "fold", open: d === Review.currentDay(u.n) }, h("summary", {}, "اليوم " + d + ": " + ["كلمات وقواعد", "كلمات وقواعد", "سماع وإملاء", "كتابة", "كلام", "امتحان"][d - 1] + (Review.dayDone(u.n, d) ? " (خلص)" : "")), line(Review.steps(u.n, d), u.n, d))),
      h("details", { class: "fold" }, h("summary", {}, "كل الكلمات (" + W.length + ")"), W.map((w) => h("div", { class: "wrow" }, h("div", {}, h("p", {}, wordEl(w)), h("p", { class: "muted" }, w.ar), w.art && /^die /.test(w.pl) ? h("p", { class: "muted" }, "الجمع: ", de(w.pl)) : null), listenBtns(w.full)))),
      h("details", { class: "fold" }, h("summary", {}, "القواعد"), u.rules.map((r, i) => btn([rich(r.t)], () => begin(() => Session.start([{ k: "rule", u: u.n, n: i }], "قاعدة", { kind: "free" })), "ghost")))
    ];
  }
  const links = () => h("section", {}, h("h2", {}, "مصادر من بره"), MAX_LINKS.map((g) => [h("h3", {}, g.level), g.items.map(([t, d, url]) => h("a", { class: "res", href: url, target: "_blank", rel: "noopener noreferrer" }, h("b", {}, t), h("small", {}, d)))]));

  /* ── 3: ماكس ── */
  let sending = false, failed = null;
  const unitScene = (n) => { const u = Store.unit(n); return u && { id: "u" + n, ar: u.ar, role: u.speak.role, start: u.speak.start }; };
  const curScene = () => MAX_SCENES.find((x) => x.id === S().scene) || (/^u\d+$/.test(S().scene) ? unitScene(+S().scene.slice(1)) : null) || null;
  function scene(x) {
    S().scene = x ? x.id : ""; S().talk = null; failed = null;
    S().chat = x ? [{ me: false, de: x.start[0], ar: x.start[1], note: "موقف: " + x.ar, voice: false, cor: null }] : [];
    Store.save();
  }
  function bubble(m) {
    if (m.me) return h("div", { class: "msg me" }, h("p", { dir: "auto" }, m.de), m.voice ? h("small", {}, "اللي ماكس سمعه من تسجيلك") : null);
    return [
      m.cor ? h("div", { class: "cor" }, h("b", {}, "تصحيح"), m.cor.original ? h("p", {}, h("s", { lang: "de", dir: "auto" }, m.cor.original)) : null, m.cor.fixed ? h("p", {}, h("b", { lang: "de", dir: "auto" }, m.cor.fixed)) : null, h("p", { dir: "auto" }, m.cor.why_ar)) : null,
      h("div", { class: "msg max" }, m.note ? h("small", {}, m.note) : null, m.de ? h("p", { class: "de", lang: "de", dir: "ltr" }, m.de) : null, m.ar ? h("p", { class: "muted", dir: "auto" }, m.ar) : null, m.de ? listenBtns(m.de) : null)
    ];
  }
  function fillChat(list) {
    const hasKey = !!Store.key.get();
    list.replaceChildren(...S().chat.map(bubble).flat(9).filter(Boolean));
    if (!S().chat.length) list.append(say(hasKey ? "اكتب أو اتكلم بالألماني، وأنا هصلّحلك أول بأول. ولو مش عارف تقولها، اكتبها عربي." : Gemini.MSG.nokey));
    if (!hasKey) list.append(btn("حط المفتاح", () => { go("me"); document.getElementById("keybox").scrollIntoView(); }, "main"));
    if (failed) list.append(h("div", { class: "notice" }, h("p", {}, failed.msg), failed.text ? h("p", { class: "muted" }, "رسالتك: ", h("bdi", {}, failed.text)) : null, btn("ابعت تاني", () => { const f = failed; send(f.text, f.wav); }, "ghost")));
    if (sending) list.append(h("p", { class: "muted typing" }, "ماكس بيفكر…"));
    const b = document.querySelector(".composer .send");
    if (b) b.disabled = sending;
  }
  function paintChat() {
    const list = document.querySelector("#app .msgs");
    if (tab !== "chat" || !list) return;
    fillChat(list);
    window.scrollTo(0, document.body.scrollHeight);
  }
  let draft = "";
  function chat() {
    const cs = curScene();
    const input = deInput({ rows: "1", placeholder: "اكتب لماكس", "aria-label": "رسالتك لماكس", dir: "auto" }, "textarea");
    input.value = draft;
    input.addEventListener("input", () => { draft = input.value; });
    const list = h("div", { class: "msgs", "aria-live": "polite" });
    fillChat(list);
    const mic = h("button", { type: "button", class: "round mic2", "aria-label": "سجّل صوتك", onclick: rec }, icon("mic"));
    const micState = (on) => { mic.classList.toggle("on", on); mic.setAttribute("aria-label", on ? "وقّف وابعت" : "سجّل صوتك"); mic.replaceChildren(icon(on ? "stop" : "mic")); input.placeholder = on ? "بسمعك… دوس المربع لما تخلص" : "اكتب لماكس"; };
    let busy = false;
    async function rec() {
      if (busy || sending) return;
      busy = true;
      try {
        if (!Sound.recording) { await Sound.start(rec); if (!mic.isConnected) return Sound.cancel(); micState(true); }
        else { micState(false); send("", await Sound.finish()); }
      } catch (e) { micState(false); toast(e.message); }
      finally { busy = false; }
    }
    const ok = () => { const t = input.value.trim(); if (t && !sending) { input.value = draft = ""; send(t); } };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ok(); } });
    return [
      title("ماكس", cs ? "موقف: " + cs.ar : "كلام مفتوح"),
      h("div", { class: "chips" }, h("button", { type: "button", class: cs ? "" : "on", onclick: () => pickScene(null) }, "كلام مفتوح"), MAX_SCENES.map((x) => h("button", { type: "button", class: cs && cs.id === x.id ? "on" : "", onclick: () => pickScene(x) }, x.ar))),
      list, h("div", { class: "composer" }, umlauts(input), h("div", { class: "row" }, mic, input, h("button", { type: "button", class: "round send", "aria-label": "ابعت", disabled: sending, onpointerdown: (e) => e.preventDefault(), onclick: ok }, icon("send"))))
    ];
  }
  function pickScene(x) { if (sending) return; if (S().chat.length > 1 && !confirm("نبدأ محادثة جديدة ونمسح دي؟")) return; scene(x); render(); }

  async function send(text, wav) {
    if (sending) return;
    if (/تعبان|مرهق|müde/i.test(text || "")) toast("لو تعبان بجد: دوس «معايا 10 دقايق» في شاشة اليوم وكفاية كده.");
    const hist = S().chat.slice();
    sending = true; failed = null;
    if (text) S().chat.push({ me: true, de: text, ar: "", note: "", voice: false, cor: null });
    paintChat();
    try {
      const r = await Max.chat(hist, text, wav, curScene());
      if (wav) S().chat.push({ me: true, de: r.heard || "(ماسمعتش حاجة واضحة)", ar: "", note: "", voice: true, cor: null });
      S().chat.push({ me: false, de: r.reply_de, ar: r.reply_ar, note: r.note, voice: false, cor: r.correction });
      S().chat = S().chat.slice(-40);
      const c = r.correction;
      // الغلطة تدخل الدفتر كجملة محتاجة تصليح
      if (c && c.original && c.fixed && c.fixed.length < 140 && Exercises.norm(c.original).toLowerCase() !== Exercises.norm(c.fixed).toLowerCase() && r.error_type !== "pronunciation") {
        const safe = (t) => t.replace(/[{}]/g, "");
        Store.addError({ t: "tr", tag: "grammar", ar: "صلّح الجملة دي: {" + safe(c.original) + "}", a: [safe(c.fixed)], why: safe(c.why_ar) }, Review.currentUnit(), c.original);
      }
      if (S().talk) { const t = S().talk; S().talk = null; Review.complete({ kind: "step", u: t.u, d: t.d, id: "talk" }, []); }
      Store.save();
      sending = false;
      if (tab === "chat") { paintChat(); Sound.speak(r.reply_de); }
    } catch (e) {
      sending = false;
      if (text) S().chat.pop();
      failed = { msg: e.kind ? e.message : Gemini.MSG.other, text, wav };
      Store.save();
      paintChat();
    }
  }

  /* ── 4: المراجعة ── */
  function review() {
    const w = Store.dueWords().length, e = Store.dueErrors().length, all = Store.learned();
    const boxes = Store.STEPS.map((d, i) => [d, all.filter((id) => S().srs[id].i === i).length]);
    const open = Store.openErrors(), max = Math.max(1, ...boxes.map((b) => b[1]));
    return [
      title("المراجعة", "الكلمة بترجعلك بعد يوم، 3، 7، 14، 30، 60."),
      h("section", { class: "hero" }, h("p", {}, h("b", { class: "num" }, String(w + e)), " ميعادهم جه: " + w + " كلمة و" + e + " غلطة"),
        w + e ? btn("ابدأ المراجعة", () => begin(() => Session.start(Review.reviewItems(), "مراجعة", { kind: "free" })), "main") : h("p", {}, all.length ? "مفيش حاجة متأخرة. ارجع بكرة." : "لسه مفيش كلمات. ابدأ أول درس من شاشة اليوم.")),
      all.length ? h("section", {}, h("h2", {}, "كلماتك (" + all.length + ")"), h("div", { class: "boxes" }, boxes.map(([d, c]) => { const i = h("i"); i.style.height = Math.max(4, (c / max) * 90) + "px"; return h("div", {}, h("b", {}, String(c)), i, h("small", {}, Max.days(d))); }))) : null,
      h("section", {}, h("h2", {}, "دفتر الأخطاء (" + open.length + ")"), h("p", { class: "muted" }, "الغلطة بتتقفل لما تحلها صح 3 مرات في أيام مختلفة."),
        open.slice(-30).reverse().map((x) => h("div", { class: "wrong" }, h("p", { dir: "auto" }, rich(x.ex.audio ? "سماع: {" + x.ex.audio + "}" : x.ex.q || x.ex.ar || x.ex.de)), x.given ? h("p", { class: "muted" }, "كتبت: ", h("bdi", {}, x.given)) : null,
          h("p", {}, "الصح: ", h("bdi", { lang: "de" }, x.ex.t === "mc" ? x.ex.opts[x.ex.a] : Array.isArray(x.ex.a) ? x.ex.a[0] : x.ex.a || x.ex.de)), h("small", {}, x.streak + " من 3 صح"))))
    ];
  }

  /* ── 5: أنا ── */
  function me() {
    const weak = Review.weakness(), s = S().settings;
    const total = Math.floor(Object.values(S().days).reduce((a, b) => a + b, 0) / 3600 * 10) / 10;
    return [
      title("أنا" + (S().profile.name ? ": " + S().profile.name : ""), "المستوى " + Store.unit(Review.currentUnit()).level + "، الوحدة " + Review.currentUnit() + "، " + Store.learned().length + " كلمة، " + total + " ساعة مذاكرة"),
      h("section", {}, h("h2", {}, "نقط ضعفي"), weak.length ? h("ul", {}, weak.slice(0, 4).map(([k, n]) => h("li", {}, (Max.TAGS[k] || k) + ": " + n + " غلطة مفتوحة"))) : h("p", { class: "muted" }, "لسه مفيش بيانات كفاية.")),
      h("section", {}, h("h2", {}, "نتايج الامتحانات"), S().exams.length ? S().exams.slice(-10).reverse().map((x) => h("p", { class: "wrow" }, "الوحدة " + x.u, h("span", { class: "muted", dir: "ltr" }, x.date), h("b", { dir: "ltr" }, x.score + "%"))) : h("p", { class: "muted" }, "أول امتحان في اليوم 6 من الوحدة الأولى.")),
      keyBox(),
      h("section", {}, h("h2", {}, "إعدادات"),
        toggle("افتح كل الوحدات", s.unlockAll, (v) => { s.unlockAll = v; Store.save(); }),
        h("label", { class: "set" }, "الشكل", h("select", { class: "field", onchange: (e) => { s.theme = e.target.value; Store.save(); theme(); } }, [["auto", "زي التليفون"], ["light", "فاتح"], ["dark", "ليلي"]].map(([v, t]) => h("option", { value: v, selected: s.theme === v }, t)))),
        btn("جرّب صوت ماكس", async () => { if (!Sound.has("de")) toast("مش لاقي صوت ألماني. نزّله من: الإعدادات، تسهيلات الاستخدام، المحتوى المنطوق، الأصوات، الألمانية."); else Sound.speak("Hallo! Ich bin Max. Wir lernen Deutsch."); }, "ghost")),
      h("section", {}, h("h2", {}, "التذكير اليومي"), h("p", { class: "para" }, "ملف يضيف ميعادين لتقويم الآيفون: 8 الصبح و9 بالليل كل يوم. افتحه ودوس «إضافة الكل»، وغيّر المواعيد من التقويم زي ما تحب."), h("a", { class: "btn ghost", href: "reminders.ics", target: "_blank", rel: "noopener" }, "أضف التذكير")),
      h("section", {}, h("h2", {}, "النسخة الاحتياطية"), h("p", { class: "para" }, "فيها تقدمك وكلماتك وأخطاءك ومحادثاتك، من غير مفتاح Gemini. احفظها في «الملفات»." + (S().lastBackup ? " آخر نسخة: " + S().lastBackup : "")),
        h("div", { class: "row two" }, btn("احفظ نسخة", exportFile, "ghost"), h("label", { class: "btn ghost filebtn" }, "رجّع نسخة", importInput())),
        Store.hasPrev() ? h("button", { type: "button", class: "link", onclick: () => { if (confirm("نرجع للتقدم اللي كان قبل آخر استيراد؟")) { Store.undoImport(); theme(); go("today"); } } }, "رجّع اللي قبل آخر استيراد") : null),
      h("button", { type: "button", class: "link danger", onclick: () => { if (confirm("هتمسح كل تقدمك ومحادثاتك ومفتاح Gemini من التليفون، ومش هيرجعوا. متأكد؟") && confirm("آخر مرة: أمسح؟")) { Store.reset(); go("today"); } } }, "امسح كل حاجة وابدأ من الأول"),
      h("p", { class: "muted center" }, "ماكس، نسخة " + VERSION + ". الامتحانات تجريبية ومش رسمية.")
    ];
  }
  const toggle = (t, v, on) => h("label", { class: "set" }, t, h("input", { type: "checkbox", role: "switch", checked: v, onchange: (e) => on(e.target.checked) }));

  function keyBox() {
    const s = S().settings, has = !!Store.key.get();
    const k = h("input", { class: "field", type: "password", dir: "ltr", autocomplete: "off", autocapitalize: "none", spellcheck: "false", placeholder: has ? "المفتاح محفوظ. الصق جديد لو عايز تغيّره" : "الصق المفتاح هنا", "aria-label": "مفتاح Gemini" });
    const m = (key, label) => h("label", { class: "set col" }, label, h("input", { class: "field", type: "text", dir: "ltr", autocapitalize: "none", autocorrect: "off", spellcheck: "false", value: s[key], onchange: (e) => {
      const v = e.target.value.trim();
      if (!/^[\w.-]{3,80}$/.test(v)) { e.target.value = s[key]; return toast("اسم الموديل حروف إنجليزي وأرقام وشرط بس."); }
      s[key] = v; Store.save(); toast("اتحفظ.");
    } }));
    const out = h("p", { class: "muted", role: "status" });
    return h("section", { id: "keybox" }, h("h2", {}, "مفتاح Gemini"),
      h("p", { class: "para" }, "المفتاح بيتحفظ على التليفون ده بس. اعمله من ", h("a", { href: "https://aistudio.google.com/apikey", target: "_blank", rel: "noopener noreferrer" }, "Google AI Studio"), "."), k,
      h("div", { class: "row two" }, btn("احفظ", () => { const v = k.value.trim(); if (!v) return k.focus(); if (/\s/.test(v) || v.length < 20 || /[^\x21-\x7e]/.test(v)) return toast("ده مش شكل مفتاح. انسخه تاني كامل."); if (Store.key.set(v)) { toast("المفتاح اتحفظ على التليفون."); render(); document.getElementById("keybox").scrollIntoView(); } else toast("معرفتش أحفظه."); }, "main"),
        has ? btn("امسح المفتاح", () => { if (confirm("أمسح المفتاح من التليفون؟")) { Store.key.set(""); render(); } }, "ghost") : null),
      has ? btn("جرّب الاتصال", async (e) => {
        const b = e.currentTarget; b.disabled = true; out.textContent = "بجرب…";
        try { const r = await Max.chat([], "Hallo Max!", null, null); out.textContent = "شغال. ماكس قال: " + r.reply_de + (r.note ? " (" + r.note + ")" : ""); }
        catch (x) { out.textContent = x.kind ? x.message : Gemini.MSG.other; }
        b.disabled = false;
      }, "ghost") : null, out,
      h("p", { class: "notice" }, "في الباقة المجانية، Google ممكن تستخدم اللي بتكتبه وبتسجله لتحسين منتجاتها، وممكن موظفين يراجعوه. ماتبعتش اسمك الكامل أو عنوانك أو أرقام حسابات أو بيانات شغل."),
      h("details", { class: "fold" }, h("summary", {}, "الموديل"), m("model", "الأساسي"), m("fallback", "البديل لو الحد خلص")));
  }

  /* ── النسخة الاحتياطية ── */
  async function exportFile() {
    const name = "max-backup-" + Store.day() + ".json", text = Store.exportText();
    const file = new File([text], name, { type: "application/json" });
    const saved = () => { S().lastBackup = Store.day(); Store.save(); render(); };
    if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ files: [file] }); return saved(); } catch (e) { if (e.name === "AbortError") return; }
    }
    const a = h("a", { href: URL.createObjectURL(file), download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    saved();
  }
  function importInput() {
    return h("input", { type: "file", accept: ".json,application/json", class: "vh", onchange: async (e) => {
      const f = e.target.files[0]; e.target.value = "";
      if (!f) return;
      if (S().profile.done && !confirm("النسخة هتحل محل تقدمك الحالي. تكمّل؟")) return;
      try { Store.importText(await f.text()); theme(); go("today"); toast("النسخة رجعت."); } catch (x) { toast(x.message); }
    } });
  }

  /* ── وضع المواصلات ── */
  let riding = false;
  function commute() {
    const learned = Store.learned(), n = Review.currentUnit();
    const due = Store.dueWords(), rest = Review.shuffle(learned.filter((x) => !due.includes(x)));
    const ids = learned.length >= 8 ? [...due, ...rest] : Store.unitWords(n).map((w) => w.id);
    let i = 0, run = 0, playing = false;
    const word = h("p", { class: "big-word" }), mean = h("p", { class: "mean" }), info = h("p", { class: "muted center" });
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const paint = (showAr) => { const w = Store.words.get(ids[i]); word.replaceChildren(wordEl(w)); mean.textContent = showAr ? w.ar : "؟"; info.textContent = i + 1 + " من " + ids.length; };
    async function loop() {
      const me = ++run; playing = riding = true; playB.textContent = "وقّف";
      while (me === run) {
        const w = Store.words.get(ids[i]), live = () => me === run;
        paint(false);
        await Sound.speak(w.full, { rate: 0.85 }); if (!live()) break;
        await wait(2500); if (!live()) break;
        paint(true);
        if (Sound.has("ar")) await Sound.speak(w.ar.replace(/\(.*?\)/g, "").replace(/\//g, "، "), { lang: "ar", rate: 1 }); else await wait(1500);
        if (!live()) break; await wait(500); if (!live()) break;
        await Sound.speak(w.full, { rate: 0.85 }); if (!live()) break;
        await wait(1200); if (!live()) break;
        i = (i + 1) % ids.length;
      }
    }
    const pause = () => { run++; playing = riding = false; Sound.stop(); playB.textContent = "شغّل"; };
    const step = (d) => { const was = playing; pause(); i = (i + d + ids.length) % ids.length; paint(false); if (was) loop(); };
    const playB = btn("شغّل", () => (playing ? pause() : loop()), "main huge");
    const close = () => { pause(); Sound.awake(false); document.removeEventListener("visibilitychange", hide); sheet.hidden = true; sheet.replaceChildren(); main.inert = tabs.inert = false; document.body.classList.remove("in-session"); render(); };
    const hide = () => { if (document.hidden) pause(); };
    const note = h("p", { class: "muted center" }, "سيب الشاشة مفتوحة. الصوت بيقف لو قفلتها.");
    sheet.replaceChildren(h("header", { class: "sess-top" }, h("button", { type: "button", class: "round", "aria-label": "اقفل", onclick: close }, icon("close")), h("b", {}, "وضع المواصلات")),
      h("div", { class: "sess-body ride" }, info, word, mean, h("div", { class: "row two" }, btn("اللي فاتت", () => step(-1), "ghost"), btn("اللي بعدها", () => step(1), "ghost")), playB, note,
        !Sound.has("ar") ? h("p", { class: "notice" }, "مفيش صوت عربي على الجهاز، فالمعنى هيتكتب بس.") : null));
    sheet.hidden = false; main.inert = tabs.inert = true; document.body.classList.add("in-session");
    document.addEventListener("visibilitychange", hide);
    Sound.awake(true).then((ok) => { if (!ok) note.textContent = "الشاشة ممكن تقفل لوحدها هنا. زوّد مدة القفل التلقائي من إعدادات الآيفون."; });
    paint(false); loop();
  }

  /* ── عداد الدقايق: بيعد وإنت شغال بجد، مش والتطبيق مفتوح ومنسي ── */
  let lastTouch = Date.now(), bank = 0, lastTick = Date.now();
  ["pointerdown", "keydown", "input"].forEach((e) => document.addEventListener(e, () => (lastTouch = Date.now()), { passive: true }));
  const flush = () => { if (bank >= 1) { Store.addSeconds(Math.floor(bank)); bank %= 1; } };
  setInterval(() => {
    const now = Date.now(), dt = Math.min(2, (now - lastTick) / 1000); lastTick = now;
    if (!document.hidden && S().profile.done && (riding || Sound.recording || now - lastTouch < 90000)) { bank += dt; if (bank >= 15) flush(); }
  }, 1000);
  let shownDay = Store.day();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { flush(); return; }
    lastTick = Date.now();
    if (Store.day() !== shownDay) { shownDay = Store.day(); if (!document.body.classList.contains("in-session")) render(); }
  });
  window.addEventListener("pagehide", flush);

  function theme() {
    const t = S().settings.theme;
    if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.dataset.theme = t;
  }
  document.addEventListener("max-save-failed", () => toast("التليفون رافض يحفظ. فضّي مساحة وخد نسخة احتياطية حالًا."));

  /* ── التشغيل من غير نت والتحديث ── */
  if ("serviceWorker" in navigator && window.isSecureContext) {
    let reloading = false, wanted = false;
    const had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if ((had || wanted) && !reloading) { reloading = true; location.reload(); } });
    navigator.serviceWorker.register("sw.js").then((r) => {
      const offer = () => { if (r.waiting && navigator.serviceWorker.controller) { const b = document.getElementById("update"); b.hidden = false; b.onclick = () => { wanted = true; if (r.waiting) r.waiting.postMessage("update"); else location.reload(); }; } };
      offer();
      r.addEventListener("updatefound", () => { const w = r.installing; if (w) w.addEventListener("statechange", () => w.state === "installed" && offer()); });
    }).catch(() => {});
  }

  return { go, render, toast, scene, theme };
})();
App.theme();
App.render();
