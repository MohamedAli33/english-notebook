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
  {
    category: "HR",
    level: "Must know",
    q: "Why did you leave your last job?",
    qAr: "ليه سبت شغلك اللي فات؟",
    a: [
      { en: "I left my last job at Kalma Real Estate.", ar: "سبت آخر شغل ليا في Kalma Real Estate." },
      { en: "I was the only data analyst there.", ar: "كنت الداتا أناليست الوحيد هناك." },
      { en: "The company was [[moving from|بتنقل من]] AX 2012 to Microsoft Dynamics 365, and the data was [[incomplete|ناقصة / مش كاملة]].", ar: "الشركة كانت بتنقل من AX 2012 لـ Microsoft Dynamics 365، والداتا كانت ناقصة." },
      { en: "So the position was [[put on hold|اتجمّدت / اتوقفت مؤقتاً]].", ar: "فالوظيفة اتجمّدت مؤقتاً." }
    ],
    tip: "القاعدة: سبب واضح ومحايد، ومتتكلمش وحش عن الشركة. ممكن تختم بجملة إيجابية: [[Now I'm looking for a role where I can use my skills and grow with a data team.|دلوقتي بدوّر على وظيفة أستخدم فيها مهاراتي وأكبر مع تيم داتا.]] — النطق: AX = «إيه إكس»، Dynamics = «داينامِكس»."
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
  },

  /* ===================== Power BI ===================== */
  /* ---------- Data Modeling ---------- */
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Beginner",
    q: "What is a star schema?",
    qAr: "يعني إيه star schema؟",
    a: [
      { en: "A star schema is a data model with one [[fact table|جدول الأرقام والأحداث]] in the center, connected to [[dimension tables|جداول الوصف]] around it.", ar: "الـ star schema هو موديل فيه جدول fact في النص، ومتوصّل بيه جداول dimension حواليه." },
      { en: "The fact table stores numbers, like sales, and the dimension tables store descriptions, like date, product, and customer.", ar: "جدول الـ fact بيشيل الأرقام زي المبيعات، وجداول الـ dimension بتشيل الوصف زي التاريخ والمنتج والعميل." },
      { en: "I use a star schema because it makes reports faster and DAX simpler.", ar: "بستخدم الـ star schema عشان بيخلي الريبورتات أسرع والـ DAX أسهل." }
    ],
    tip: "شكله زي النجمة: جدول واحد في النص وجداول حواليه."
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Beginner",
    q: "What is the difference between a fact table and a dimension table?",
    qAr: "إيه الفرق بين جدول الـ fact وجدول الـ dimension؟",
    a: [
      { en: "A fact table stores [[measurable events|أحداث بتتقاس بأرقام]], like sales amounts and quantities, while a dimension table stores descriptive [[attributes|صفات / خصائص]], like product name or region.", ar: "جدول الـ fact بيشيل أحداث بتتقاس زي قيمة المبيعات والكميات، أما جدول الـ dimension بيشيل الصفات زي اسم المنتج أو المنطقة." },
      { en: "Fact tables are usually long, and dimension tables are usually short.", ar: "جداول الـ fact غالباً طويلة (صفوف كتير)، وجداول الـ dimension قصيرة." }
    ]
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Intermediate",
    q: "What types of relationships does Power BI support?",
    qAr: "Power BI بيدعم أنواع علاقات إيه؟",
    a: [
      { en: "Power BI supports one-to-one, one-to-many, and many-to-many relationships.", ar: "Power BI بيدعم علاقة واحد لواحد، وواحد لكتير، وكتير لكتير." },
      { en: "I use one-to-many most of the time, from the dimension table to the fact table.", ar: "بستخدم واحد لكتير أغلب الوقت، من جدول الـ dimension لجدول الـ fact." },
      { en: "I avoid many-to-many when possible, because it can give [[wrong totals|إجماليات غلط]].", ar: "وبتجنب كتير لكتير على قد ما أقدر، عشان ممكن تطلّع إجماليات غلط." }
    ]
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Intermediate",
    q: "What is the difference between single and both cross-filter direction?",
    qAr: "إيه الفرق بين اتجاه الفلتر single و both؟",
    a: [
      { en: "I use single direction by default, where filters flow from the dimension table to the fact table.", ar: "بستخدم single كأساس، والفلتر بيمشي من جدول الـ dimension لجدول الـ fact." },
      { en: "I only use both directions when I really need it, because it can cause [[ambiguity|لخبطة في المسارات]] and slow performance.", ar: "وبستخدم both بس لما أحتاجها فعلاً، عشان ممكن تعمل لخبطة وتبطّأ الريبورت." }
    ]
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Beginner",
    q: "Why do you need a date table in Power BI?",
    qAr: "ليه محتاج جدول تاريخ (date table) في Power BI؟",
    a: [
      { en: "I use a separate date table and mark it as a date table, so [[time intelligence|حسابات الوقت زي من أول السنة لحد دلوقتي]] functions work correctly.", ar: "بعمل جدول تاريخ لوحده وبعلّم عليه إنه date table، عشان دوال الوقت تشتغل صح." },
      { en: "It also lets me analyze by year, quarter, month, and week.", ar: "وكمان بيخليني أحلل بالسنة والربع والشهر والأسبوع." }
    ],
    code: "Date = CALENDAR(DATE(2024,1,1), DATE(2026,12,31))"
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Intermediate",
    q: "What is the difference between Import mode and DirectQuery?",
    qAr: "إيه الفرق بين Import و DirectQuery؟",
    a: [
      { en: "Import mode loads a copy of the data into Power BI, while DirectQuery reads the data from the source every time.", ar: "الـ Import بينزّل نسخة من الداتا جوه Power BI، أما DirectQuery بيقرا الداتا من المصدر كل مرة." },
      { en: "I use Import for most reports because it's faster, and DirectQuery when the data is very large or must be [[real-time|لحظي]].", ar: "بستخدم Import لأغلب الريبورتات عشان أسرع، و DirectQuery لما الداتا كبيرة جداً أو لازم تبقى لحظية." }
    ]
  },
  {
    category: "Power BI", topic: "Data Modeling",
    level: "Intermediate",
    q: "What is Row-Level Security?",
    qAr: "يعني إيه Row-Level Security (RLS)؟",
    a: [
      { en: "I use Row-Level Security to [[restrict|أحدد / أقفل]] data, so each user only sees their own rows.", ar: "بستخدم RLS عشان أقفل الداتا، فكل يوزر يشوف الصفوف بتاعته بس." },
      { en: "For example, a regional manager only sees data for their region.", ar: "مثلاً، مدير المنطقة يشوف داتا منطقته بس." }
    ],
    code: "[Region] = USERPRINCIPALNAME()  -- or a mapping table"
  },

  /* ---------- Power Query ---------- */
  {
    category: "Power BI", topic: "Power Query",
    level: "Beginner",
    q: "What is Power Query used for?",
    qAr: "Power Query بيتستخدم في إيه؟",
    a: [
      { en: "I use Power Query to connect, clean, and transform data before loading it into the model.", ar: "بستخدم Power Query عشان أتوصل بالداتا وأنضّفها وأعدّلها قبل ما أحمّلها في الموديل." },
      { en: "Every step is saved, so the cleaning runs again automatically when I refresh.", ar: "كل خطوة بتتحفظ، فالتنضيف بيتعاد لوحده لما أعمل refresh." }
    ]
  },
  {
    category: "Power BI", topic: "Power Query",
    level: "Beginner",
    q: "How do you remove duplicates in Power Query?",
    qAr: "إزاي تشيل التكرار في Power Query؟",
    a: [
      { en: "I select the key column, then I use Remove Duplicates from the Home tab.", ar: "بختار العمود المهم، وبعدين بستخدم Remove Duplicates من تاب Home." },
      { en: "If I select more than one column, it removes rows where all selected columns are the same.", ar: "لو اخترت أكتر من عمود، بيشيل الصفوف اللي كل الأعمدة المختارة فيها متشابهة." }
    ]
  },
  {
    category: "Power BI", topic: "Power Query",
    level: "Beginner",
    q: "What is the difference between Merge and Append in Power Query?",
    qAr: "إيه الفرق بين Merge و Append في Power Query؟",
    a: [
      { en: "I use Merge to join two tables side by side based on a common column, like a SQL JOIN.", ar: "بستخدم Merge عشان أربط جدولين جنب بعض على عمود مشترك، زي JOIN في SQL." },
      { en: "I use Append to stack tables on top of each other, like UNION in SQL.", ar: "وبستخدم Append عشان أحط جداول فوق بعض، زي UNION في SQL." }
    ],
    tip: "Merge = أعمدة أكتر (جنب بعض) — Append = صفوف أكتر (تحت بعض)."
  },
  {
    category: "Power BI", topic: "Power Query",
    level: "Intermediate",
    q: "How do you handle errors and null values in Power Query?",
    qAr: "بتتعامل إزاي مع الأخطاء والقيم الفاضية في Power Query؟",
    a: [
      { en: "I use Replace Values or Replace Errors to fix them, or I filter them out, depending on the business rule.", ar: "بستخدم Replace Values أو Replace Errors عشان أصلّحها، أو بفلترها وأشيلها، حسب قاعدة البيزنس." },
      { en: "I also check the column [[profile|ملخص جودة العمود]] to see how many errors and empty values there are.", ar: "وكمان ببص على column profile عشان أعرف فيه كام خطأ وكام قيمة فاضية." }
    ]
  },
  {
    category: "Power BI", topic: "Power Query",
    level: "Intermediate",
    q: "What does Unpivot do in Power Query?",
    qAr: "الـ Unpivot بيعمل إيه في Power Query؟",
    a: [
      { en: "I use Unpivot to turn columns into rows.", ar: "بستخدم Unpivot عشان أحوّل الأعمدة لصفوف." },
      { en: "For example, when each month is in a separate column, I unpivot them into one Month column and one Value column.", ar: "مثلاً، لو كل شهر في عمود لوحده، بحوّلهم لعمود واحد للشهر وعمود واحد للقيمة." }
    ]
  },

  /* ---------- DAX ---------- */
  {
    category: "Power BI", topic: "DAX",
    level: "Beginner",
    q: "What is the difference between a calculated column and a measure?",
    qAr: "إيه الفرق بين calculated column و measure؟",
    a: [
      { en: "A calculated column is calculated row by row and stored in the table, while a measure is calculated [[on the fly|وقت ما تحتاجه]] based on the filters in the report.", ar: "الـ calculated column بيتحسب صف صف وبيتخزّن في الجدول، أما الـ measure بيتحسب وقتها على حسب الفلاتر اللي في الريبورت." },
      { en: "I use measures for totals and KPIs, because they are faster and more flexible.", ar: "بستخدم الـ measures للإجماليات والـ KPIs، عشان أسرع ومرنة أكتر." }
    ]
  },
  {
    category: "Power BI", topic: "DAX",
    level: "Intermediate",
    q: "What does the CALCULATE function do?",
    qAr: "دالة CALCULATE بتعمل إيه؟",
    a: [
      { en: "I use CALCULATE to change the [[filter context|الفلاتر اللي شغالة على الحسبة]] of a calculation.", ar: "بستخدم CALCULATE عشان أغيّر الفلاتر اللي شغالة على الحسبة." },
      { en: "For example, I can calculate total sales for one region only.", ar: "مثلاً، أقدر أحسب إجمالي المبيعات لمنطقة واحدة بس." }
    ],
    code: "Sales West = CALCULATE([Total Sales], Region[Region] = \"West\")",
    tip: "أهم دالة في DAX — لو اتسألت سؤال DAX واحد غالباً هيبقى عنها."
  },
  {
    category: "Power BI", topic: "DAX",
    level: "Intermediate",
    q: "What is the difference between SUM and SUMX?",
    qAr: "إيه الفرق بين SUM و SUMX؟",
    a: [
      { en: "SUM adds up a single column, while SUMX goes row by row, calculates an expression, and then adds up the results.", ar: "SUM بتجمع عمود واحد، أما SUMX بتلف صف صف، تحسب معادلة، وبعدين تجمع النتايج." },
      { en: "I use SUMX when I need to multiply columns first, like quantity times price.", ar: "بستخدم SUMX لما أحتاج أضرب أعمدة الأول، زي الكمية في السعر." }
    ],
    code: "Revenue = SUMX(Sales, Sales[Qty] * Sales[Price])"
  },
  {
    category: "Power BI", topic: "DAX",
    level: "Advanced",
    q: "What is the difference between row context and filter context?",
    qAr: "إيه الفرق بين row context و filter context؟",
    a: [
      { en: "Row context means the current row, like in a calculated column, while filter context means the filters coming from slicers, visuals, and CALCULATE.", ar: "الـ row context هو الصف الحالي زي في الـ calculated column، أما الـ filter context هو الفلاتر اللي جاية من السلايسرز والـ visuals و CALCULATE." },
      { en: "Measures work in filter context, so the same measure gives different results in different visuals.", ar: "الـ measures بتشتغل في الـ filter context، عشان كده نفس الـ measure بيطلّع نتايج مختلفة في visuals مختلفة." }
    ]
  },
  {
    category: "Power BI", topic: "DAX",
    level: "Intermediate",
    q: "How do you calculate year-to-date and last year's sales in DAX?",
    qAr: "إزاي تحسب المبيعات من أول السنة (YTD) ومبيعات السنة اللي فاتت في DAX؟",
    a: [
      { en: "I use TOTALYTD for year-to-date, and SAMEPERIODLASTYEAR to compare with last year.", ar: "بستخدم TOTALYTD للمبيعات من أول السنة، و SAMEPERIODLASTYEAR عشان أقارن بالسنة اللي فاتت." },
      { en: "Both need a proper date table to work correctly.", ar: "الاتنين محتاجين جدول تاريخ مظبوط عشان يشتغلوا صح." }
    ],
    code: "Sales YTD = TOTALYTD([Total Sales], 'Date'[Date])\nSales LY  = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))"
  },
  {
    category: "Power BI", topic: "DAX",
    level: "Beginner",
    q: "Why do you use DIVIDE instead of the slash operator?",
    qAr: "ليه بتستخدم DIVIDE بدل علامة القسمة /؟",
    a: [
      { en: "I use DIVIDE because it handles division by zero safely.", ar: "بستخدم DIVIDE عشان بتتعامل مع القسمة على صفر من غير أخطاء." },
      { en: "Instead of an error, it returns a blank or a value that I choose.", ar: "بدل ما يطلع error، بترجّع فاضي أو قيمة أنا بختارها." }
    ],
    code: "Margin % = DIVIDE([Profit], [Total Sales], 0)"
  },

  /* ====================== Python ====================== */
  // ابعت الأسئلة وهتتضاف هنا

  /* ====================== Excel ======================= */
  {
    category: "Excel", topic: "Lookup",
    level: "Beginner",
    q: "What is the difference between VLOOKUP and XLOOKUP?",
    qAr: "إيه الفرق بين VLOOKUP و XLOOKUP؟",
    a: [
      { en: "VLOOKUP only searches to the right, while XLOOKUP can search in any direction.", ar: "VLOOKUP بتدوّر ناحية اليمين بس، أما XLOOKUP بتدوّر في أي اتجاه." },
      { en: "I use XLOOKUP because it returns an exact match by default, and it doesn't break when I add columns.", ar: "بستخدم XLOOKUP عشان بترجّع تطابق مظبوط على طول، ومش بتبوظ لما أضيف أعمدة." }
    ],
    code: "=XLOOKUP(A2, Products[ID], Products[Price], \"Not found\")"
  },
  {
    category: "Excel", topic: "Lookup",
    level: "Intermediate",
    q: "How do you use INDEX and MATCH?",
    qAr: "بتستخدم INDEX و MATCH إزاي؟",
    a: [
      { en: "I use MATCH to find the position of a value, and INDEX to return the value at that position.", ar: "بستخدم MATCH عشان ألاقي مكان القيمة، و INDEX عشان يرجّعلي القيمة اللي في المكان ده." },
      { en: "Together they work like a flexible lookup, and they work in older Excel versions too.", ar: "مع بعض بيشتغلوا زي lookup مرن، وبيشتغلوا كمان في نسخ Excel القديمة." }
    ],
    code: "=INDEX(C2:C100, MATCH(A2, B2:B100, 0))"
  },
  {
    category: "Excel", topic: "Analysis",
    level: "Beginner",
    q: "What is a pivot table and when do you use it?",
    qAr: "يعني إيه pivot table وبتستخدمه إمتى؟",
    a: [
      { en: "I use pivot tables to summarize large data quickly, like total sales by region and month.", ar: "بستخدم الـ pivot table عشان ألخّص داتا كبيرة بسرعة، زي إجمالي المبيعات حسب المنطقة والشهر." },
      { en: "I can drag fields to rows, columns, and values without writing any formulas.", ar: "بقدر أسحب الحقول للصفوف والأعمدة والقيم من غير ما أكتب أي معادلة." }
    ]
  },
  {
    category: "Excel", topic: "Formulas",
    level: "Beginner",
    q: "How do you sum values with more than one condition?",
    qAr: "إزاي تجمع قيم بأكتر من شرط؟",
    a: [
      { en: "I use SUMIFS to add values that meet multiple conditions, like sales for a specific region and month.", ar: "بستخدم SUMIFS عشان أجمع القيم اللي بتحقق أكتر من شرط، زي مبيعات منطقة معينة في شهر معين." },
      { en: "I use COUNTIFS in the same way to count rows.", ar: "وبستخدم COUNTIFS بنفس الطريقة عشان أعد الصفوف." }
    ],
    code: "=SUMIFS(Sales[Amount], Sales[Region], \"West\", Sales[Month], \"Jan\")"
  },
  {
    category: "Excel", topic: "Formulas",
    level: "Beginner",
    q: "How does the IF function work?",
    qAr: "دالة IF بتشتغل إزاي؟",
    a: [
      { en: "I use the IF function to return one value if a condition is true, and another value if it's false.", ar: "بستخدم IF عشان ترجّع قيمة لو الشرط صح، وقيمة تانية لو غلط." },
      { en: "For more than two results, I use IFS.", ar: "ولو عندي أكتر من نتيجتين، بستخدم IFS." }
    ],
    code: "=IF(B2>=1000, \"Target met\", \"Below target\")"
  },
  {
    category: "Excel", topic: "Formulas",
    level: "Beginner",
    q: "What is the difference between a relative and an absolute reference?",
    qAr: "إيه الفرق بين المرجع النسبي والمطلق؟",
    a: [
      { en: "A relative reference changes when I copy the formula, while an absolute reference, with [[dollar signs|علامة $]], stays fixed.", ar: "المرجع النسبي بيتغير لما أنسخ المعادلة، أما المطلق اللي فيه علامة $ بيفضل ثابت." },
      { en: "I use an absolute reference for fixed values, like a tax rate in one cell.", ar: "بستخدم المرجع المطلق للقيم الثابتة، زي نسبة الضريبة في خلية واحدة." }
    ],
    code: "=B2 * $F$1"
  },
  {
    category: "Excel", topic: "Formulas",
    level: "Beginner",
    q: "How do you handle errors in Excel formulas?",
    qAr: "بتتعامل إزاي مع الأخطاء في معادلات Excel؟",
    a: [
      { en: "I use IFERROR to replace errors with a clear value, like zero or \"Not found\".", ar: "بستخدم IFERROR عشان أبدّل الأخطاء بقيمة واضحة، زي صفر أو «Not found»." }
    ],
    code: "=IFERROR(VLOOKUP(A2, Prices, 2, 0), \"Not found\")"
  },
  {
    category: "Excel", topic: "Data Cleaning",
    level: "Beginner",
    q: "How do you clean data in Excel?",
    qAr: "بتنضّف الداتا في Excel إزاي؟",
    a: [
      { en: "I use TRIM to remove extra spaces, Text to Columns to split data, and Remove Duplicates to delete repeated rows.", ar: "بستخدم TRIM عشان أشيل المسافات الزيادة، و Text to Columns عشان أقسّم الداتا، و Remove Duplicates عشان أشيل الصفوف المتكررة." },
      { en: "For bigger or repeated cleaning, I use Power Query.", ar: "ولو التنضيف كبير أو بيتكرر، بستخدم Power Query." }
    ]
  },
  {
    category: "Excel", topic: "Data Cleaning",
    level: "Beginner",
    q: "How do you remove duplicates in Excel?",
    qAr: "إزاي تشيل التكرار في Excel؟",
    a: [
      { en: "I use Remove Duplicates from the Data tab.", ar: "بستخدم Remove Duplicates من تاب Data." },
      { en: "If I want to keep the original data, I use the UNIQUE function instead.", ar: "ولو عاوز أحافظ على الداتا الأصلية، بستخدم دالة UNIQUE بدلها." }
    ],
    code: "=UNIQUE(A2:A100)"
  },
  {
    category: "Excel", topic: "Data Cleaning",
    level: "Beginner",
    q: "What is data validation?",
    qAr: "يعني إيه data validation؟",
    a: [
      { en: "I use data validation to control what users can enter in a cell, like a drop-down list.", ar: "بستخدم data validation عشان أتحكم في اللي اليوزر يقدر يكتبه في الخلية، زي قايمة اختيارات." },
      { en: "This keeps the data clean from the start.", ar: "ده بيخلي الداتا نضيفة من الأول." }
    ]
  },
  {
    category: "Excel", topic: "Analysis",
    level: "Beginner",
    q: "How do you use conditional formatting?",
    qAr: "بتستخدم conditional formatting إزاي؟",
    a: [
      { en: "I use conditional formatting to highlight important values, like sales below target in red.", ar: "بستخدم conditional formatting عشان أبرز القيم المهمة، زي المبيعات اللي تحت التارجت بالأحمر." },
      { en: "This helps managers see problems quickly.", ar: "ده بيساعد المديرين يشوفوا المشاكل بسرعة." }
    ]
  }
];

