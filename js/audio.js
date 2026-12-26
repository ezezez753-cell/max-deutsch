/* نطق الألماني والعربي، وتسجيل الصوت وتحويله WAV */
"use strict";
const Sound = (() => {
  const synth = window.speechSynthesis;
  let voices = [];
  let current = null; // لازم نمسك الجملة وإلا سفاري ممكن يقطعها
  const load = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { load(); if (synth.addEventListener) synth.addEventListener("voiceschanged", load); }

  function pick(lang) {
    if (!voices.length) load();
    const norm = (v) => v.lang.replace("_", "-").toLowerCase();
    const list = voices.filter((v) => norm(v).startsWith(lang === "ar" ? "ar" : "de"));
    if (lang === "ar") return list[0] || null;
    const de = list.filter((v) => norm(v) === "de-de");
    const pool = de.length ? de : list;
    return pool.find((v) => /premium|enhanced|erweitert/i.test(v.name)) || pool.find((v) => /anna|petra|markus|viktor/i.test(v.name)) || pool[0] || null;
  }
  const has = (lang) => !!pick(lang);

  function stop() { current = null; if (synth) synth.cancel(); }

  function speak(text, { lang = "de", rate = 0.95 } = {}) {
    return new Promise((resolve) => {
      if (!synth || !text) return resolve(false);
      stop();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === "ar" ? "ar-SA" : "de-DE";
      const v = pick(lang);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = rate;
      let over = false;
      const end = (ok) => { if (over) return; over = true; clearTimeout(guard); if (current === u) current = null; resolve(ok); };
      const guard = setTimeout(() => end(false), 5000 + text.length * 220); // لو النظام ماردش
      u.onend = () => end(true);
      u.onerror = () => end(false);
      current = u;
      synth.speak(u);
    });
  }

  /* ── التسجيل ── */
  let rec = null;
  const canRecord = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  function micError(e) {
    const n = e && e.name;
    if (n === "NotAllowedError" || n === "SecurityError") return "الميكروفون مرفوض. افتح إعدادات الآيفون، ثم التطبيقات، ثم Safari، ثم الميكروفون، واختار «سماح». وبعدها اقفل ماكس وافتحه تاني. ولحد ما تعملها، تقدر تكتب عادي.";
    if (n === "NotFoundError") return "مش لاقي ميكروفون على الجهاز ده. اكتب بدل ما تتكلم.";
    return "الميكروفون مش شغال دلوقتي. لو فيه مكالمة أو تطبيق تاني بيستخدمه، اقفله وجرب تاني.";
  }

  async function start(onAutoStop) {
    if (!canRecord()) throw new Error("التسجيل مش مدعوم هنا. لازم التطبيق يتفتح من رابط https. اكتب بدل ما تتكلم.");
    if (rec) cancel();
    stop();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { throw new Error(micError(e)); }
    const type = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((t) => MediaRecorder.isTypeSupported(t));
    let mr;
    try { mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); }
    catch (e) { stream.getTracks().forEach((t) => t.stop()); throw new Error(micError(e)); }
    const chunks = [];
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const me = rec = { mr, stream, chunks, timer: setTimeout(() => { if (rec === me && onAutoStop) onAutoStop(); }, 60000) };
    mr.start();
  }
  function release(r) { clearTimeout(r.timer); r.stream.getTracks().forEach((t) => t.stop()); if (rec === r) rec = null; }
  function cancel() { if (!rec) return; const r = rec; try { if (r.mr.state !== "inactive") r.mr.stop(); } catch (e) { /* واقف أصلًا */ } release(r); }

  async function finish() {
    if (!rec) throw new Error("مفيش تسجيل شغال.");
    const r = rec;
    await new Promise((res) => { r.mr.onstop = res; if (r.mr.state === "inactive") res(); else r.mr.stop(); });
    release(r);
    const blob = new Blob(r.chunks, { type: r.mr.mimeType || "audio/mp4" });
    if (blob.size < 200) throw new Error("التسجيل طلع فاضي. دوس وكلّمني، وبعدين دوس تاني.");
    try { return await toWav(blob); }
    catch (e) { throw new Error(e.short ? "التسجيل قصير قوي. اتكلم ثانية على الأقل." : "معرفتش أقرا التسجيل. جرب تاني."); }
  }

  async function toWav(blob) {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    let buf;
    try { buf = await ctx.decodeAudioData(await blob.arrayBuffer()); } finally { ctx.close(); }
    if (buf.duration < 0.4) { const e = new Error("short"); e.short = true; throw e; }
    const off = new OfflineAudioContext(1, Math.ceil(buf.duration * 16000), 16000);
    const src = off.createBufferSource();
    src.buffer = buf; src.connect(off.destination); src.start();
    return encode((await off.startRendering()).getChannelData(0), 16000);
  }
  function encode(f, rate) {
    const v = new DataView(new ArrayBuffer(44 + f.length * 2));
    const w = (o, t) => { for (let i = 0; i < t.length; i++) v.setUint8(o + i, t.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + f.length * 2, true); w(8, "WAVEfmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    w(36, "data"); v.setUint32(40, f.length * 2, true);
    for (let i = 0; i < f.length; i++) { const x = Math.max(-1, Math.min(1, f[i])); v.setInt16(44 + i * 2, x < 0 ? x * 32768 : x * 32767, true); }
    return new Blob([v], { type: "audio/wav" });
  }
  async function base64(blob) {
    const b = new Uint8Array(await blob.arrayBuffer());
    let out = "";
    for (let i = 0; i < b.length; i += 32768) out += String.fromCharCode.apply(null, b.subarray(i, i + 32768));
    return btoa(out);
  }
  let player = null;
  function play(blob) {
    stop();
    if (player) { player.pause(); URL.revokeObjectURL(player.src); }
    player = new Audio(URL.createObjectURL(blob));
    return player.play().catch(() => {});
  }

  /* الشاشة تفضل مفتوحة */
  let lock = null, want = false;
  async function awake(on) {
    want = on;
    try {
      if (on && !lock && navigator.wakeLock) {
        const l = await navigator.wakeLock.request("screen");
        if (!want) { l.release(); return false; }
        lock = l; l.addEventListener("release", () => { if (lock === l) lock = null; });
      } else if (!on && lock) { const l = lock; lock = null; await l.release(); }
    } catch (e) { lock = null; }
    return !!lock;
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && want) awake(true); });

  return { speak, stop, has, start, finish, cancel, canRecord, base64, play, awake, encode, get recording() { return !!rec; } };
})();
