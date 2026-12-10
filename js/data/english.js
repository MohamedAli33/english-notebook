/* =========================================================
   1) Learn English — الدروس
   ---------------------------------------------------------
   كل درس:
   {
     title: "اسم الدرس بالإنجليزي",
     titleAr: "اسمه بالعربي",
     category: "Grammar" | "Vocabulary" | "Speaking" | ...,
     content: [ ...blocks ]
   }

   أنواع الـ blocks:
     { type: "heading", en: "...", ar: "..." }
     { type: "text", text: "كلام فيه [[كلمة|معناها]] عليها خط" }
     { type: "example", en: "جملة مثال", ar: "معناها" }      ← فيها زرار 🔊
     { type: "note", text: "ملاحظة (عربي أو إنجليزي)" }
     { type: "list", items: [ "نص", { en: "...", ar: "..." } ] }
     { type: "table", head: ["...", "..."], rows: [["...", "..."]] }
     { type: "vocab", items: [                                ← قايمة كلمات للحفظ
         { word: "What", meaning: "إيه", use: "شرح صغير",
           examples: [ { en: "What is your name?", ar: "اسمك إيه؟" } ] }
     ]}

   [[English|عربي]]  = أي كلمة أو جملة جوه النص تاخد خط ومعنى لما تعدي عليها
   **bold**  = خط عريض      `code` = كود
   ========================================================= */

