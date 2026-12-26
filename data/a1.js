/* محتوى مستوى A1.
   شكل الكلمة: [الأداة, الألماني, الجمع أو ملاحظة, المعنى, مثال, ترجمة المثال]
   أي نص بين {قوسين} في الشرح العربي بيتعرض كألماني. */
"use strict";
window.MAX_UNITS = window.MAX_UNITS || [];

/* ───────────── الوحدة 1 ───────────── */
MAX_UNITS.push({
  n: 1, level: "A1", ar: "التعارف والنطق", de: "Hallo! Ich heiße …",
  pron: [
    ["ä", "زي e مفتوحة", "Ägypten"],
    ["ö", "قول e وشفايفك مضمومة كأنك بتقول o", "hören"],
    ["ü", "قول «إي» وشفايفك مضمومة كأنك بتقول «أو»", "tschüss"],
    ["ß", "سين عادية، مش B", "heißen"],
    ["ch", "بعد i و e: زي ش خفيفة من قدام. بعد a و o و u: خ", "ich"],
    ["sch", "ش", "schön"],
    ["st / sp", "في أول الكلمة: شت / شپ", "sprechen"],
    ["ei", "آي", "heißen"],
    ["ie", "إي طويلة", "Wien"],
    ["eu / äu", "أوي", "Deutsch"],
    ["w", "زي v الإنجليزي", "wohnen"],
    ["v", "غالبًا ف", "vier"],
    ["z", "تس", "zehn"],
    ["j", "ي", "ja"]
  ],
  words: [
    ["", "Hallo", "", "أهلًا", "Hallo, Anna!", "أهلًا يا أنّا!"],
    ["", "Guten Morgen", "لحد حوالي 10 أو 11 الصبح", "صباح الخير", "Guten Morgen, Frau Weber!", "صباح الخير يا مدام فيبر!"],
    ["", "Guten Tag", "التحية الرسمية بالنهار", "نهارك سعيد", "Guten Tag, Herr Müller!", "نهارك سعيد يا أستاذ مولر!"],
    ["", "Guten Abend", "", "مساء الخير", "Guten Abend, Anna!", "مساء الخير يا أنّا!"],
    ["", "Gute Nacht", "قبل النوم بس", "تصبح على خير", "Gute Nacht, bis morgen!", "تصبح على خير، أشوفك بكرة!"],
    ["", "Auf Wiedersehen", "رسمي", "مع السلامة", "Auf Wiedersehen, Herr Müller!", "مع السلامة يا أستاذ مولر!"],
    ["", "Tschüss", "مع الصحاب", "سلام", "Tschüss, Anna!", "سلام يا أنّا!"],
    ["", "bis bald", "", "أشوفك قريب", "Tschüss, bis bald!", "سلام، أشوفك قريب!"],
    ["", "bitte", "", "من فضلك / العفو", "Wie bitte?", "نعم؟ (بتقول إيه؟)"],
    ["", "danke", "", "شكرًا", "Danke, gut!", "كويس، شكرًا!"],
    ["", "ja", "", "أيوه", "Ja, ich lerne Deutsch.", "أيوه، أنا بتعلم ألماني."],
    ["", "nein", "", "لأ", "Nein, ich heiße Karim.", "لأ، أنا اسمي كريم."],
    ["die", "Entschuldigung", "die Entschuldigungen", "اعتذار / لو سمحت، آسف", "Entschuldigung, wie heißen Sie?", "لو سمحت، اسم حضرتك إيه؟"],
    ["", "ich", "", "أنا", "Ich heiße Karim.", "أنا اسمي كريم."],
    ["", "du", "لحد تعرفه", "إنت / إنتي", "Wie heißt du?", "اسمك إيه؟"],
    ["", "er", "", "هو", "Er heißt Max.", "هو اسمه ماكس."],
    ["", "sie", "حرف صغير", "هي / هم", "Sie heißt Anna.", "هي اسمها أنّا."],
    ["", "wir", "", "إحنا", "Wir lernen Deutsch.", "إحنا بنتعلم ألماني."],
    ["", "ihr", "لأكتر من واحد تعرفهم", "إنتو", "Woher kommt ihr?", "إنتو منين؟"],
    ["", "Sie", "حرف كبير دايمًا", "حضرتك / حضراتكم", "Woher kommen Sie?", "حضرتك منين؟"],
    ["", "wie", "", "إزاي", "Wie geht es Ihnen?", "حضرتك عامل إيه؟"],
    ["", "wer", "", "مين", "Wer ist das?", "مين ده؟"],
    ["", "was", "", "إيه", "Was ist das?", "إيه ده؟"],
    ["", "wo", "", "فين", "Wo wohnst du?", "ساكن فين؟"],
    ["", "woher", "", "منين", "Woher kommst du?", "إنت منين؟"],
    ["", "heißen", "er heißt", "اسمه يكون", "Ich heiße Max.", "أنا اسمي ماكس."],
    ["", "sein", "ich bin, er ist", "يكون (am/is/are)", "Ich bin Karim.", "أنا كريم."],
    ["", "kommen", "er kommt", "ييجي", "Ich komme aus Ägypten.", "أنا من مصر."],
    ["", "wohnen", "er wohnt", "يسكن", "Ich wohne in Kairo.", "أنا ساكن في القاهرة."],
    ["", "sprechen", "er spricht", "يتكلم", "Ich spreche Arabisch.", "أنا بتكلم عربي."],
    ["", "lernen", "er lernt", "يتعلم", "Ich lerne Deutsch.", "أنا بتعلم ألماني."],
    ["der", "Name", "die Namen", "اسم", "Mein Name ist Karim.", "اسمي كريم."],
    ["die", "Frau", "die Frauen", "ست / مدام", "Das ist Frau Weber.", "دي مدام فيبر."],
    ["der", "Herr", "die Herren", "أستاذ / سيد", "Das ist Herr Müller.", "ده الأستاذ مولر."],
    ["das", "Land", "die Länder", "بلد (دولة)", "Das Land heißt Deutschland.", "البلد اسمها ألمانيا."],
    ["die", "Stadt", "die Städte", "مدينة", "Die Stadt heißt Berlin.", "المدينة اسمها برلين."],
    ["die", "Sprache", "die Sprachen", "لغة", "Die Sprache ist schön.", "اللغة جميلة."],
    ["", "Ägypten", "من غير أداة", "مصر", "Kairo ist in Ägypten.", "القاهرة في مصر."],
    ["", "Deutschland", "من غير أداة", "ألمانيا", "Berlin ist in Deutschland.", "برلين في ألمانيا."],
    ["", "Deutsch", "اللغة", "ألماني", "Sprechen Sie Deutsch?", "حضرتك بتتكلم ألماني؟"],
    ["", "Arabisch", "اللغة", "عربي", "Er spricht Arabisch.", "هو بيتكلم عربي."],
    ["", "aus", "", "من (الأصل)", "Sie kommt aus Berlin.", "هي من برلين."],
    ["", "in", "", "في", "Wir wohnen in Kairo.", "إحنا ساكنين في القاهرة."],
    ["", "gut", "", "كويس", "Sehr gut!", "كويس جدًا!"],
    ["", "auch", "", "كمان / برضه", "Ich lerne auch Deutsch.", "أنا كمان بتعلم ألماني."]
  ],
  rules: [
    {
      t: "تصريف الفعل في المضارع",
      p: [
        "الفعل الألماني آخره {en} في القاموس: {kommen}. شيل {en} وحط نهاية على حسب مين اللي بيعمل الفعل.",
        "العربي بيغيّر أول الفعل: أسكن، تسكن، يسكن. الألماني بيغيّر آخره. وعكس العربي، لازم تقول الضمير: {Ich wohne}، مش {wohne} لوحدها.",
        "{sein} شاذ ولازم يتحفظ، زي am / is / are. و{sprechen} حرفه بيتغير مع du و er: {du sprichst, er spricht}.",
        "{heißen}: مع du بتبقى {du heißt} من غير s زيادة، لأن الـ ß أصلًا صوتها سين."
      ],
      table: [
        ["", "kommen", "heißen", "sprechen", "sein"],
        ["ich", "komme", "heiße", "spreche", "bin"],
        ["du", "kommst", "heißt", "sprichst", "bist"],
        ["er / sie", "kommt", "heißt", "spricht", "ist"],
        ["wir", "kommen", "heißen", "sprechen", "sind"],
        ["ihr", "kommt", "heißt", "sprecht", "seid"],
        ["sie / Sie", "kommen", "heißen", "sprechen", "sind"]
      ]
    },
    {
      t: "مكان الفعل: رقم 2 في الجملة",
      p: [
        "في الجملة العادية الفعل دايمًا تاني حاجة: {Ich komme aus Ägypten.}",
        "في السؤال بكلمة استفهام برضه تاني حاجة: {Woher kommst du?} يعني كلمة السؤال، وبعدها الفعل، وبعده الشخص.",
        "في سؤال «هل» الفعل بيبقى أول حاجة: {Kommst du aus Ägypten?} مفيش كلمة زي do في الإنجليزي. Do you speak German? بقت {Sprichst du Deutsch?}",
        "حاجة مهمة: {Sie} بحرف كبير يعني حضرتك، وفعلها زي {wir}: {Woher kommen Sie?}"
      ],
      table: [
        ["1", "2", "3", "4"],
        ["Ich", "wohne", "in Kairo.", ""],
        ["Wo", "wohnst", "du?", ""],
        ["Wohnst", "du", "in Kairo?", ""]
      ]
    }
  ],
  dialog: {
    ar: "أنّا وكريم بيتعرفوا في كورس ألماني",
    lines: [
      ["Anna", "Hallo! Ich heiße Anna. Wie heißt du?", "أهلًا! أنا اسمي أنّا. إنت اسمك إيه؟"],
      ["Karim", "Hallo, Anna! Ich heiße Karim.", "أهلًا يا أنّا! أنا اسمي كريم."],
      ["Anna", "Woher kommst du, Karim?", "إنت منين يا كريم؟"],
      ["Karim", "Ich komme aus Ägypten, aus Kairo. Und du?", "أنا من مصر، من القاهرة. وإنتي؟"],
      ["Anna", "Ich komme aus Deutschland. Ich wohne in Berlin.", "أنا من ألمانيا. ساكنة في برلين."],
      ["Karim", "Sprichst du Arabisch?", "بتتكلمي عربي؟"],
      ["Anna", "Nein, ich spreche Deutsch und Englisch. Du sprichst gut Deutsch!", "لأ، بتكلم ألماني وإنجليزي. إنت بتتكلم ألماني كويس!"],
      ["Karim", "Danke! Ich lerne Deutsch. Bis bald, Anna!", "شكرًا! أنا بتعلم ألماني. أشوفك قريب يا أنّا!"]
    ],
    q: [
      { t: "mc", tag: "listen", src: "Ich komme aus Ägypten, aus Kairo. Und du?", q: "كريم منين؟", opts: ["Aus Ägypten", "Aus Deutschland", "Aus Berlin"], a: 0, why: "قال: {Ich komme aus Ägypten, aus Kairo.}" },
      { t: "mc", tag: "listen", src: "Ich komme aus Deutschland. Ich wohne in Berlin.", q: "أنّا ساكنة فين؟", opts: ["In Kairo", "In Berlin", "In Wien"], a: 1, why: "قالت: {Ich wohne in Berlin.}" },
      { t: "mc", tag: "listen", src: "Nein, ich spreche Deutsch und Englisch. Du sprichst gut Deutsch!", q: "أنّا بتتكلم عربي؟", opts: ["Ja", "Nein"], a: 1, why: "قالت: {Nein, ich spreche Deutsch und Englisch.}" }
    ]
  },
  sents: [
    ["Guten Tag, ich heiße Karim.", "نهارك سعيد، أنا اسمي كريم."],
    ["Wie heißen Sie?", "اسم حضرتك إيه؟"],
    ["Woher kommst du?", "إنت منين؟"],
    ["Ich komme aus Ägypten.", "أنا من مصر.", ["Aus Ägypten komme ich."]],
    ["Ich wohne in Kairo.", "أنا ساكن في القاهرة.", ["In Kairo wohne ich."]],
    ["Sprechen Sie Deutsch?", "حضرتك بتتكلم ألماني؟"],
    ["Ich spreche Arabisch und Englisch.", "أنا بتكلم عربي وإنجليزي.", ["Ich spreche Englisch und Arabisch."]],
    ["Er kommt aus Deutschland.", "هو من ألمانيا.", ["Aus Deutschland kommt er."]],
    ["Wir lernen Deutsch.", "إحنا بنتعلم ألماني.", ["Deutsch lernen wir."]],
    ["Entschuldigung, wer ist das?", "لو سمحت، مين ده؟"]
  ],
  ex: [
    { r: 0, t: "mc", q: "Ich ___ Karim.", opts: ["heiße", "heißt", "heißen"], a: 0, why: "مع {ich} النهاية {e}." },
    { r: 0, t: "mc", q: "Woher ___ du?", opts: ["komme", "kommst", "kommt"], a: 1, why: "مع {du} النهاية {st}." },
    { r: 0, t: "gap", q: "Er ___ aus Berlin.", hint: "kommen", ar: "هو من برلين.", a: ["kommt"], why: "مع {er} النهاية {t}." },
    { r: 0, t: "gap", q: "Wir ___ in Kairo.", hint: "wohnen", ar: "إحنا ساكنين في القاهرة.", a: ["wohnen"], why: "مع {wir} الفعل زي القاموس." },
    { r: 1, t: "gap", q: "___ du Deutsch?", hint: "sprechen", ar: "بتتكلم ألماني؟", a: ["Sprichst"], why: "{sprechen} بتتغير مع du: {du sprichst}. والفعل أول السؤال فبيبدأ بحرف كبير." },
    { r: 1, t: "order", words: ["komme", "Ägypten", "ich", "aus"], a: "Ich komme aus Ägypten.", alt: ["Aus Ägypten komme ich."], ar: "أنا من مصر.", why: "الفعل رقم 2." },
    { r: 1, t: "order", words: ["Sie", "wohnen", "wo"], a: "Wo wohnen Sie?", ar: "حضرتك ساكن فين؟", why: "كلمة السؤال، ثم الفعل، ثم الشخص." },
    { r: 1, t: "order", words: ["Deutsch", "Sie", "sprechen"], a: "Sprechen Sie Deutsch?", ar: "حضرتك بتتكلم ألماني؟", why: "سؤال «هل» بيبدأ بالفعل." },
    { t: "tr", ar: "أنا بتعلم ألماني.", a: ["Ich lerne Deutsch."], why: "{lernen} مع {ich} بتبقى {lerne}، و{Deutsch} بحرف كبير." },
    { t: "tr", ar: "هي اسمها أنّا.", a: ["Sie heißt Anna.", "Ihr Name ist Anna."], why: "{sie} يعني هي، والفعل ياخد {t}." },
    { t: "dict", de: "Ich wohne in Berlin.", ar: "أنا ساكن في برلين." },
    { t: "speak", de: "Guten Tag, ich komme aus Ägypten.", ar: "نهارك سعيد، أنا من مصر." }
  ],
  exam: [
    { t: "mc", q: "Wie ___ Sie?", opts: ["heißt", "heiße", "heißen"], a: 2, why: "{Sie} (حضرتك) فعلها زي القاموس: {heißen}." },
    { t: "mc", q: "Ich ___ Max.", opts: ["bist", "bin", "ist"], a: 1, why: "{sein} مع {ich} بتبقى {bin}." },
    { t: "mc", q: "عايز تسأل زميلك الجديد منين. تقول إيه؟", opts: ["Wo wohnst du?", "Woher kommst du?", "Wer ist das?"], a: 1, why: "{woher} يعني منين، و{wo} يعني فين." },
    { t: "gap", q: "Sie (هي) ___ Arabisch.", hint: "sprechen", ar: "هي بتتكلم عربي.", a: ["spricht"], why: "{er / sie spricht}: الـ e بتبقى i." },
    { t: "gap", q: "Ihr ___ in Kairo.", hint: "wohnen", ar: "إنتو ساكنين في القاهرة.", a: ["wohnt"], why: "مع {ihr} النهاية {t}." },
    { t: "order", words: ["du", "heißt", "wie"], a: "Wie heißt du?", ar: "اسمك إيه؟", why: "كلمة السؤال، ثم الفعل، ثم الشخص." },
    { t: "order", words: ["auch", "lerne", "Deutsch", "ich"], a: "Ich lerne auch Deutsch.", alt: ["Auch ich lerne Deutsch.", "Deutsch lerne ich auch."], ar: "أنا كمان بتعلم ألماني.", why: "الفعل رقم 2، و{auch} بعده." },
    { t: "tr", ar: "حضرتك منين؟", a: ["Woher kommen Sie?", "Woher sind Sie?"], why: "للاحترام بنستخدم {Sie} بحرف كبير." },
    { t: "tr", ar: "أنا ساكن في القاهرة.", a: ["Ich wohne in Kairo.", "Ich lebe in Kairo."], why: "{wohnen} مع {ich} بتبقى {wohne}." },
    { t: "mc", tag: "listen", audio: "Guten Abend! Ich heiße Lena und ich komme aus Wien.", q: "اسمع: لينا منين؟", opts: ["Aus Berlin", "Aus Wien", "Aus Kairo"], a: 1, why: "قالت: {ich komme aus Wien}." }
  ],
  write: {
    ar: "عرّف نفسك في 4 جمل: اسمك (أو أي اسم)، ومنين، وساكن فين، وبتتكلم لغات إيه.",
    tips: ["كل جملة تبدأ بحرف كبير", "الفعل رقم 2", "أسماء البلاد واللغات بحرف كبير"],
    model: "Hallo! Ich heiße Karim. Ich komme aus Ägypten. Ich wohne in Kairo. Ich spreche Arabisch und Englisch und ich lerne Deutsch."
  },
  speak: {
    ar: "أول يوم في كورس الألماني، وماكس قاعد جنبك. سلّم عليه وعرّفه بنفسك واسأله هو منين.",
    role: "You sit next to the learner on the first day of a German course. Greet, ask name, origin, city and languages, one question at a time.",
    start: ["Hallo! Ich heiße Max. Wie heißt du?", "أهلًا! أنا اسمي ماكس. إنت اسمك إيه؟"]
  }
});

