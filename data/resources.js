/* عناوين المنهج كله، ومواقف المحادثة، والمصادر */
"use strict";
window.MAX_PLAN = [
  ["A1", "التعارف والنطق"], ["A1", "الأرقام والسن"], ["A1", "العيلة"], ["A1", "der/die/das والحاجات"],
  ["A1", "الأكل وAkkusativ"], ["A1", "اليوم والوقت والأفعال المنفصلة"], ["A1", "الشغل وnicht/kein"],
  ["A1", "السكن"], ["A1", "المواصلات وDativ"], ["A1", "الصحة والمواعيد وmüssen/können"], ["A1", "الماضي Perfekt"],
  ["A2", "السفر"], ["A2", "الشراء والمقارنة"], ["A2", "weil وdass"], ["A2", "المكاتب والـ Anmeldung"],
  ["A2", "البحث عن سكن وWechselpräpositionen"], ["A2", "wenn والمستقبل"], ["A2", "التقديم على شغل"],
  ["A2", "المقابلة"], ["A2", "الإيميلات الرسمية"],
  ["محاسبة", "الفواتير والمستندات"], ["محاسبة", "القيود: Soll/Haben وSKR03/SKR04"],
  ["محاسبة", "Umsatzsteuer والبنك والمطالبات"], ["محاسبة", "الإقفال الشهري وHGB والميزانية"]
];

// كلمات ليها نفس المعنى: بتتقبل مكان بعض في المراجعة، ومابتظهرش مع بعض في سؤال اختيار
window.MAX_SAME = [
  ["Tschüss", "Auf Wiedersehen"], ["die Zahl", "die Nummer"], ["die Großmutter", "die Oma"], ["der Großvater", "der Opa"],
  ["die Ehefrau", "die Frau"], ["hundert", "einhundert"], ["tausend", "eintausend"]
];
// قريبين من بعض: مابيظهروش مع بعض في سؤال اختيار بس
window.MAX_NEAR = [["Tschüss", "Auf Wiedersehen", "bis bald"], ["wie viel", "wie viele"], ["wohnen", "leben"], ["das Kind", "das Baby"], ["du", "ihr", "Sie"]];

window.MAX_SCENES = [
  { id: "meet", ar: "تعارف", role: "You meet the learner at a party. Small talk: name, origin, city, languages.",
    start: ["Hallo! Ich bin Max. Und wer bist du?", "أهلًا! أنا ماكس. وإنت مين؟"] },
  { id: "market", ar: "سوبرماركت", role: "You are a supermarket employee. Help the learner find things, tell prices, end at the checkout.",
    start: ["Guten Tag! Kann ich Ihnen helfen?", "نهارك سعيد! أقدر أساعدك؟"] },
  { id: "doctor", ar: "دكتور", role: "You are a doctor. Ask what hurts and since when, then give simple advice. This is language practice only, never real medical advice.",
    start: ["Guten Tag! Was fehlt Ihnen?", "نهارك سعيد! بتشتكي من إيه؟"] },
  { id: "flat", ar: "سكن", role: "You are a landlord showing a flat. Talk about rooms, rent and deposit, and ask the learner about job and move-in date.",
    start: ["Hallo! Das ist die Wohnung. Haben Sie Fragen?", "أهلًا! دي الشقة. عندك أسئلة؟"] },
  { id: "embassy", ar: "سفارة", role: "You are a visa officer at the German embassy. Ask politely about purpose of travel, job, documents. Language practice only, not real visa advice.",
    start: ["Guten Morgen! Warum möchten Sie nach Deutschland?", "صباح الخير! ليه عايز تسافر ألمانيا؟"] },
  { id: "interview", ar: "مقابلة شغل محاسب", role: "You interview the learner for an accountant job in Germany. Ask about experience, software, strengths, German level.",
    start: ["Guten Tag! Erzählen Sie bitte etwas über sich.", "نهارك سعيد! احكيلي شوية عن نفسك."] },
  { id: "firstday", ar: "أول يوم شغل", role: "You are a colleague in the accounting department on the learner's first day. Introduce the team, the office and the tasks.",
    start: ["Herzlich willkommen! Ich bin Max aus der Buchhaltung. Wie heißt du?", "أهلًا وسهلًا! أنا ماكس من الحسابات. اسمك إيه؟"] }
];

window.MAX_LINKS = [
  { level: "A1", items: [
    ["Nicos Weg A1 من DW", "مسلسل تعليمي مجاني، حلقات قصيرة مع تمارين", "https://learngerman.dw.com/en/nicos-weg/c-36519789"],
    ["Super Easy German", "كلام شارع بطيء مع ترجمة على الشاشة", "https://www.youtube.com/playlist?list=PLk1fjOl39-53GxQIn1Hxdouokf0J0SDpl"]
  ] },
  { level: "A2", items: [
    ["Nicos Weg A2 من DW", "نكمل مع نيكو بعد A1", "https://learngerman.dw.com/en/nicos-weg/c-36519797"],
    ["Easy German", "مقابلات حقيقية في الشارع", "https://www.youtube.com/@EasyGerman"]
  ] },
  { level: "كل المستويات", items: [
    ["تدريب امتحانات Goethe-Institut", "نماذج رسمية من A1 لـ C2", "https://www.goethe.de/ins/de/de/prf/exc.html"],
    ["موقع Easy German", "بودكاست وفيديوهات", "https://www.easygerman.org/"]
  ] }
];