window.ENGLISH_LESSONS = [

  /* ---------------------------------------------------------
     Question Formation — 1) WH-Questions
     --------------------------------------------------------- */
  {
    title: "WH-Questions",
    titleAr: "أدوات السؤال — What, Where, When…",
    category: "Questions",
    content: [
      { type: "text", text: "دي الكلمات اللي بنبدأ بيها السؤال. احفظ الكلمة ومعناها، ودوس 🔊 تسمع الكلمة والمثال." },
      { type: "vocab", items: [
        { word: "What", meaning: "إيه",
          examples: [{ en: "What is your name?", ar: "اسمك إيه؟" }] },
        { word: "Where", meaning: "فين",
          examples: [{ en: "Where do you work?", ar: "إنت بتشتغل فين؟" }] },
        { word: "When", meaning: "إمتى",
          examples: [{ en: "When does the meeting start?", ar: "الميتنج بيبدأ إمتى؟" }] },
        { word: "Why", meaning: "ليه",
          examples: [{ en: "Why did the sales drop?", ar: "المبيعات نزلت ليه؟" }] },
        { word: "Who", meaning: "مين",
          examples: [{ en: "Who is your manager?", ar: "مين المدير بتاعك؟" }] },
        { word: "Whose", meaning: "بتاع مين",
          examples: [{ en: "Whose laptop is this?", ar: "اللابتوب ده بتاع مين؟" }] },
        { word: "Which", meaning: "أنهي", use: "لما يكون فيه اختيارات محددة قدامك",
          examples: [{ en: "Which tool do you prefer, Excel or Power BI?", ar: "بتفضّل أنهي أداة، Excel ولا Power BI؟" }] },
        { word: "Whom", meaning: "مين (اللي وقع عليه الفعل)", use: "رسمية — في الكلام العادي الناس بتقول Who",
          examples: [{ en: "Whom did you meet yesterday?", ar: "قابلت مين امبارح؟" }] },
        { word: "How", meaning: "إزاي",
          examples: [{ en: "How do you clean the data?", ar: "بتنضّف الداتا إزاي؟" }] },
        { word: "How many", meaning: "كام (للحاجات اللي بتتعد)",
          examples: [{ en: "How many columns are in the table?", ar: "فيه كام عمود في الجدول؟" }] },
        { word: "How much", meaning: "قد إيه / بكام (للحاجات اللي مش بتتعد)",
          examples: [
            { en: "How much time do you need?", ar: "محتاج وقت قد إيه؟" },
            { en: "How much is this course?", ar: "الكورس ده بكام؟" }
          ] },
        { word: "How often", meaning: "كل قد إيه / بتعملها كام مرة",
          examples: [{ en: "How often do you update the dashboard?", ar: "بتحدّث الداشبورد كل قد إيه؟" }] },
        { word: "How long", meaning: "قد إيه (مدة)",
          examples: [{ en: "How long have you studied English?", ar: "بقالك قد إيه بتذاكر إنجليزي؟" }] },
        { word: "How far", meaning: "قد إيه بعيد (مسافة)",
          examples: [{ en: "How far is your office from here?", ar: "مكتبك بعيد عن هنا قد إيه؟" }] },
        { word: "How old", meaning: "عنده كام سنة (العمر)",
          examples: [{ en: "How old are you?", ar: "عندك كام سنة؟" }] },
        { word: "How tall", meaning: "طوله قد إيه",
          examples: [{ en: "How tall is your brother?", ar: "أخوك طوله قد إيه؟" }] }
      ]},
      { type: "note", text: "**How many** مع حاجة بتتعد (files, people, rows) — **How much** مع حاجة مش بتتعد (time, money, data)." }
    ]
  },

  /* ---------------------------------------------------------
     Question Formation — 2) The 11 Helping Verbs
     --------------------------------------------------------- */
  {
    title: "The 11 Main Helping Verbs",
    titleAr: "الأفعال المساعدة الـ 11",
    category: "Questions",
    content: [
      { type: "text", text: "الفعل المساعد هو اللي [[بيشيل السؤال|بييجي في أول السؤال وبيحدد الزمن]]. من غيره السؤال بيبقى غلط." },
      { type: "table",
        head: [{ en: "Group", ar: "المجموعة" }, { en: "Present", ar: "مضارع" }, { en: "Past", ar: "ماضي" }],
        rows: [
          [{ en: "Be", ar: "يكون" }, "am / is / are", "was / were"],
          [{ en: "Do", ar: "يعمل (مساعد)" }, "do / does", "did"],
          [{ en: "Have", ar: "عنده / خلّص (مساعد)" }, "have / has", "had"]
        ]
      },
      { type: "vocab", items: [
        { word: "Am", meaning: "مع I في المضارع",
          examples: [{ en: "Am I late?", ar: "أنا متأخر؟" }] },
        { word: "Is", meaning: "مع he / she / it في المضارع",
          examples: [{ en: "Is the report ready?", ar: "الريبورت جاهز؟" }] },
        { word: "Are", meaning: "مع you / we / they في المضارع",
          examples: [{ en: "Are you busy now?", ar: "إنت مشغول دلوقتي؟" }] },
        { word: "Was", meaning: "ماضي am و is",
          examples: [{ en: "Was the data correct?", ar: "الداتا كانت مظبوطة؟" }] },
        { word: "Were", meaning: "ماضي are",
          examples: [{ en: "Were they at the meeting?", ar: "هما كانوا في الميتنج؟" }] },
        { word: "Do", meaning: "مضارع مع I / you / we / they",
          examples: [{ en: "Do you use SQL every day?", ar: "إنت بتستخدم SQL كل يوم؟" }] },
        { word: "Does", meaning: "مضارع مع he / she / it",
          examples: [{ en: "Does she speak English?", ar: "هي بتتكلم إنجليزي؟" }] },
        { word: "Did", meaning: "ماضي مع كل الضماير",
          examples: [{ en: "Did you finish the task?", ar: "خلّصت التاسك؟" }] },
        { word: "Have", meaning: "المضارع التام مع I / you / we / they",
          examples: [{ en: "Have you ever used Power BI?", ar: "عمرك استخدمت Power BI قبل كده؟" }] },
        { word: "Has", meaning: "المضارع التام مع he / she / it",
          examples: [{ en: "Has he sent the file?", ar: "هو بعت الملف؟" }] },
        { word: "Had", meaning: "الماضي التام (حاجة حصلت قبل حاجة تانية في الماضي)",
          examples: [{ en: "Had they left before you arrived?", ar: "كانوا مشيوا قبل ما توصل؟" }] }
      ]},
      { type: "heading", en: "Modal Verbs (Additional)", ar: "الأفعال الناقصة (إضافية)" },
      { type: "text", text: "وفيه كمان: **Can, Could, Will, Would, Shall, Should, May, Might, Must** — معناهم بالتفصيل في درس [[Modal Verbs|الأفعال الناقصة]] تحت." }
    ]
  },

  /* ---------------------------------------------------------
     Modal Verbs — Would وغيرها
     --------------------------------------------------------- */
  {
    title: "Modal Verbs — Can, Would, Should…",
    titleAr: "يعني إيه Would و Could و Should وباقي الـ Modals",
    category: "Grammar",
    content: [
      { type: "text", text: "الـ [[modal verbs|أفعال بتدي معنى زيادة للفعل: قدرة، احتمال، نصيحة، إلزام، أدب]] بييجي بعدها الفعل في أصله على طول." },
      { type: "vocab", items: [
        { word: "Can", meaning: "يقدر / يعرف", use: "قدرة، أو طلب إذن عادي",
          examples: [
            { en: "I can write SQL queries.", ar: "أنا أقدر أكتب SQL queries." },
            { en: "Can I ask a question?", ar: "ممكن أسأل سؤال؟" }
          ] },
        { word: "Could", meaning: "كان يقدر / ممكن (بأدب)", use: "ماضي can، أو طلب مؤدب أكتر من can",
          examples: [
            { en: "Could you send me the file, please?", ar: "ممكن تبعتلي الملف لو سمحت؟" },
            { en: "I could read when I was five.", ar: "كنت بعرف أقرا وأنا عندي خمس سنين." }
          ] },
        { word: "Will", meaning: "هـ (مستقبل)", use: "حاجة هتحصل، أو قرار خدته دلوقتي",
          examples: [
            { en: "I will finish the dashboard tomorrow.", ar: "هخلّص الداشبورد بكرة." },
            { en: "I'll call you later.", ar: "هكلمك بعدين." }
          ] },
        { word: "Would", meaning: "كان هـ / ممكن (بأدب) / تحب", use: "ليها كذا استخدام — بصّ الجزء اللي تحت",
          examples: [
            { en: "Would you like some coffee?", ar: "تحب تشرب قهوة؟" },
            { en: "I would travel if I had more time.", ar: "لو كان عندي وقت أكتر كنت هسافر." }
          ] },
        { word: "Shall", meaning: "نـ…؟ (اقتراح)", use: "رسمية شوية، بتيجي مع I و we في السؤال",
          examples: [{ en: "Shall we start the meeting?", ar: "نبدأ الميتنج؟" }] },
        { word: "Should", meaning: "المفروض / الأحسن", use: "نصيحة",
          examples: [{ en: "You should practice English every day.", ar: "المفروض تتمرن إنجليزي كل يوم." }] },
        { word: "May", meaning: "ممكن (احتمال أو إذن رسمي)",
          examples: [
            { en: "May I come in?", ar: "ممكن أدخل؟" },
            { en: "It may rain today.", ar: "ممكن تمطر النهارده." }
          ] },
        { word: "Might", meaning: "يمكن (احتمال أضعف من may)",
          examples: [{ en: "I might be late today.", ar: "يمكن أتأخر النهارده." }] },
        { word: "Must", meaning: "لازم", use: "إلزام قوي — و must not يعني ممنوع",
          examples: [
            { en: "You must check the data before sharing it.", ar: "لازم تراجع الداتا قبل ما تبعتها." },
            { en: "You must not share the password.", ar: "ممنوع تقول الباسورد لحد." }
          ] }
      ]},

      { type: "heading", en: "Would — more uses", ar: "استخدامات Would بالتفصيل" },
      { type: "list", items: [
        "**طلب بأدب:** بدل Can you… قول Would you…",
        "**عرض أو سؤال عن رغبة:** [[Would you like…?|تحب…؟]]",
        "**إنت عاوز حاجة بأدب:** [[I'd like…|حابب / عاوز… (بأدب)]] — `I'd` = `I would`",
        "**التفضيل:** [[I'd rather…|أفضّل…]]",
        "**لو (حاجة مش حقيقية):** If + ماضي … would + فعل",
        "**عادة في الماضي:** زي «كنت بـ…»"
      ]},
      { type: "example", en: "Would you help me with this report?", ar: "ممكن تساعدني في الريبورت ده؟" },
      { type: "example", en: "I'd like to apply for the data analyst position.", ar: "حابب أقدّم على وظيفة الداتا أناليست." },
      { type: "example", en: "I'd rather work from home.", ar: "أفضّل أشتغل من البيت." },
      { type: "example", en: "If I were you, I would learn Python.", ar: "لو كنت مكانك، كنت اتعلمت Python." },
      { type: "example", en: "When I was a kid, I would play football every day.", ar: "وأنا صغير كنت بلعب كورة كل يوم." },

      { type: "heading", en: "Rules", ar: "القواعد" },
      { type: "list", items: [
        "بعد أي modal الفعل بييجي في أصله (V1) من غير to: She can **speak** ✓ — She can speaks ✗ — She can to speak ✗",
        "الـ modal مش بياخد s أبداً: He **can** ✓ — He cans ✗",
        "السؤال: Modal + الفاعل + الفعل؟ → [[Can you help me?|ممكن تساعدني؟]]",
        "النفي: can't, couldn't, won't (= will not), wouldn't, shouldn't, mustn't"
      ]},
      { type: "table",
        head: [{ en: "Modal", ar: "الفعل" }, { en: "Polite level", ar: "درجة الأدب" }],
        rows: [
          ["Can you…?", "عادي — مع صحابك"],
          ["Could you…?", "مؤدب — مناسب في الشغل"],
          ["Would you…?", "مؤدب جداً"],
          ["May I…?", "رسمي جداً (لنفسك بس)"]
        ]
      }
    ]
  },

  /* ---------------------------------------------------------
     Question Formation — 3) How to Build a Question
     --------------------------------------------------------- */
  {
    title: "How to Build a Question",
    titleAr: "إزاي تبني سؤال صح",
    category: "Questions",
    content: [
      { type: "heading", en: "WH + Helping Verb + Subject + Main Verb + ?", ar: "أداة السؤال + الفعل المساعد + الفاعل + الفعل الأساسي + ؟" },
      { type: "table",
        head: [
          { en: "WH", ar: "أداة السؤال" },
          { en: "Helping verb", ar: "الفعل المساعد" },
          { en: "Subject", ar: "الفاعل" },
          { en: "Main verb", ar: "الفعل الأساسي" }
        ],
        rows: [
          ["Where", "do", "you", "live?"],
          ["What", "does", "she", "want?"],
          ["When", "did", "he", "arrive?"],
          ["Why", "are", "you", "sad? (no main verb)"],
          ["Where", "were", "they", "? (no main verb)"],
          ["What", "have", "you", "done?"]
        ]
      },
      { type: "example", en: "Where do you live?", ar: "إنت ساكن فين؟" },
      { type: "example", en: "What does she want?", ar: "هي عاوزة إيه؟" },
      { type: "example", en: "When did he arrive?", ar: "هو وصل إمتى؟" },
      { type: "example", en: "Why are you sad?", ar: "إنت زعلان ليه؟" },
      { type: "example", en: "Where were they?", ar: "هما كانوا فين؟" },
      { type: "example", en: "What have you done?", ar: "إنت عملت إيه؟" },

      { type: "heading", en: "Key notes", ar: "ملاحظات أساسية" },
      { type: "list", items: [
        "بعد **Do / Does / Did** الفعل بيرجع لأصله **V1**: What does she **want**? مش wants",
        "مع **Am / Is / Are / Was / Were** مش بنستخدم Do: Why **are** you sad? مش Why do you are sad",
        "بعد **Have / Has / Had** في الأزمنة التامة بنستخدم **V3**: What have you **done**?"
      ]},
      { type: "note", text: "**V1** = الفعل في أصله (go) — **V2** = الماضي (went) — **V3** = التصريف التالت (gone)." },

      { type: "heading", en: "Yes / No questions", ar: "أسئلة إجابتها أيوه أو لأ" },
      { type: "text", text: "نفس القاعدة بس من غير أداة السؤال: **Helping Verb + Subject + Main Verb?**" },
      { type: "example", en: "Do you work here?", ar: "إنت بتشتغل هنا؟" },
      { type: "example", en: "Is she a data analyst?", ar: "هي داتا أناليست؟" },
      { type: "example", en: "Can you send it today?", ar: "ممكن تبعته النهارده؟" },

      { type: "heading", en: "Common mistakes", ar: "غلطات مشهورة" },
      { type: "table",
        head: [{ en: "Wrong ✗", ar: "غلط" }, { en: "Right ✓", ar: "صح" }],
        rows: [
          ["Where you live?", { en: "Where do you live?", ar: "إنت ساكن فين؟" }],
          ["What does she wants?", { en: "What does she want?", ar: "هي عاوزة إيه؟" }],
          ["Did he arrived?", { en: "Did he arrive?", ar: "هو وصل؟" }],
          ["Do you are sad?", { en: "Are you sad?", ar: "إنت زعلان؟" }],
          ["What have you did?", { en: "What have you done?", ar: "إنت عملت إيه؟" }]
        ]
      },
      { type: "note", text: "حالة خاصة: لو **Who** أو **What** هما الفاعل نفسه مش بنحط do / did: [[Who called you?|مين اللي كلمك؟]] مش Who did call you." }
    ]
  },

  /* =========================================================
     PRONUNCIATION — النطق
     في كل كلمة: النطق بحروف عربية — المعنى
     دوس 🔊 تسمع الكلمة والمثال، ويُفضّل على سرعة 0.75×
     ========================================================= */

  /* ---------------------------------------------------------
     Pronunciation 1) Endings
     --------------------------------------------------------- */
  {
    title: "Tricky Endings: -tion, -sion, -ture, -age…",
    titleAr: "نهايات الكلمات اللي بتتنطق غير ما بتتكتب",
    category: "Pronunciation",
    content: [
      { type: "text", text: "نهاية الكلمة كتير بتتنطق مختلف خالص عن حروفها. احفظ النهاية مرة واحدة وهتعرف تنطق مئات الكلمات." },
      { type: "table",
        head: [{ en: "Ending", ar: "النهاية" }, { en: "Sounds like", ar: "بتتنطق" }, { en: "Example", ar: "مثال" }],
        rows: [
          ["-tion", "شِن", { en: "station", ar: "ستيشِن" }],
          ["-sion (بعد حرف متحرك)", "ژِن", { en: "decision", ar: "ديسيژِن" }],
          ["-sion / -ssion (بعد ساكن)", "شِن", { en: "discussion", ar: "دِسكَشِن" }],
          ["-cial / -tial", "شَل", { en: "special", ar: "سبيشَل" }],
          ["-cian", "شِن", { en: "technician", ar: "تِكنيشِن" }],
          ["-ture", "تشَر", { en: "picture", ar: "بيكتشَر" }],
          ["-ous", "أس", { en: "famous", ar: "فيمَس" }],
          ["-age (آخر الكلمة)", "إدج", { en: "average", ar: "آفرِدج" }]
        ]
      },

      { type: "heading", en: "-tion = شِن", ar: "أشهر نهاية في الإنجليزي" },
      { type: "vocab", items: [
        { word: "Station", meaning: "ستيشِن — محطة",
          examples: [{ en: "The station is near my house.", ar: "المحطة جنب بيتي." }] },
        { word: "Information", meaning: "إنفورميشِن — معلومات",
          examples: [{ en: "I need more information about the data.", ar: "محتاج معلومات أكتر عن الداتا." }] },
        { word: "Position", meaning: "بوزيشِن — وظيفة / مكان",
          examples: [{ en: "I'm applying for the data analyst position.", ar: "بقدّم على وظيفة الداتا أناليست." }] },
        { word: "Education", meaning: "إيجوكيشِن — تعليم",
          examples: [{ en: "Tell me about your education.", ar: "احكيلي عن تعليمك." }] },
        { word: "Calculation", meaning: "كالكيوليشِن — حسبة",
          examples: [{ en: "This calculation is wrong.", ar: "الحسبة دي غلط." }] },
        { word: "Question", meaning: "كوِسشِن — سؤال", use: "استثناء: بعد حرف s النهاية بتبقى «تشِن» مش «شِن»",
          examples: [{ en: "Can I ask a question?", ar: "ممكن أسأل سؤال؟" }] }
      ]},

      { type: "heading", en: "-sion = ژِن أو شِن", ar: "حسب الحرف اللي قبلها" },
      { type: "vocab", items: [
        { word: "Decision", meaning: "ديسيژِن — قرار", use: "قبلها حرف متحرك ← ژ",
          examples: [{ en: "Data helps us make better decisions.", ar: "الداتا بتساعدنا ناخد قرارات أحسن." }] },
        { word: "Version", meaning: "ڤيرژِن — نسخة / إصدار",
          examples: [{ en: "Use the latest version of Power BI.", ar: "استخدم آخر إصدار من Power BI." }] },
        { word: "Discussion", meaning: "دِسكَشِن — نقاش", use: "قبلها ss ← ش",
          examples: [{ en: "We had a long discussion about the report.", ar: "عملنا نقاش طويل عن الريبورت." }] },
        { word: "Extension", meaning: "إكستِنشِن — امتداد", use: "قبلها n ← ش",
          examples: [{ en: "Save the file with a CSV extension.", ar: "احفظ الملف بامتداد CSV." }] }
      ]},

      { type: "heading", en: "-cial / -tial / -cian = شَل / شِن", ar: "" },
      { type: "vocab", items: [
        { word: "Special", meaning: "سبيشَل — مميز",
          examples: [{ en: "This is a special report for managers.", ar: "ده ريبورت مخصوص للمديرين." }] },
        { word: "Financial", meaning: "فاينانشَل — مالي",
          examples: [{ en: "I built financial reports in Excel.", ar: "عملت ريبورتات مالية في Excel." }] },
        { word: "Essential", meaning: "إسِنشَل — أساسي",
          examples: [{ en: "SQL is essential for data analysts.", ar: "الـ SQL أساسي للداتا أناليست." }] },
        { word: "Potential", meaning: "بوتِنشَل — محتمل / إمكانية",
          examples: [{ en: "We found a potential problem in the data.", ar: "لقينا مشكلة محتملة في الداتا." }] }
      ]},

      { type: "heading", en: "-ture = تشَر  ·  -ous = أس  ·  -age = إدج", ar: "" },
      { type: "vocab", items: [
        { word: "Picture", meaning: "بيكتشَر — صورة",
          examples: [{ en: "This chart gives a clear picture.", ar: "التشارت ده بيدّي صورة واضحة." }] },
        { word: "Future", meaning: "فيوتشَر — المستقبل",
          examples: [{ en: "Where do you see yourself in the future?", ar: "شايف نفسك فين في المستقبل؟" }] },
        { word: "Feature", meaning: "فيتشَر — ميزة / خاصية",
          examples: [{ en: "This is a new feature in Excel.", ar: "دي ميزة جديدة في Excel." }] },
        { word: "Various", meaning: "ڤيريَس — متنوع",
          examples: [{ en: "I worked with various data sources.", ar: "اشتغلت مع مصادر داتا متنوعة." }] },
        { word: "Previous", meaning: "بريڤيَس — السابق",
          examples: [{ en: "In my previous job, I used Power BI.", ar: "في شغلي اللي فات كنت بستخدم Power BI." }] },
        { word: "Average", meaning: "آفرِدج — متوسط", use: "مش «آفريج»",
          examples: [{ en: "The average sales increased.", ar: "متوسط المبيعات زاد." }] },
        { word: "Percentage", meaning: "برسِنتِدج — نسبة مئوية",
          examples: [{ en: "What percentage of orders were late?", ar: "كام في المية من الأوردرات اتأخرت؟" }] },
        { word: "Message", meaning: "مِسِدج — رسالة",
          examples: [{ en: "I'll send you a message.", ar: "هبعتلك رسالة." }] }
      ]}
    ]
  },

  /* ---------------------------------------------------------
     Pronunciation 2) -ED endings
     --------------------------------------------------------- */
  {
    title: "-ED Endings: t / d / id",
    titleAr: "إزاي تنطق ed في آخر الفعل الماضي",
    category: "Pronunciation",
    content: [
      { type: "text", text: "الـ **ed** ليها 3 أصوات بس. أشهر غلطة إنك تنطقها «إد» في كل الأفعال: worked بتتنطق «ووركت» مش «وورك-إد»." },
      { type: "table",
        head: [{ en: "Sound", ar: "الصوت" }, { en: "When", ar: "إمتى" }, { en: "Examples", ar: "أمثلة" }],
        rows: [
          ["/t/  ت", "بعد p, k, s, sh, ch, f, x", "worked, helped, finished"],
          ["/d/  د", "بعد باقي الأصوات (حروف متحركة و b, g, l, m, n, v, z…)", "played, called, used"],
          ["/ɪd/  إد", "بعد t أو d بس", "wanted, needed, updated"]
        ]
      },
      { type: "vocab", items: [
        { word: "Worked", meaning: "ووركت — اشتغل",
          examples: [{ en: "I worked as a data analyst.", ar: "اشتغلت داتا أناليست." }] },
        { word: "Helped", meaning: "هِلبت — ساعد",
          examples: [{ en: "The report helped managers decide faster.", ar: "الريبورت ساعد المديرين ياخدوا القرار أسرع." }] },
        { word: "Finished", meaning: "فينِشت — خلّص",
          examples: [{ en: "I finished the dashboard yesterday.", ar: "خلّصت الداشبورد امبارح." }] },
        { word: "Called", meaning: "كولد — اتصل",
          examples: [{ en: "The manager called me.", ar: "المدير كلمني." }] },
        { word: "Used", meaning: "يوزد — استخدم",
          examples: [{ en: "I used SQL to clean the data.", ar: "استخدمت SQL عشان أنضّف الداتا." }] },
        { word: "Analyzed", meaning: "آنالايزد — حلّل",
          examples: [{ en: "I analyzed sales data for twelve sites.", ar: "حللت داتا مبيعات لـ 12 موقع." }] },
        { word: "Wanted", meaning: "وونتِد — كان عاوز",
          examples: [{ en: "I wanted to learn Python.", ar: "كنت عاوز أتعلم Python." }] },
        { word: "Needed", meaning: "نيدِد — احتاج",
          examples: [{ en: "We needed a daily report.", ar: "كنا محتاجين ريبورت يومي." }] },
        { word: "Updated", meaning: "أبديتِد — حدّث",
          examples: [{ en: "The report updated automatically.", ar: "الريبورت اتحدّث لوحده." }] },
        { word: "Created", meaning: "كريّيتِد — عمل / أنشأ",
          examples: [{ en: "I created a new dashboard.", ar: "عملت داشبورد جديد." }] }
      ]}
    ]
  },

  /* ---------------------------------------------------------
     Pronunciation 3) Silent letters
     --------------------------------------------------------- */
  {
    title: "Silent Letters",
    titleAr: "حروف مكتوبة بس مش بتتنطق",
    category: "Pronunciation",
    content: [
      { type: "text", text: "الحرف اللي بين القوسين في كل كلمة **مش بيتنطق خالص**." },
      { type: "vocab", items: [
        { word: "Know", meaning: "نو — يعرف", use: "(k) ساكتة قبل n",
          examples: [{ en: "I know how to use Power BI.", ar: "أنا بعرف أستخدم Power BI." }] },
        { word: "Knowledge", meaning: "نولِدج — معرفة", use: "(k) ساكتة",
          examples: [{ en: "I have good knowledge of SQL.", ar: "عندي معرفة كويسة بالـ SQL." }] },
        { word: "Write", meaning: "رايت — يكتب", use: "(w) ساكتة قبل r",
          examples: [{ en: "I write SQL queries every day.", ar: "بكتب SQL queries كل يوم." }] },
        { word: "Wrong", meaning: "رونج — غلط", use: "(w) ساكتة",
          examples: [{ en: "The total is wrong.", ar: "الإجمالي غلط." }] },
        { word: "Answer", meaning: "آنسَر — إجابة", use: "(w) ساكتة",
          examples: [{ en: "That's a good answer.", ar: "دي إجابة حلوة." }] },
        { word: "Hour", meaning: "آوَر — ساعة", use: "(h) ساكتة — وعشان كده بنقول an hour",
          examples: [{ en: "The meeting is in an hour.", ar: "الميتنج كمان ساعة." }] },
        { word: "Honest", meaning: "أونِست — صريح / أمين", use: "(h) ساكتة",
          examples: [{ en: "To be honest, I'm still learning Python.", ar: "بصراحة، لسه بتعلم Python." }] },
        { word: "Should / Could / Would", meaning: "شود / كود / وود", use: "(l) ساكتة",
          examples: [{ en: "You should check the data first.", ar: "المفروض تراجع الداتا الأول." }] },
        { word: "Walk / Talk", meaning: "ووك / توك — يمشي / يتكلم", use: "(l) ساكتة",
          examples: [{ en: "Let me walk you through the dashboard.", ar: "خليني أشرحلك الداشبورد خطوة خطوة." }] },
        { word: "Listen", meaning: "لِسِن — يسمع", use: "(t) ساكتة",
          examples: [{ en: "Listen and repeat.", ar: "اسمع وكرر." }] },
        { word: "Often", meaning: "أوفِن — كتير / غالباً", use: "(t) غالباً ساكتة",
          examples: [{ en: "How often do you update the report?", ar: "بتحدّث الريبورت كل قد إيه؟" }] },
        { word: "Design / Sign", meaning: "ديزاين / ساين — تصميم / يمضي", use: "(g) ساكتة قبل n",
          examples: [{ en: "I designed the report layout.", ar: "صممت شكل الريبورت." }] },
        { word: "Doubt / Debt", meaning: "داوت / دِت — شك / دَين", use: "(b) ساكتة",
          examples: [{ en: "No doubt, the data is correct.", ar: "من غير شك، الداتا مظبوطة." }] },
        { word: "Night / Right", meaning: "نايت / رايت — ليل / صح", use: "(gh) ساكتة",
          examples: [{ en: "You're right.", ar: "عندك حق." }] },
        { word: "Wednesday", meaning: "وينزداي — الأربع", use: "أول (d) ساكتة",
          examples: [{ en: "The meeting is on Wednesday.", ar: "الميتنج يوم الأربع." }] },
        { word: "Business", meaning: "بيزنِس — شغل / بيزنس", use: "(i) الأولى ساكتة",
          examples: [{ en: "I focus on the business problem.", ar: "بركز على مشكلة البيزنس." }] },
        { word: "Receipt", meaning: "ريسيت — إيصال", use: "(p) ساكتة",
          examples: [{ en: "Can I have the receipt?", ar: "ممكن الإيصال؟" }] }
      ]}
    ]
  },

  /* ---------------------------------------------------------
     Pronunciation 4) Letter combinations
     --------------------------------------------------------- */
  {
    title: "Letter Combinations: ph, ch, gh, qu, c, g",
    titleAr: "حروف لما تيجي مع بعض بتتنطق صوت تاني",
    category: "Pronunciation",
    content: [
      { type: "table",
        head: [{ en: "Letters", ar: "الحروف" }, { en: "Sound", ar: "الصوت" }, { en: "Example", ar: "مثال" }],
        rows: [
          ["ph", "ف", { en: "graph", ar: "جراف" }],
          ["ch (عادة)", "تش", { en: "chart", ar: "تشارت" }],
          ["ch (كلمات يونانية)", "ك", { en: "schedule", ar: "سكِجول" }],
          ["ch (كلمات فرنساوي)", "ش", { en: "machine", ar: "مَشين" }],
          ["gh (آخر الكلمة)", "ف أو ساكتة", { en: "enough", ar: "إناف" }],
          ["qu", "كو", { en: "query", ar: "كويري" }],
          ["c + e / i / y", "س", { en: "process", ar: "بروسِس" }],
          ["g + e / i / y", "ج (غالباً)", { en: "general", ar: "جِنرَل" }]
        ]
      },
      { type: "vocab", items: [
        { word: "Graph", meaning: "جراف — رسم بياني", use: "ph = ف",
          examples: [{ en: "This graph shows monthly sales.", ar: "الرسم ده بيوضح المبيعات الشهرية." }] },
        { word: "Chart", meaning: "تشارت — تشارت / رسم", use: "ch = تش",
          examples: [{ en: "I added a bar chart.", ar: "ضفت bar chart." }] },
        { word: "Schedule", meaning: "سكِجول — جدول مواعيد", use: "ch = ك",
          examples: [{ en: "The report runs on a daily schedule.", ar: "الريبورت بيشتغل على جدول يومي." }] },
        { word: "Technical", meaning: "تِكنِكَل — تقني", use: "ch = ك",
          examples: [{ en: "I have strong technical skills.", ar: "عندي مهارات تقنية قوية." }] },
        { word: "Character", meaning: "كارِكتَر — حرف / شخصية", use: "ch = ك",
          examples: [{ en: "The name has ten characters.", ar: "الاسم فيه 10 حروف." }] },
        { word: "Machine", meaning: "مَشين — آلة", use: "ch = ش",
          examples: [{ en: "I'm learning machine learning.", ar: "بتعلم machine learning." }] },
        { word: "Enough", meaning: "إناف — كفاية", use: "gh = ف",
          examples: [{ en: "We don't have enough data.", ar: "معندناش داتا كفاية." }] },
        { word: "Though", meaning: "ذو — مع إن", use: "gh ساكتة",
          examples: [{ en: "The report is good, though it's slow.", ar: "الريبورت كويس، مع إنه بطيء." }] },
        { word: "Query", meaning: "كويري — استعلام", use: "qu = كو",
          examples: [{ en: "I wrote a query to find duplicates.", ar: "كتبت كويري تطلّع التكرار." }] },
        { word: "Quality", meaning: "كواليتي — جودة",
          examples: [{ en: "Data quality is very important.", ar: "جودة الداتا مهمة جداً." }] },
        { word: "Process", meaning: "بروسِس — عملية / يعالج", use: "c قبل e = س",
          examples: [{ en: "Explain your process step by step.", ar: "اشرح طريقتك خطوة خطوة." }] },
        { word: "Certified", meaning: "سيرتِفايد — معتمد / معاه شهادة", use: "c قبل e = س",
          examples: [{ en: "I'm Microsoft certified in Power BI.", ar: "معايا شهادة Microsoft في Power BI." }] }
      ]}
    ]
  },

  /* ---------------------------------------------------------
     Pronunciation 5) Sounds Arabic speakers mix up
     --------------------------------------------------------- */
  {
    title: "Sounds We Mix Up: P/B, V/F, TH",
    titleAr: "أصوات بنلخبطها كعرب",
    category: "Pronunciation",
    content: [
      { type: "list", items: [
        "**P** مش **B**: P بتطلع معاها هوا من بُقّك. حط إيدك قدام بُقّك: مع P تحس بالهوا، مع B لأ.",
        "**V** مش **F**: سنانك اللي فوق على شفايفك اللي تحت، وصوتك يشتغل (زي ڤ).",
        "**TH** ليها صوتين: **ث** زي think و **ذ** زي this. حط طرف لسانك بين سنانك."
      ]},
      { type: "vocab", items: [
        { word: "People", meaning: "بيبِل — ناس", use: "P مش B",
          examples: [{ en: "I work with people from different teams.", ar: "بشتغل مع ناس من تيمز مختلفة." }] },
        { word: "Problem", meaning: "بروبلِم — مشكلة", use: "P في الأول، B في النص",
          examples: [{ en: "I solved the problem with SQL.", ar: "حليت المشكلة بـ SQL." }] },
        { word: "Report", meaning: "ريبورت — تقرير", use: "P مش B",
          examples: [{ en: "I built a daily report.", ar: "عملت ريبورت يومي." }] },
        { word: "Power BI", meaning: "باوَر بي آي", use: "P مش B",
          examples: [{ en: "I'm certified in Power BI.", ar: "معايا شهادة في Power BI." }] },
        { word: "Value", meaning: "ڤاليو — قيمة", use: "V مش F",
          examples: [{ en: "Remove the null values.", ar: "شيل القيم الفاضية." }] },
        { word: "Visual", meaning: "ڤيژوال — مرئي / ڤيجوال", use: "V مش F",
          examples: [{ en: "Add a visual to the report.", ar: "ضيف visual للريبورت." }] },
        { word: "Very", meaning: "ڤيري — جداً", use: "V مش F",
          examples: [{ en: "That's very close to demand planning.", ar: "ده قريب جداً من تخطيط الطلب." }] },
        { word: "Think", meaning: "ثينك — يفكر", use: "TH = ث",
          examples: [{ en: "I think the data is clean.", ar: "أعتقد إن الداتا نضيفة." }] },
        { word: "Three / Thousand", meaning: "ثري / ثاوزَند — 3 / ألف", use: "TH = ث مش ت أو س",
          examples: [{ en: "We have three thousand rows.", ar: "عندنا 3000 صف." }] },
        { word: "This / That", meaning: "ذِس / ذات — ده / دا", use: "TH = ذ مش د أو ز",
          examples: [{ en: "This is the final version.", ar: "دي النسخة النهائية." }] }
      ]}
    ]
  },

  /* ---------------------------------------------------------
     Pronunciation 6) Data Analysis words
     --------------------------------------------------------- */
  {
    title: "Data Words People Mispronounce",
    titleAr: "كلمات الداتا اللي ناس كتير بتغلط في نطقها",
    category: "Pronunciation",
    content: [
      { type: "text", text: "كلمات هتقولها في كل إنترفيو. خلي بالك من **مكان الضغط**: المقطع اللي بيتقال أعلى، ومكتوب في الشرح." },
      { type: "vocab", items: [
        { word: "Data", meaning: "ديتا أو داتا — بيانات", use: "الاتنين صح: ديتا أمريكاني أكتر",
          examples: [{ en: "I clean the data before analysis.", ar: "بنضّف الداتا قبل التحليل." }] },
        { word: "Analyst", meaning: "آنَلِست — محلل", use: "الضغط على أول مقطع: AN-a-lyst",
          examples: [{ en: "I'm a data analyst.", ar: "أنا داتا أناليست." }] },
        { word: "Analysis", meaning: "أنالِسِس — تحليل", use: "الضغط على التاني: a-NAL-y-sis",
          examples: [{ en: "The analysis shows a clear trend.", ar: "التحليل بيوضح اتجاه واضح." }] },
        { word: "Analyze", meaning: "آنَلايز — يحلل", use: "الضغط على الأول: AN-a-lyze",
          examples: [{ en: "I analyze sales data every week.", ar: "بحلل داتا المبيعات كل أسبوع." }] },
        { word: "Analytics", meaning: "آنَلِتِكس — تحليلات", use: "الضغط على LY: an-a-LYT-ics",
          examples: [{ en: "I'm interested in data analytics.", ar: "مهتم بتحليل الداتا." }] },
        { word: "SQL", meaning: "سيكوِل أو إس-كيو-إل", use: "الاتنين مقبولين",
          examples: [{ en: "I write SQL queries every day.", ar: "بكتب SQL queries كل يوم." }] },
        { word: "Inventory", meaning: "إنڤِنتوري — مخزون", use: "الضغط على أول مقطع: IN-ven-to-ry",
          examples: [{ en: "I built an inventory report.", ar: "عملت ريبورت مخزون." }] },
        { word: "Procurement", meaning: "بروكيورمِنت — مشتريات", use: "الضغط على CURE",
          examples: [{ en: "I worked on procurement reports.", ar: "اشتغلت على ريبورتات المشتريات." }] },
        { word: "Aggregate", meaning: "آجريجِت (اسم) / آجريجيت (فعل) — تجميع",
          examples: [{ en: "I aggregate data by category.", ar: "بجمّع الداتا حسب الفئة." }] },
        { word: "Category", meaning: "كاتِجوري — فئة", use: "الضغط على أول مقطع",
          examples: [{ en: "Sales by category.", ar: "المبيعات حسب الفئة." }] },
        { word: "Insight", meaning: "إنسايت — استنتاج / رؤية", use: "الضغط على IN",
          examples: [{ en: "I turn data into insights.", ar: "بحوّل الداتا لاستنتاجات." }] },
        { word: "Budget", meaning: "باجِت — ميزانية", use: "مش «بودجيت»",
          examples: [{ en: "I built a budget report.", ar: "عملت ريبورت ميزانية." }] },
        { word: "Determine", meaning: "ديتيرمِن — يحدد", use: "آخرها «مِن» مش «ماين»",
          examples: [{ en: "We need to determine the cause.", ar: "محتاجين نحدد السبب." }] },
        { word: "Comfortable", meaning: "كَمفتَبِل — مرتاح", use: "بتتنطق 3 مقاطع بس",
          examples: [{ en: "I'm comfortable with Excel and SQL.", ar: "أنا مرتاح في Excel و SQL." }] },
        { word: "Hire", meaning: "هايَر — يعيّن / يوظّف",
          examples: [{ en: "Why should we hire you?", ar: "ليه المفروض نعيّنك؟" }] },
        { word: "Excel", meaning: "إكسِل", use: "الضغط على CEL: ex-CEL",
          examples: [{ en: "I use Excel for quick analysis.", ar: "بستخدم Excel للتحليل السريع." }] }
      ]},
      { type: "note", text: "طريقة المذاكرة: دوس 🔊 على الكلمة، قولها 3 مرات، وبعدين قول المثال كله. ابدأ بسرعة 0.75×." }
    ]
  }
];
