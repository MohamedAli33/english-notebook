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
  }
];
