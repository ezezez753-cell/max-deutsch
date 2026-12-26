/* الاتصال بـ Gemini. المفتاح بيتقري من التليفون وبيتبعت في header بس. */
"use strict";
const Gemini = (() => {
  // من غير header اسمه Api-Revision: سيرفر Google بيرفضه من المتصفح (CORS)
  const BASE = "https://generativelanguage.googleapis.com/v1beta/";
  const text = (d) => ({ type: "string", description: d });
  const SCHEMA = {
    type: "object",
    properties: {
      heard: text("Exactly what the learner said or wrote, mistakes included. Empty if audio is unintelligible."),
      reply_de: text("Max's reply in German, within the learner's level."),
      reply_ar: text("Egyptian Arabic translation or explanation of reply_de."),
      correction: {
        type: "object",
        properties: {
          original: text("The learner's wrong sentence, or empty if there is no mistake."),
          fixed: text("The corrected German sentence, or empty."),
          why_ar: text("Reason in one or two short Egyptian Arabic sentences, or empty.")
        },
        required: ["original", "fixed", "why_ar"]
      },
      error_type: text("One of: none, article, verb, word_order, case, spelling, capitalization, vocabulary, pronunciation, plural, other.")
    },
    required: ["heard", "reply_de", "reply_ar", "correction", "error_type"]
  };

  class AIError extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } }
  const MSG = {
    nokey: "لسه ماحطيتش مفتاح Gemini. روح «أنا» ثم الإعدادات. الدروس والمراجعة شغالين من غيره.",
    key: "المفتاح غلط أو اتلغى. راجعه في الإعدادات، أو اعمل واحد جديد من AI Studio.",
    denied: "Google رفضت المفتاح ده. اتأكد إنه مسموحله يستخدم Gemini API، أو اعمل واحد جديد.",
    quota: "الحد المجاني خلص، حتى على الموديل البديل. استنى شوية وجرب، ولو فضل كده يبقى حد اليوم خلص. كمّل مراجعة ودروس من غير AI.",
    offline: "مفيش نت. الدروس والمراجعة والامتحانات شغالين عادي، وأنا هستناك لما النت يرجع.",
    net: "معرفتش أوصل لـ Google. اتأكد من النت وجرب تاني.",
    model: "اسم الموديل مش موجود. راجعه في الإعدادات.",
    busy: "سيرفر Google زحمة دلوقتي. جرب كمان دقيقة.",
    slow: "الرد اتأخر قوي. جرب تاني، أو خلي التسجيل أقصر.",
    bad: "الرد وصل مش مفهوم. ابعت تاني.",
    other: "Google رجعت خطأ مش متوقع. جرب تاني."
  };
  const fail = (k) => new AIError(k, MSG[k]);

  function classify(status, body) {
    if (Array.isArray(body)) body = body[0];
    const e = (body && body.error) || {};
    const t = (String(e.code || "") + " " + String(e.status || "") + " " + String(e.message || "")).toLowerCase();
    if (status === 401 || /api key not valid|invalid api key|api_key_invalid|authentication|key.{0,20}(expired|leaked)/.test(t)) return "key";
    if (status === 403) return "denied";
    if (status === 429) return "quota";
    if (status === 404) return "model";
    if (status >= 500) return "busy";
    return "other";
  }

  /* الطريق الأساسي Interactions، ولو رفض شكل الطلب نجرب generateContent القديم المدعوم */
  async function call(model, body, key) {
    try { return await post("interactions", { ...body, model }, key); }
    catch (e) {
      if (e.kind !== "other") throw e;
      return post("models/" + encodeURIComponent(model) + ":generateContent", {
        systemInstruction: { parts: [{ text: body.system_instruction }] },
        contents: [{ role: "user", parts: body.input.map((x) => (x.type === "text" ? { text: x.text } : { inlineData: { mimeType: x.mime_type, data: x.data } })) }],
        generationConfig: { responseMimeType: "application/json", responseJsonSchema: SCHEMA }
      }, key);
    }
  }
  async function post(path, body, key) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 60000);
    try {
      const r = await fetch(BASE + path, {
        method: "POST", signal: ctl.signal, referrerPolicy: "no-referrer", cache: "no-store",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(body)
      });
      const j = await r.json().catch(() => null);
      if (!r.ok) throw fail(classify(r.status, j));
      return j;
    } catch (e) {
      if (e instanceof AIError) throw e;
      if (e.name === "AbortError") throw fail("slow");
      throw fail(navigator.onLine === false ? "offline" : "net");
    } finally { clearTimeout(timer); }
  }

  function parse(j) {
    const arr = (x) => (Array.isArray(x) ? x.filter(Boolean) : []);
    j = j || {};
    const parts = arr(j.steps).length ? arr(j.steps).filter((x) => x.type === "model_output").flatMap((x) => arr(x.content))
      : arr(j.outputs).length ? arr(j.outputs) : arr(j.candidates).slice(0, 1).flatMap((x) => arr(x.content && x.content.parts)).filter((x) => !x.thought);
    const out = parts.map((c) => (typeof c.text === "string" && (!c.type || c.type === "text") ? c.text : "")).join("");
    let o;
    try { o = JSON.parse(out.replace(/^\s*```(?:json)?|```\s*$/g, "")); } catch (e) { throw fail("bad"); }
    const s = (x) => (typeof x === "string" ? x.trim().slice(0, 3000) : "");
    if (!o || typeof o !== "object" || !s(o.reply_de || o.reply_ar)) throw fail("bad");
    const c = o.correction || {};
    const fixed = s(c.fixed), original = s(c.original), why = s(c.why_ar);
    return { heard: s(o.heard), reply_de: s(o.reply_de), reply_ar: s(o.reply_ar), error_type: s(o.error_type) || "none",
      correction: fixed || why ? { original, fixed, why_ar: why } : null };
  }

  /* بيرجع {…الرد, note} ولو الحد خلص بيجرب الموديل البديل مرة واحدة */
  async function ask({ system, prompt, wav }) {
    const key = Store.key.get();
    if (!key) throw fail("nokey");
    if (navigator.onLine === false) throw fail("offline");
    const input = [{ type: "text", text: prompt }];
    if (wav) input.push({ type: "audio", data: await Sound.base64(wav), mime_type: "audio/wav" });
    const body = {
      system_instruction: system, input, store: false,
      generation_config: { thinking_level: "low" },
      response_format: { type: "text", mime_type: "application/json", schema: SCHEMA }
    };
    const { model, fallback } = Store.s.settings;
    try { return { ...parse(await call(model, body, key)), note: "" }; }
    catch (e) {
      if (!["quota", "busy"].includes(e.kind) || !fallback || fallback === model) throw e;
      return { ...parse(await call(fallback, body, key)), note: "الموديل الأساسي مش متاح دلوقتي، فرديت بالبديل." };
    }
  }

  return { ask, AIError, classify, parse, MSG };
})();
