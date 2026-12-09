/* =========================================================
   2) Data Analysis Interview — أسئلة الإنترفيو
   ---------------------------------------------------------
   الأقسام الفرعية (category):  "SQL" | "Power BI" | "Python" | "Excel"
   (أي category جديدة هتظهر لوحدها كقسم فرعي)

   كل سؤال:
   {
     category: "SQL",
     level: "Beginner" | "Intermediate" | "Advanced",
     q:   "السؤال بالإنجليزي",
     qAr: "معنى السؤال بالعامية",
     a: [                                   ← الإجابة: جملة جملة
       { en: "جملة من الإجابة", ar: "معناها" },
       "أو نص عادي فيه [[كلمة|معناها]]"
     ],
     code: "SELECT ...",                    ← اختياري: مثال كود (مش بيتقري بالصوت)
     tip: "نصيحة اختيارية بالعربي"
   }
   زرار "اسمع الإجابة" بيقرا الجمل واحدة واحدة ويعلّم على اللي بيتقري.
   ========================================================= */

window.INTERVIEW_QUESTIONS = [

  /* ===================== HR / About me ===================== */
  {
    category: "HR",
    level: "Must know",
    q: "Tell me about yourself.",
    qAr: "احكيلي عن نفسك.",
    a: [
      { en: "Hi, my name is Mohamed Ali.", ar: "أهلاً، اسمي محمد علي." },
      { en: "I'm a data analyst, and I'm [[Microsoft certified|معايا شهادة معتمدة من Microsoft]] in Power BI.", ar: "أنا داتا أناليست، ومعايا شهادة Microsoft في Power BI." },
      { en: "In my last job at Kalma, I built [[inventory|المخزون]] and [[procurement|المشتريات]] reports using SQL, Power BI and Excel.", ar: "في آخر شغلانة ليا في كالما، عملت ريبورتات للمخزون والمشتريات باستخدام SQL و Power BI و Excel." },
      { en: "My main project was an inventory report for twelve sites.", ar: "أهم مشروع عملته كان ريبورت مخزون لـ 12 موقع." },
      { en: "It showed [[daily usage|الاستهلاك اليومي]] and [[when to order|إمتى نطلب بضاعة]].", ar: "كان بيوضح الاستهلاك اليومي وإمتى نطلب." },
      { en: "That's very close to [[demand planning|تخطيط الطلب — توقّع الاحتياج قبل ما يحصل]], so I'm excited about this [[role|الوظيفة]].", ar: "وده قريب جداً من تخطيط الطلب، عشان كده أنا متحمس للوظيفة دي." }
    ],
    tip: "الترتيب: إنت مين دلوقتي ← عملت إيه قبل كده (مع رقم: 12 موقع) ← ليه الوظيفة دي مناسبة ليك. خليها أقل من دقيقة."
  },
  {
    category: "HR",
    level: "Must know",
    q: "Why should we hire you?",
    qAr: "ليه المفروض نعيّنك؟",
    a: [
      { en: "I have strong skills in Excel, SQL and Power BI.", ar: "عندي مهارات قوية في Excel و SQL و Power BI." },
      { en: "I learn fast, and I always [[focus on the business problem|أركز على مشكلة الشغل نفسها]], not just the tools.", ar: "بتعلم بسرعة، ودايماً بركز على مشكلة البيزنس نفسها، مش الأدوات وبس." },
      { en: "For example, I built a [[budget report|ريبورت الميزانية]] that [[updates automatically|بيتحدّث لوحده]], so managers didn't have to wait for the system.", ar: "مثلاً، عملت ريبورت ميزانية بيتحدّث لوحده، فالمديرين مبقوش مستنيين السيستم." },
      { en: "I'm ready to start [[immediately|على طول / فوراً]], and I'll [[give my best|أدّي أحسن ما عندي]] from day one.", ar: "أنا جاهز أبدأ على طول، وهدّي أحسن ما عندي من أول يوم." }
    ],
    tip: "الترتيب: مهاراتك ← نقطة قوة فيك ← مثال حقيقي ← إنك جاهز تبدأ. المثال هو أهم جزء لأنه بيثبت كلامك."
  },

  /* ======================= SQL ======================= */
  {
    category: "SQL",
    level: "Beginner",
    q: "What is the difference between a LEFT JOIN and an INNER JOIN?",
    qAr: "إيه الفرق بين LEFT JOIN و INNER JOIN؟",
    a: [
      { en: "An INNER JOIN returns only the [[matching rows|الصفوف اللي ليها مقابل في الجدولين]] between both tables.", ar: "الـ INNER JOIN بيرجّع بس الصفوف اللي متطابقة في الجدولين." },
      { en: "A LEFT JOIN returns all rows from the left table, plus the matched rows from the right table.", ar: "الـ LEFT JOIN بيرجّع كل صفوف الجدول الشمال، ومعاها الصفوف اللي ليها مقابل من الجدول اليمين." },
      { en: "If there is no match, the right side columns will be NULL.", ar: "ولو مفيش مقابل، أعمدة الجدول اليمين بتبقى NULL (فاضية)." }
    ],
    code: "SELECT c.name, o.order_id\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id;",
    tip: "افتكرها كده: INNER = اللي مشترك بس — LEFT = كل الشمال + اللي مشترك."
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "How do you filter data based on a pattern in a text column?",
    qAr: "إزاي بتفلتر الداتا على حسب شكل معين في عمود نص؟ (يعني بتدوّر على كلمة أو جزء من كلمة جوه عمود)",
    a: [
      { en: "I use the LIKE operator with [[wildcard characters|رموز بديلة زي % و _]] to filter text patterns.", ar: "بستخدم LIKE مع الرموز البديلة عشان أفلتر النصوص على حسب شكلها." },
      { en: "The percent sign means any number of characters, and the underscore means exactly one character.", ar: "علامة % معناها أي عدد من الحروف، والـ _ معناها حرف واحد بالظبط." }
    ],
    code: "-- names that start with A\nSELECT * FROM customers\nWHERE name LIKE 'A%';",
    tip: "ممكن يسألك نفس السؤال بشكل تاني: How do you use the LIKE operator in SQL? — ونفس الإجابة."
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "How do you find the total number of records in a table?",
    qAr: "إزاي تعرف عدد الصفوف (الريكوردز) كلها في جدول؟",
    a: [
      { en: "I use the COUNT star function, written as COUNT(*), to return the total number of rows in a table.", ar: "بستخدم COUNT(*) عشان يرجّعلي عدد الصفوف كلها في الجدول." }
    ],
    code: "SELECT COUNT(*) FROM orders;",
    tip: "النجمة (*) بتتنطق star أو asterisk — الاتنين صح."
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "How do you find the average value of a column in SQL?",
    qAr: "إزاي تجيب متوسط القيم في عمود في SQL؟",
    a: [
      { en: "I use the AVG function with the specific column name to calculate the [[mean value|المتوسط]].", ar: "بستخدم دالة AVG مع اسم العمود نفسه عشان أحسب المتوسط." }
    ],
    code: "SELECT AVG(salary) FROM employees;",
    tip: "AVG بتتنطق «average». وخلي بالك: مش AVG(*) — لازم تكتب اسم العمود جوه القوسين."
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "How do you group data and calculate totals for each category in SQL?",
    qAr: "إزاي تجمّع الداتا وتحسب الإجمالي لكل فئة (category) في SQL؟",
    a: [
      { en: "I use the GROUP BY [[clause|جزء من جملة الـ SQL]] to [[aggregate|أجمّع وأحسب (زي المجموع أو العدد)]] data by specific categories.", ar: "بستخدم GROUP BY عشان أجمّع الداتا على حسب فئات معينة." },
      { en: "Then I use functions like SUM or COUNT to calculate the totals.", ar: "وبعدين بستخدم دوال زي SUM أو COUNT عشان أحسب الإجماليات." }
    ],
    code: "SELECT category, SUM(sales) AS total_sales\nFROM orders\nGROUP BY category;",
    tip: "قول GROUP BY «clause» مش «function» — دي الكلمة الصح."
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "How do you filter the results of a grouped query?",
    qAr: "إزاي تفلتر نتايج كويري فيها GROUP BY؟",
    a: [
      { en: "I use the HAVING clause to filter grouped results after aggregation.", ar: "بستخدم HAVING عشان أفلتر النتايج المتجمّعة بعد ما الحسبة تتعمل." }
    ],
    code: "SELECT category, SUM(sales) AS total_sales\nFROM orders\nGROUP BY category\nHAVING SUM(sales) > 10000;"
  },
  {
    category: "SQL",
    level: "Beginner",
    q: "What is the difference between a WHERE clause and a HAVING clause in SQL?",
    qAr: "إيه الفرق بين WHERE و HAVING في SQL؟",
    a: [
      { en: "I use WHERE to filter rows before grouping, and HAVING to filter groups after aggregation.", ar: "بستخدم WHERE عشان أفلتر الصفوف قبل التجميع، و HAVING عشان أفلتر المجموعات بعد التجميع." },
      "That's why [[aggregate functions|دوال التجميع زي SUM و COUNT]] can be used in HAVING, but not in WHERE."
    ],
    code: "SELECT category, COUNT(*) AS orders_count\nFROM orders\nWHERE year = 2025        -- rows first\nGROUP BY category\nHAVING COUNT(*) > 50;    -- then groups",
    tip: "الترتيب: WHERE ← GROUP BY ← HAVING."
  }

  /* ===================== Power BI ===================== */
  // ابعت الأسئلة وهتتضاف هنا

  /* ====================== Python ====================== */

  /* ====================== Excel ======================= */
];