/* =========================================================
   قواعد الإجابة — How to answer any interview question
   بتظهر فوق في سكشن الإنترفيو
   ========================================================= */
window.ANSWER_RULES = {
  intro: "أي سؤال جاوبه بنفس الترتيب: **جملة مباشرة الأول ← إزاي أو مثال ← الفايدة**. متبدأش بـ «Uh» أو «So…» — ابدأ بالإجابة على طول، وخليها من 2 لـ 4 جمل.",
  rules: [
    {
      title: "1) ابدأ بإجابة مباشرة",
      text: "أول جملة لازم تجاوب السؤال لوحدها. لو الإنترفيور سمع أول جملة بس، يكون فهم إجابتك.",
      pattern: "I use [the tool / function] to [the goal].",
      examples: [
        { en: "I use the LIKE operator to filter text patterns.", ar: "بستخدم LIKE عشان أفلتر النصوص حسب شكلها." },
        { en: "I use XLOOKUP to find values from another table.", ar: "بستخدم XLOOKUP عشان أجيب قيم من جدول تاني." }
      ]
    },
    {
      title: "2) سؤال «What is the difference between A and B?»",
      text: "قول الاتنين في جملة واحدة واربطهم بـ while.",
      pattern: "[A] [does X], while [B] [does Y].",
      examples: [
        { en: "WHERE filters rows before grouping, while HAVING filters groups after aggregation.", ar: "WHERE بتفلتر الصفوف قبل التجميع، أما HAVING بتفلتر المجموعات بعده." }
      ]
    },
    {
      title: "3) سؤال «What is X?»",
      text: "عرّفه في جملة: هو إيه + بيعمل إيه.",
      pattern: "[X] is a [type of thing] that [what it does].",
      examples: [
        { en: "A star schema is a data model with one fact table connected to dimension tables.", ar: "الـ star schema موديل فيه جدول fact متوصّل بجداول dimension." }
      ]
    },
    {
      title: "4) ضيف مثال",
      text: "المثال بيثبت إنك فاهم مش حافظ.",
      pattern: "For example, [a real case].",
      examples: [
        { en: "For example, I built a budget report that updates automatically.", ar: "مثلاً، عملت ريبورت ميزانية بيتحدّث لوحده." }
      ]
    },
    {
      title: "5) اختم بالفايدة",
      text: "قول الحاجة دي بتفيد البيزنس في إيه.",
      pattern: "This helps [who] to [benefit].",
      examples: [
        { en: "This helps managers make faster decisions.", ar: "ده بيساعد المديرين ياخدوا قرارات أسرع." }
      ]
    },
    {
      title: "6) أسئلة الخبرة «Tell me about a time…» ← STAR",
      text: "Situation الموقف ← Task المطلوب ← Action عملت إيه ← Result النتيجة (برقم لو تقدر).",
      pattern: "In my last job, [situation]. I [action]. As a result, [result].",
      examples: [
        { en: "In my last job, managers waited days for inventory numbers. I built a daily Power BI report. As a result, they could order on time.", ar: "في شغلي اللي فات، المديرين كانوا بيستنوا أيام عشان أرقام المخزون. عملت ريبورت Power BI يومي. والنتيجة إنهم بقوا يطلبوا في الوقت المظبوط." }
      ]
    },
    {
      title: "7) لو مش عارف الإجابة",
      text: "متسكتش ومتألفش. قول بصراحة واشرح هتعمل إيه.",
      pattern: "I haven't used [X] yet, but I would [your approach].",
      examples: [
        { en: "I haven't used Python in production yet, but I would use pandas to clean the data.", ar: "لسه مستخدمتش Python في شغل حقيقي، بس كنت هستخدم pandas عشان أنضّف الداتا." },
        { en: "That's a good question. Let me think for a second.", ar: "سؤال حلو. خليني أفكر ثانية." }
      ]
    }
  ],
  starters: [
    { en: "I use", ar: "بستخدم…" },
    { en: "The main difference is that", ar: "الفرق الأساسي إن…" },
    { en: "For example,", ar: "مثلاً…" },
    { en: "This helps the business", ar: "ده بيساعد البيزنس…" },
    { en: "In my last job, I", ar: "في شغلي اللي فات، أنا…" },
    { en: "As a result,", ar: "والنتيجة…" },
    { en: "That's a great question.", ar: "ده سؤال حلو." },
    { en: "Could you repeat the question, please?", ar: "ممكن تعيد السؤال لو سمحت؟" }
  ]
};