/* ───────────── الوحدة 2 ───────────── */
MAX_UNITS.push({
  n: 2, level: "A1", ar: "الأرقام والسن", de: "Wie alt bist du?",
  words: [
    ["", "null", "", "0 (صفر)", "Meine Nummer ist null eins.", "رقمي صفر واحد."],
    ["", "eins", "", "1 (واحد)", "Eins und eins ist zwei.", "واحد وواحد يساوي اتنين."],
    ["", "zwei", "", "2 (اتنين)", "Ich habe zwei Telefonnummern.", "أنا عندي رقمين تليفون."],
    ["", "drei", "", "3 (تلاتة)", "Das kostet drei Euro.", "ده بتلاتة يورو."],
    ["", "vier", "الـ v بتتنطق ف", "4 (أربعة)", "Das kostet vier Euro.", "ده بأربعة يورو."],
    ["", "fünf", "", "5 (خمسة)", "Das kostet fünf Euro.", "ده بخمسة يورو."],
    ["", "sechs", "بتتنطق زكس", "6 (ستة)", "Das Kind ist sechs Jahre alt.", "الطفل عنده 6 سنين."],
    ["", "sieben", "", "7 (سبعة)", "Das kostet sieben Euro.", "ده بسبعة يورو."],
    ["", "acht", "", "8 (تمانية)", "Er ist acht Jahre alt.", "هو عنده 8 سنين."],
    ["", "neun", "", "9 (تسعة)", "Sie ist neun Jahre alt.", "هي عندها 9 سنين."],
    ["", "zehn", "", "10 (عشرة)", "Das kostet zehn Euro.", "ده بعشرة يورو."],
    ["", "elf", "", "11 (حداشر)", "Er ist elf Jahre alt.", "هو عنده 11 سنة."],
    ["", "zwölf", "", "12 (اتناشر)", "Das kostet zwölf Euro.", "ده باتناشر يورو."],
    ["", "dreizehn", "", "13 (تلتاشر)", "Sie ist dreizehn Jahre alt.", "هي عندها 13 سنة."],
    ["", "vierzehn", "", "14 (أربعتاشر)", "Er ist vierzehn Jahre alt.", "هو عنده 14 سنة."],
    ["", "fünfzehn", "", "15 (خمستاشر)", "Das kostet fünfzehn Euro.", "ده بخمستاشر يورو."],
    ["", "sechzehn", "من غير s في النص", "16 (ستاشر)", "Sie ist sechzehn Jahre alt.", "هي عندها 16 سنة."],
    ["", "siebzehn", "من غير en في النص", "17 (سبعتاشر)", "Er ist siebzehn Jahre alt.", "هو عنده 17 سنة."],
    ["", "achtzehn", "", "18 (تمنتاشر)", "Ich bin achtzehn Jahre alt.", "أنا عندي 18 سنة."],
    ["", "neunzehn", "", "19 (تسعتاشر)", "Sie ist neunzehn Jahre alt.", "هي عندها 19 سنة."],
    ["", "zwanzig", "", "20 (عشرين)", "Das kostet zwanzig Euro.", "ده بعشرين يورو."],
    ["", "einundzwanzig", "ein من غير s", "21 (واحد وعشرين)", "Er ist einundzwanzig Jahre alt.", "هو عنده 21 سنة."],
    ["", "dreißig", "بـ ß مش z", "30 (تلاتين)", "Ich bin dreißig Jahre alt.", "أنا عندي 30 سنة."],
    ["", "vierzig", "", "40 (أربعين)", "Sie ist vierzig Jahre alt.", "هي عندها 40 سنة."],
    ["", "fünfzig", "", "50 (خمسين)", "Das kostet fünfzig Euro.", "ده بخمسين يورو."],
    ["", "sechzig", "من غير s في النص", "60 (ستين)", "Er ist sechzig Jahre alt.", "هو عنده 60 سنة."],
    ["", "siebzig", "من غير en في النص", "70 (سبعين)", "Sie ist siebzig Jahre alt.", "هي عندها 70 سنة."],
    ["", "achtzig", "", "80 (تمانين)", "Das kostet achtzig Euro.", "ده بتمانين يورو."],
    ["", "neunzig", "", "90 (تسعين)", "Er ist neunzig Jahre alt.", "هو عنده 90 سنة."],
    ["", "hundert", "", "100 (مية)", "Das kostet hundert Euro.", "ده بمية يورو."],
    ["", "tausend", "", "1000 (ألف)", "Das kostet tausend Euro.", "ده بألف يورو."],
    ["das", "Jahr", "die Jahre", "سنة", "Das Jahr hat zwölf Monate.", "السنة فيها 12 شهر."],
    ["", "alt", "", "كبير في السن / قديم", "Wie alt bist du?", "عندك كام سنة؟"],
    ["", "jung", "", "صغير في السن", "Du bist jung.", "إنت صغير في السن."],
    ["die", "Zahl", "die Zahlen", "رقم / عدد", "Die Zahl ist zwanzig.", "الرقم عشرين."],
    ["die", "Nummer", "die Nummern", "نمرة", "Die Nummer ist fünf.", "النمرة خمسة."],
    ["die", "Telefonnummer", "die Telefonnummern", "رقم تليفون", "Wie ist deine Telefonnummer?", "رقم تليفونك كام؟"],
    ["die", "Adresse", "die Adressen", "عنوان", "Wie ist Ihre Adresse?", "عنوان حضرتك إيه؟"],
    ["die", "Straße", "die Straßen", "شارع", "Die Straße heißt Gartenstraße.", "الشارع اسمه جارتن شتراسه."],
    ["die", "Postleitzahl", "die Postleitzahlen", "الرقم البريدي", "Wie ist die Postleitzahl?", "الرقم البريدي كام؟"],
    ["der", "Geburtstag", "die Geburtstage", "عيد ميلاد", "Ich habe heute Geburtstag.", "النهارده عيد ميلادي."],
    ["der", "Euro", "die Euros (بعد الرقم: Euro)", "يورو", "Das kostet zwei Euro.", "ده باتنين يورو."],
    ["", "haben", "er hat", "يملك / عنده", "Ich habe eine Frage.", "عندي سؤال."],
    ["", "kosten", "es kostet", "يكلّف", "Was kostet das?", "ده بكام؟"],
    ["", "wie viel", "للكمية والسعر", "كام / قد إيه", "Wie viel kostet das?", "ده بكام؟"],
    ["", "wie viele", "لحاجات بتتعد", "كام (عدد)", "Wie viele Zahlen sind das?", "دول كام رقم؟"]
  ],
  rules: [
    {
      t: "الأرقام من 21 لـ 99: زي العربي بالظبط",
      p: [
        "خبر حلو: الألماني بيقول الآحاد الأول زي ما إحنا بنقول «خمسة وعشرين»: {fünfundzwanzig} يعني {fünf + und + zwanzig}، وكله كلمة واحدة. الإنجليزي بيقول العكس: twenty-five.",
        "خد بالك من {eins}: جوه الرقم بتبقى {ein}: {einundzwanzig}. بس في آخر الرقم بترجع {eins}: {hunderteins}.",
        "الشواذ: {sechzehn} و{sechzig} من غير s في النص، و{siebzehn} و{siebzig} من غير en، و{dreißig} بـ ß مش z.",
        "نصيحة محاسبين: لما حد يمليك رقم، اكتبه بعد ما تسمعه كله. {vierundsechzig} هي 64 مش 46."
      ],
      table: [
        ["21", "einundzwanzig"],
        ["35", "fünfunddreißig"],
        ["48", "achtundvierzig"],
        ["64", "vierundsechzig"],
        ["77", "siebenundsiebzig"],
        ["99", "neunundneunzig"],
        ["100", "hundert"],
        ["250", "zweihundertfünfzig"]
      ]
    },
    {
      t: "haben، والسن بيتقال بـ sein",
      p: [
        "{haben} يعني «عنده». حرف الـ b بيختفي مع du و er: {du hast, er hat}.",
        "غلطة كل العرب: إحنا بنقول «عندي 30 سنة»، فبيطلع {Ich habe 30 Jahre}. ده غلط! السن في الألماني بـ {sein} زي الإنجليزي: {Ich bin dreißig Jahre alt.} يعني I am 30 years old.",
        "ينفع تختصر: {Ich bin dreißig.}",
        "للسؤال: {Wie alt bist du?} لصاحبك، و{Wie alt sind Sie?} لحد رسمي."
      ],
      table: [
        ["", "haben", "sein"],
        ["ich", "habe", "bin"],
        ["du", "hast", "bist"],
        ["er / sie", "hat", "ist"],
        ["wir", "haben", "sind"],
        ["ihr", "habt", "seid"],
        ["sie / Sie", "haben", "sind"]
      ]
    }
  ],
  dialog: {
    ar: "كريم بيسجل بياناته عند مدام فيبر في الكورس",
    lines: [
      ["Frau Weber", "Guten Tag! Wie ist Ihr Name, bitte?", "نهارك سعيد! اسم حضرتك إيه من فضلك؟"],
      ["Karim", "Guten Tag! Mein Name ist Karim Hassan.", "نهارك سعيد! اسمي كريم حسن."],
      ["Frau Weber", "Wie alt sind Sie, Herr Hassan?", "عند حضرتك كام سنة يا أستاذ حسن؟"],
      ["Karim", "Ich bin dreißig Jahre alt.", "عندي 30 سنة."],
      ["Frau Weber", "Und wie ist Ihre Telefonnummer?", "ورقم تليفون حضرتك كام؟"],
      ["Karim", "Meine Telefonnummer ist null eins sieben, zwei vier acht drei fünf.", "رقم تليفوني 017 24835."],
      ["Frau Weber", "Danke. Und wie ist Ihre Adresse?", "شكرًا. وعنوان حضرتك إيه؟"],
      ["Karim", "Gartenstraße zwölf. Die Postleitzahl ist eins null eins eins fünf.", "جارتن شتراسه 12. والرقم البريدي 10115."]
    ],
    q: [
      { t: "mc", tag: "listen", src: "Ich bin dreißig Jahre alt.", q: "كريم عنده كام سنة؟", opts: ["13", "30", "33"], a: 1, why: "قال {dreißig}. خد بالك: {dreizehn} هي 13." },
      { t: "mc", tag: "listen", src: "Gartenstraße zwölf. Die Postleitzahl ist eins null eins eins fünf.", q: "رقم البيت في العنوان كام؟", opts: ["2", "12", "20"], a: 1, why: "قال {Gartenstraße zwölf}." },
      { t: "mc", tag: "listen", src: "Gartenstraße zwölf. Die Postleitzahl ist eins null eins eins fünf.", q: "الرقم البريدي كام؟", opts: ["10115", "10151", "11015"], a: 0, why: "{eins null eins eins fünf}." }
    ]
  },
  sents: [
    ["Wie alt bist du?", "عندك كام سنة؟"],
    ["Ich bin dreißig Jahre alt.", "أنا عندي 30 سنة."],
    ["Er ist fünfundzwanzig Jahre alt.", "هو عنده 25 سنة."],
    ["Wie ist Ihre Telefonnummer?", "رقم تليفون حضرتك كام؟"],
    ["Meine Adresse ist Gartenstraße zwölf.", "عنواني جارتن شتراسه 12.", ["Gartenstraße zwölf ist meine Adresse."]],
    ["Was kostet das?", "ده بكام؟"],
    ["Das kostet achtundvierzig Euro.", "ده بـ 48 يورو."],
    ["Ich habe heute Geburtstag.", "النهارده عيد ميلادي.", ["Heute habe ich Geburtstag."]],
    ["Hast du eine Frage?", "عندك سؤال؟"],
    ["Sie hat zwei Telefonnummern.", "هي عندها رقمين تليفون.", ["Zwei Telefonnummern hat sie."]]
  ],
  ex: [
    { r: 0, t: "mc", q: "46 بالألماني:", opts: ["vierundsechzig", "sechsundvierzig", "sechzigvier"], a: 1, why: "الآحاد الأول: {sechs + und + vierzig}." },
    { r: 1, t: "mc", q: "Ich ___ dreißig Jahre alt.", opts: ["habe", "bin", "ist"], a: 1, why: "السن بـ {sein} مش {haben}." },
    { r: 1, t: "gap", q: "Er ___ heute Geburtstag.", hint: "haben", ar: "النهارده عيد ميلاده.", a: ["hat"], why: "{er hat}: الـ b بتختفي." },
    { r: 1, t: "gap", q: "___ du eine Frage?", hint: "haben", ar: "عندك سؤال؟", a: ["Hast"], why: "{du hast}، والفعل أول السؤال." },
    { r: 1, t: "gap", q: "Wie ___ sind Sie?", ar: "عند حضرتك كام سنة؟", a: ["alt"], why: "{Wie alt} زي how old." },
    { r: 0, t: "gap", q: "17 = ___", ar: "اكتب الرقم بالحروف.", a: ["siebzehn"], why: "{sieben} بتفقد الـ {en}: {siebzehn}." },
    { t: "order", words: ["ist", "Ihre", "wie", "Adresse"], a: "Wie ist Ihre Adresse?", ar: "عنوان حضرتك إيه؟", why: "كلمة السؤال، ثم الفعل." },
    { t: "order", words: ["Jahre", "zwanzig", "sie", "alt", "ist"], a: "Sie ist zwanzig Jahre alt.", ar: "هي عندها 20 سنة.", why: "الشخص، ثم {ist}، ثم الرقم، ثم {Jahre alt}." },
    { t: "tr", ar: "ده بكام؟", a: ["Was kostet das?", "Wie viel kostet das?", "Wieviel kostet das?"], why: "{kosten} مع {das} تاخد {t}." },
    { t: "tr", ar: "عندي سؤال.", a: ["Ich habe eine Frage."], why: "هنا «عندي» يعني أملك، فبنستخدم {haben}." },
    { r: 0, t: "dict", de: "Das kostet fünfunddreißig Euro.", ar: "ده بـ 35 يورو." },
    { t: "speak", de: "Meine Telefonnummer ist null eins sieben.", ar: "رقم تليفوني 017." },
    { r: 0, t: "gap", q: "64 = ___", ar: "اكتب الرقم بالحروف.", a: ["vierundsechzig"], why: "الآحاد الأول: {vier + und + sechzig}، و{sechzig} من غير s." }
  ],
  exam: [
    { t: "mc", tag: "listen", audio: "vierundsechzig", q: "اسمع: الرقم كام؟", opts: ["46", "64", "60"], a: 1, why: "{vier + und + sechzig} يعني 64." },
    { t: "mc", tag: "listen", audio: "Das kostet siebzehn Euro.", q: "اسمع: السعر كام؟", opts: ["70 يورو", "7 يورو", "17 يورو"], a: 2, why: "{siebzehn} هي 17، و{siebzig} هي 70." },
    { t: "mc", q: "Wir ___ zwei Fragen.", opts: ["haben", "hat", "sind"], a: 0, why: "{wir haben}." },
    { t: "mc", q: "عايز تسأل حد رسمي عن سنه:", opts: ["Wie alt bist du?", "Wie alt sind Sie?", "Wie alt haben Sie?"], a: 1, why: "{Sie} للرسمي، والسن بـ {sein}." },
    { t: "gap", q: "21 = ___", ar: "اكتب الرقم بالحروف.", a: ["einundzwanzig"], why: "{ein} من غير s." },
    { t: "gap", q: "30 = ___", ar: "اكتب الرقم بالحروف.", a: ["dreißig"], why: "{dreißig} بـ ß مش z." },
    { t: "gap", q: "Ihr ___ eine Adresse.", hint: "haben", ar: "إنتو عندكم عنوان.", a: ["habt"], why: "{ihr habt}." },
    { t: "order", words: ["ist", "Telefonnummer", "wie", "deine"], a: "Wie ist deine Telefonnummer?", ar: "رقم تليفونك كام؟", why: "كلمة السؤال، ثم الفعل." },
    { t: "tr", ar: "أنا عندي 30 سنة. (اكتب الرقم بالحروف)", a: ["Ich bin dreißig Jahre alt.", "Ich bin dreißig."], why: "السن بـ {sein}: {Ich bin}." },
    { t: "tr", ar: "عندك كام سنة؟ (لصاحبك)", a: ["Wie alt bist du?"], why: "{Wie alt} ثم {bist du}." }
  ],
  write: {
    ar: "اكتب بيانات شخصية من خيالك في 4 جمل: الاسم، والسن، ورقم تليفون، وعنوان. اكتب الأرقام بالحروف، وبلاش بياناتك الحقيقية.",
    tips: ["السن بـ {sein}", "الآحاد قبل العشرات، وكله كلمة واحدة", "الأرقام بحرف صغير"],
    model: "Mein Name ist Lena Fischer. Ich bin fünfundzwanzig Jahre alt. Meine Telefonnummer ist null drei null, vier fünf sechs. Meine Adresse ist Gartenstraße acht."
  },
  speak: {
    ar: "إنت في مكتب التسجيل، وماكس هو الموظف. هيسألك عن الاسم والسن والتليفون والعنوان. استخدم بيانات من خيالك.",
    role: "You are a friendly registration clerk. Use formal Sie. Ask for name, age, phone number and address, one question at a time. Tell the learner to use invented data if he hesitates.",
    start: ["Guten Tag! Wie ist Ihr Name, bitte?", "نهارك سعيد! اسم حضرتك إيه من فضلك؟"]
  }
});

/* ───────────── الوحدة 3 ───────────── */
MAX_UNITS.push({
  n: 3, level: "A1", ar: "العيلة", de: "Meine Familie",
  words: [
    ["die", "Familie", "die Familien", "عيلة", "Meine Familie ist groß.", "عيلتي كبيرة."],
    ["der", "Vater", "die Väter", "أب", "Mein Vater heißt Hassan.", "أبويا اسمه حسن."],
    ["die", "Mutter", "die Mütter", "أم", "Meine Mutter ist Lehrerin.", "أمي مدرّسة."],
    ["die", "Eltern", "جمع بس", "الوالدين", "Meine Eltern leben in Kairo.", "أهلي عايشين في القاهرة."],
    ["der", "Bruder", "die Brüder", "أخ", "Mein Bruder ist nett.", "أخويا لطيف."],
    ["die", "Schwester", "die Schwestern", "أخت", "Meine Schwester heißt Mona.", "أختي اسمها منى."],
    ["die", "Geschwister", "جمع بس", "الإخوات", "Hast du Geschwister?", "عندك إخوات؟"],
    ["der", "Sohn", "die Söhne", "ابن", "Ihr Sohn ist fünf Jahre alt.", "ابنها عنده 5 سنين."],
    ["die", "Tochter", "die Töchter", "بنت (ابنة)", "Seine Tochter heißt Lena.", "بنته اسمها لينا."],
    ["das", "Kind", "die Kinder", "طفل", "Das Kind ist klein.", "الطفل صغير."],
    ["das", "Baby", "die Babys", "بيبي", "Das Baby ist sehr klein.", "البيبي صغير جدًا."],
    ["der", "Großvater", "die Großväter", "جد", "Mein Großvater ist achtzig.", "جدي عنده 80 سنة."],
    ["die", "Großmutter", "die Großmütter", "جدة", "Meine Großmutter ist nett.", "جدتي لطيفة."],
    ["die", "Großeltern", "جمع بس", "الجد والجدة", "Meine Großeltern sind alt.", "جدي وجدتي كبار في السن."],
    ["der", "Opa", "die Opas", "جدو", "Mein Opa heißt Ali.", "جدو اسمه علي."],
    ["die", "Oma", "die Omas", "تيتة", "Meine Oma lebt in Berlin.", "تيتة عايشة في برلين."],
    ["der", "Onkel", "die Onkel", "عم / خال", "Mein Onkel ist Arzt.", "عمي دكتور."],
    ["die", "Tante", "die Tanten", "عمة / خالة", "Meine Tante wohnt in Berlin.", "خالتي ساكنة في برلين."],
    ["der", "Cousin", "die Cousins", "ابن عم / ابن خال", "Mein Cousin lernt Deutsch.", "ابن عمي بيتعلم ألماني."],
    ["die", "Cousine", "die Cousinen", "بنت عم / بنت خال", "Meine Cousine ist ledig.", "بنت خالي مش متجوزة."],
    ["der", "Mann", "die Männer", "راجل / جوز", "Ihr Mann heißt Omar.", "جوزها اسمه عمر."],
    ["die", "Ehefrau", "die Ehefrauen", "زوجة", "Seine Ehefrau heißt Sara.", "مراته اسمها سارة."],
    ["der", "Freund", "die Freunde", "صاحب", "Das ist mein Freund Max.", "ده صاحبي ماكس."],
    ["die", "Freundin", "die Freundinnen", "صاحبة", "Meine Freundin heißt Anna.", "صاحبتي اسمها أنّا."],
    ["das", "Foto", "die Fotos", "صورة", "Das Foto ist schön.", "الصورة جميلة."],
    ["der", "Beruf", "die Berufe", "مهنة", "Was sind Sie von Beruf?", "حضرتك بتشتغل إيه؟"],
    ["der", "Buchhalter", "die Buchhalter", "محاسب", "Ich bin Buchhalter.", "أنا محاسب."],
    ["die", "Buchhalterin", "die Buchhalterinnen", "محاسبة (ست)", "Sie ist Buchhalterin.", "هي محاسبة."],
    ["der", "Lehrer", "die Lehrer", "مدرّس", "Mein Vater ist Lehrer.", "أبويا مدرّس."],
    ["die", "Lehrerin", "die Lehrerinnen", "مدرّسة", "Frau Weber ist Lehrerin.", "مدام فيبر مدرّسة."],
    ["der", "Arzt", "die Ärzte", "دكتور", "Mein Bruder ist Arzt.", "أخويا دكتور."],
    ["die", "Ärztin", "die Ärztinnen", "دكتورة", "Meine Tante ist Ärztin.", "عمتي دكتورة."],
    ["", "verheiratet", "", "متجوز", "Bist du verheiratet?", "إنت متجوز؟"],
    ["", "ledig", "", "أعزب", "Nein, ich bin ledig.", "لأ، أنا أعزب."],
    ["", "geschieden", "", "مطلّق", "Er ist geschieden.", "هو مطلّق."],
    ["", "groß", "", "كبير / طويل", "Mein Bruder ist groß.", "أخويا طويل."],
    ["", "klein", "", "صغير / قصير", "Meine Schwester ist klein.", "أختي قصيرة."],
    ["", "nett", "", "لطيف", "Deine Eltern sind nett.", "أهلك لطاف."],
    ["", "arbeiten", "er arbeitet", "يشتغل", "Meine Mutter arbeitet in Kairo.", "أمي بتشتغل في القاهرة."],
    ["", "leben", "er lebt", "يعيش", "Mein Onkel lebt in Deutschland.", "عمي عايش في ألمانيا."],
    ["", "mein", "meine مع المؤنث والجمع", "بتاعي (ـي)", "Das ist mein Bruder.", "ده أخويا."],
    ["", "dein", "deine مع المؤنث والجمع", "بتاعك (ـك)", "Ist das deine Schwester?", "دي أختك؟"],
    ["", "sein (sein Vater)", "seine مع المؤنث والجمع", "بتاعه (ـه)", "Das ist sein Vater.", "ده أبوه."],
    ["", "ihr (ihr Vater)", "ihre مع المؤنث والجمع", "بتاعها / بتاعهم", "Das ist ihr Vater.", "ده أبوها."]
  ],
  rules: [
    {
      t: "الملكية: mein, dein, sein, ihr",
      p: [
        "العربي بيلزق الملكية في آخر الكلمة: أخويا، أخوك. الألماني بيحط كلمة قبلها زي الإنجليزي: {mein Bruder} يعني my brother.",
        "لو الاسم مؤنث (die) أو جمع، زوّد {e}: {meine Schwester}، {meine Eltern}. ومع المذكر (der) والمحايد (das) من غير زيادة: {mein Vater}، {mein Kind}.",
        "{sein} يعني بتاعه، و{ihr} يعني بتاعها: {sein Vater} أبوه، {ihr Vater} أبوها.",
        "ركّز في حاجتين مع بعض: مين صاحب الحاجة (يختار {sein} ولا {ihr})، والحاجة نفسها مؤنث ولا لأ (يزود {e}). «أخته» يبقى {seine Schwester}.",
        "للاحترام: {Ihr} و{Ihre} بحرف كبير يعني بتاع حضرتك."
      ],
      table: [
        ["", "der / das", "die / Plural"],
        ["ich", "mein", "meine"],
        ["du", "dein", "deine"],
        ["er", "sein", "seine"],
        ["sie (هي / هم)", "ihr", "ihre"],
        ["wir", "unser", "unsere"],
        ["ihr (إنتو)", "euer", "eure"],
        ["Sie", "Ihr", "Ihre"]
      ]
    },
    {
      t: "الجمع، والمهنة من غير أداة",
      p: [
        "الجمع الألماني زي جمع التكسير في العربي: مالوش قاعدة واحدة، فاحفظ كل اسم مع جمعه. الأداة في الجمع دايمًا {die}.",
        "الأشكال المشهورة: {-e} زي {Freunde}، {-er} زي {Kinder}، {-n / -en} زي {Schwestern}، {-s} زي {Omas}، ومن غير نهاية زي {Lehrer}. وساعات الحرف بياخد نقطتين: {Vater → Väter}.",
        "المؤنث من المهنة بـ {-in}، وجمعه {-innen}: {Lehrerin → Lehrerinnen}.",
        "المهنة من غير أداة زي العربي: «أنا محاسب» تبقى {Ich bin Buchhalter.} الإنجليزي بيقول I am an accountant بس الألماني لأ.",
        "لاحظ: {arbeiten} بتاخد e زيادة عشان النطق: {du arbeitest, er arbeitet}."
      ],
      table: [
        ["Singular", "Plural"],
        ["der Bruder", "die Brüder"],
        ["die Schwester", "die Schwestern"],
        ["das Kind", "die Kinder"],
        ["der Freund", "die Freunde"],
        ["die Ärztin", "die Ärztinnen"],
        ["das Foto", "die Fotos"]
      ]
    }
  ],
  dialog: {
    ar: "كريم بيوري لينا صورة عيلته",
    lines: [
      ["Lena", "Ist das deine Familie?", "دي عيلتك؟"],
      ["Karim", "Ja, das ist meine Familie. Das sind meine Eltern.", "أيوه، دي عيلتي. دول أهلي."],
      ["Lena", "Und wer ist das? Ist das dein Bruder?", "ومين ده؟ ده أخوك؟"],
      ["Karim", "Ja, das ist mein Bruder Omar. Er ist Arzt.", "أيوه، ده أخويا عمر. هو دكتور."],
      ["Lena", "Hast du auch eine Schwester?", "وعندك أخت كمان؟"],
      ["Karim", "Ja, meine Schwester heißt Mona. Sie lebt in Berlin.", "أيوه، أختي اسمها منى. عايشة في برلين."],
      ["Lena", "Ist sie verheiratet?", "هي متجوزة؟"],
      ["Karim", "Ja. Ihr Mann ist Lehrer und sie haben zwei Kinder.", "أيوه. جوزها مدرّس وعندهم طفلين."]
    ],
    q: [
      { t: "mc", tag: "listen", src: "Ja, das ist mein Bruder Omar. Er ist Arzt.", q: "عمر بيشتغل إيه؟", opts: ["Lehrer", "Arzt", "Buchhalter"], a: 1, why: "كريم قال: {Er ist Arzt.}" },
      { t: "mc", tag: "listen", src: "Ja. Ihr Mann ist Lehrer und sie haben zwei Kinder.", q: "منى عندها كام طفل؟", opts: ["Zwei", "Drei", "Kein Kind (ولا طفل)"], a: 0, why: "{sie haben zwei Kinder}." },
      { t: "mc", tag: "listen", src: "Ja, meine Schwester heißt Mona. Sie lebt in Berlin.", q: "منى عايشة فين؟", opts: ["In Kairo", "In Wien", "In Berlin"], a: 2, why: "{Sie lebt in Berlin.}" }
    ]
  },
  sents: [
    ["Das ist meine Familie.", "دي عيلتي."],
    ["Mein Vater ist Lehrer.", "أبويا مدرّس."],
    ["Hast du Geschwister?", "عندك إخوات؟"],
    ["Ich habe zwei Schwestern.", "أنا عندي أختين.", ["Zwei Schwestern habe ich."]],
    ["Seine Schwester wohnt in Berlin.", "أخته ساكنة في برلين.", ["In Berlin wohnt seine Schwester."]],
    ["Ihr Bruder ist Arzt.", "أخوها دكتور."],
    ["Was sind Sie von Beruf?", "حضرتك بتشتغل إيه؟"],
    ["Ich bin Buchhalter.", "أنا محاسب.", ["Buchhalter bin ich."]],
    ["Bist du verheiratet?", "إنت متجوز؟"],
    ["Meine Eltern leben in Kairo.", "أهلي عايشين في القاهرة.", ["In Kairo leben meine Eltern."]]
  ],
  ex: [
    { r: 0, t: "mc", q: "Das ist ___ Mutter.", opts: ["mein", "meine", "meinen"], a: 1, why: "{Mutter} مؤنث (die)، فبنزود {e}." },
    { r: 0, t: "mc", q: "«أبوها» بالألماني:", opts: ["sein Vater", "ihr Vater", "ihre Vater"], a: 1, why: "صاحبة الأب ست، يبقى {ihr}. و{Vater} مذكر، يبقى من غير {e}." },
    { r: 1, t: "mc", q: "جمع {der Bruder}:", opts: ["die Brüder", "die Bruders", "die Bruder"], a: 0, why: "الـ u بتاخد نقطتين ومفيش نهاية زيادة." },
    { r: 0, t: "gap", q: "Das sind ___ Eltern.", ar: "دول أهلي.", a: ["meine"], why: "{Eltern} جمع، فبنزود {e}." },
    { r: 0, t: "gap", q: "Omar ist groß. ___ Schwester ist klein.", ar: "عمر طويل. أخته قصيرة.", a: ["Seine"], why: "أخت عمر (راجل) يبقى {sein}، و{Schwester} مؤنث يبقى {seine}. وأول الجملة بحرف كبير." },
    { r: 1, t: "gap", q: "Er ___ in Kairo.", hint: "arbeiten", ar: "هو بيشتغل في القاهرة.", a: ["arbeitet"], why: "{arbeiten} بتاخد e زيادة قبل الـ t." },
    { t: "order", words: ["dein", "das", "Bruder", "ist"], a: "Ist das dein Bruder?", ar: "ده أخوك؟ (سؤال)", why: "سؤال «هل» بيبدأ بالفعل." },
    { t: "order", words: ["Kinder", "sie", "drei", "hat"], a: "Sie hat drei Kinder.", alt: ["Drei Kinder hat sie."], ar: "هي عندها 3 أطفال.", why: "الفعل رقم 2." },
    { r: 1, t: "tr", ar: "أنا محاسب.", a: ["Ich bin Buchhalter.", "Ich arbeite als Buchhalter."], why: "المهنة من غير أداة." },
    { t: "tr", ar: "أختي اسمها منى. (Mona)", a: ["Meine Schwester heißt Mona."], why: "{Schwester} مؤنث، يبقى {meine}." },
    { t: "dict", de: "Mein Bruder ist verheiratet.", ar: "أخويا متجوز." },
    { t: "speak", de: "Meine Familie lebt in Ägypten.", ar: "عيلتي عايشة في مصر." },
    { r: 1, t: "mc", q: "جمع {die Freundin}:", opts: ["die Freunde", "die Freundins", "die Freundinnen"], a: 2, why: "المؤنث اللي آخره {-in} جمعه {-innen}. و{die Freunde} جمع {der Freund}." }
  ],
  exam: [
    { t: "mc", q: "Das ist ___ Kind.", opts: ["meine", "mein", "meiner"], a: 1, why: "{das Kind} محايد، يبقى {mein} من غير {e}." },
    { t: "mc", q: "«أخته» بالألماني:", opts: ["ihre Schwester", "sein Schwester", "seine Schwester"], a: 2, why: "صاحب الأخت راجل: {sein}، و{Schwester} مؤنث: {seine}." },
    { t: "mc", q: "جمع {die Tochter}:", opts: ["die Töchter", "die Tochtern", "die Tochters"], a: 0, why: "الـ o بتاخد نقطتين." },
    { t: "mc", q: "أنهي جملة صح؟", opts: ["Ich arbeite Buchhalter.", "Ich bin Buchhalter.", "Ich habe Buchhalter."], a: 1, why: "المهنة بـ {sein} ومن غير أداة." },
    { t: "gap", q: "Mona ist verheiratet. ___ Mann ist Arzt.", ar: "منى متجوزة. جوزها دكتور.", a: ["Ihr"], why: "جوز منى (ست) يبقى {ihr}، و{Mann} مذكر. وأول الجملة بحرف كبير." },
    { t: "gap", q: "Wo ___ du?", hint: "arbeiten", ar: "بتشتغل فين؟", a: ["arbeitest"], why: "{du arbeitest} بـ e زيادة." },
    { t: "order", words: ["Geschwister", "du", "hast"], a: "Hast du Geschwister?", ar: "عندك إخوات؟", why: "سؤال «هل» بيبدأ بالفعل." },
    { t: "tr", ar: "دي عيلتي.", a: ["Das ist meine Familie."], why: "{Familie} مؤنث، يبقى {meine}." },
    { t: "tr", ar: "أبويا مدرّس.", a: ["Mein Vater ist Lehrer."], why: "{Vater} مذكر، والمهنة من غير أداة." },
    { t: "mc", tag: "listen", audio: "Meine Tante heißt Sara. Sie ist Ärztin und sie hat drei Töchter.", q: "اسمع: سارة عندها إيه؟", opts: ["تلات ولاد", "تلات بنات", "بنتين"], a: 1, why: "{drei Töchter} يعني 3 بنات." }
  ],
  write: {
    ar: "اكتب 5 جمل عن عيلة (حقيقية أو من خيالك): مين فيها، وأساميهم، وشغلهم، وعايشين فين.",
    tips: ["{mein} مع der و das، و{meine} مع die والجمع", "المهنة من غير أداة", "كل اسم بحرف كبير"],
    model: "Das ist meine Familie. Mein Vater heißt Ali und er ist Lehrer. Meine Mutter ist Ärztin. Mein Bruder heißt Omar. Meine Eltern leben in Kairo."
  },
  speak: {
    ar: "ماكس شايف صورة عيلة على تليفونك وبيسألك مين دول. احكيله عنهم.",
    role: "You are a friend looking at a family photo on the learner's phone. Ask who the people are, their names, jobs and where they live, one question at a time.",
    start: ["Schönes Foto! Ist das deine Familie?", "صورة حلوة! دي عيلتك؟"]
  }
});
