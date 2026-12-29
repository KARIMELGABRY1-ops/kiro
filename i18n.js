/* KIRO — language layer. Arabic is the default; English is a written layer, not a translation. */
(function () {
  "use strict";
  var T = {
    /* V2 third pass */
    "الكود": "The code",
    "الإيميل أو رقم الموبايل": "Email or phone number",
    "متصفحك مش بيدعم الفيديو.": "Your browser can't play this video.",
    "حمّل الريل": "Download the reel",
    "متصفحك مش بيدعم تشغيل الفيديو.": "Your browser can't play this video.",
    "نزّله من هنا": "Download it here",
    "التسليم بياخد قد إيه؟": "How long does delivery take?",
    "الدفع إزاي؟": "How do I pay?",
    "أقدر أطلب تعديل زيادة بعد التعديلات المجانية؟": "Can I ask for one more revision after the free ones?",
    "السعر اللي مكتوب نهائي؟": "Is the listed price final?",
    "التعديلات المجانية إيه حكايتها؟": "What's the story with the free revisions?",
    "التسليم بيبقى إيه؟": "What does delivery look like?",
    "بتصمم إيه بالظبط في الباقة؟": "What exactly do you design in the package?",
    "أقدر أطلب حاجة مش في القائمة؟": "Can I order something that isn't on the list?",
    "الأسعار بالجنيه المصري؟": "Are prices in Egyptian pounds?",
    "من": "from",
    "عايز باقة كاملة؟": "Want the full package?",
    "عايز تشوف الشغل؟": "Want to see the work?",
    "عايز شغل زيه؟": "Want work like this?",
    /* --- V2 pages, second pass --- */
    "تصميم وهوية صفحات للمدرسين": "Page design and identity for teachers",
    "التسليم بياخد قد إيه؟": "How long does delivery take?",
    "الدفع إزاي؟": "How do I pay?",
    "أقدر أطلب تعديل زيادة بعد التعديلات المجانية؟": "Can I ask for one more revision after the free ones?",
    "فودافون كاش أو إنستاباي — مقدم 50% والباقي عند التسليم.": "Vodafone Cash or InstaPay — 50% deposit, the rest on delivery.",
    "عايز باقة كاملة؟": "Want the full package?",
    "متصفحك مش بيدعم تشغيل الفيديو.": "Your browser can't play this video.",
    "عايز تشوف الشغل؟": "Want to see the work?",
    "عايز شغل زيه؟": "Want work like this?",
    "بعتنالك كود على": "We sent a code to",
    ". اكتبه هنا.": ". Type it here.",
    "عندك حساب؟": "Already have an account?",
    "اكتب اسمك الأول": "Your first name",
    "رياضيات — ثانوية عامة": "Maths — secondary school",
    "مثلاً: محتاج 6 بوسترات لمادة التاريخ": "e.g. I need 6 posters for history",
    "اسمك زي ما يظهر على الصفحة": "Your name as it appears on the page",
    "عايز أطلب": "I'd like to order",
    /* --- V2 pages: English for the rebuilt copy --- */
    "تخطَّ إلى المحتوى": "Skip to content",
    "الباقات من 525 لـ 1,750 جنيه": "Packages from EGP 525 to 1,750",
    "والخدمات الفردية من 100 جنيه": "and single services from EGP 100",
    "شوف شغلنا": "See our work",
    "01 — الباقات": "01 — Packages",
    "هوية صفحة كاملة بسعر واحد.": "A full page identity at one price.",
    "الأسعار بالجنيه المصري، والسعر المشطوب جنبها هو سعر نفس الشغل من غير الباقة.": "Prices are in EGP, and the struck-through price is the same work without the package.",
    "1,050 جنيه": "EGP 1,050",
    "التسليم في 1–3 أيام عمل من استلام المحتوى ولينك الصفحة.": "Delivery in 1–3 working days from receiving the content and the page link.",
    "توفير 350": "save 350",
    "التسليم في 1–3 أيام عمل": "Delivery in 1–3 working days",
    "توفير 550": "save 550",
    "توفير 900": "save 900",
    "التسليم:": "Delivery:",
    "الدفع:": "Payment:",
    "02 — خدمات فردية": "02 — Single services",
    "مش محتاج باقة كاملة؟": "Don't need a full package?",
    "اطلب اللي محتاجه بس، بنفس الأسعار المكتوبة.": "Order only what you need, at the prices listed.",
    "بوستر واحد، تصميم أصلي وتسليم PDF": "One poster, original design, delivered as a print-ready PDF",
    "150 جنيه": "EGP 150",
    "الاتنين مع بعض، مقاسات فيسبوك": "Both together, at Facebook sizes",
    "400 جنيه": "EGP 400",
    "غلاف ملزمة": "Booklet cover",
    "جاهز للطباعة": "Print-ready",
    "100 جنيه": "EGP 100",
    "تنسيق صفحات الملازم": "Booklet page formatting",
    "السعر النهائي حسب كثافة المحتوى والجداول والمعادلات": "The final price depends on how dense the content is, and on the tables and equations",
    "من 20 جنيه / صفحة": "from EGP 20 / page",
    "03 — ريلز وفيديو": "03 — Reels and video",
    "فيديو ريلز لحد دقيقة.": "Reels up to a minute.",
    "السعر حسب الستايل اللي تختاره.": "The price follows the style you pick.",
    "اطلب ريل": "Order a reel",
    "لـ 850 جنيه": "to EGP 850",
    "لـ 1,200 جنيه": "to EGP 1,200",
    "هيستوريا — صفحة المدرس على فيسبوك": "Historia — the teacher's page on Facebook",
    "حمّل الريل": "Download the reel",
    "04 — تنسيق الملازم": "04 — Booklet formatting",
    "ملازمك جاهزة للطباعة.": "Print-ready booklets.",
    "بتنسيق مظبوط من أول مرة.": "Laid out right the first time.",
    "اطلب تنسيق": "Order formatting",
    "اطلب غلاف": "Order a cover",
    "تنسيق كتاب كامل من الغلاف للغلاف. كلّمنا ونقولك التفاصيل والسعر.": "Formatting a whole book, cover to cover. Message us and we'll tell you the details and the price.",
    "كلّمنا على واتساب": "Message us on WhatsApp",
    "05 — الحاسبة": "05 — Calculator",
    "احسب سعر البوسترات.": "Work out the poster price.",
    "06 — أعمالنا": "06 — Our work",
    "شغل حقيقي لمدرسين.": "Real work for teachers.",
    "بوسترات، ملازم، وهويات بصرية. كلها من إيد كيرو.": "Posters, booklets and visual identities. All made by KIRO.",
    "الكل": "All",
    "07 — ليه كيرو": "07 — Why KIRO",
    "أربع حاجات بتفرق.": "Four things that make a difference.",
    "— عن كيرو": "— About KIRO",
    "08 — طريقة الشغل": "08 — How we work",
    "من الطلب للتسليم.": "From order to delivery.",
    "09 — أسئلة": "09 — Questions",
    "أسئلة شائعة.": "Frequently asked questions.",
    "من 1 لـ 3 أيام عمل من استلام المحتوى ولينك الصفحة.": "1 to 3 working days from receiving the content and the page link.",
    "أيوه، تعديلين زيادة متاحين، وبعد كده بنتفق على الباقي.": "Yes, two more revisions are available, and after that we agree on the rest.",
    "10 — الطلب": "10 — Order",
    "خطوة واحدة وتبدأ.": "One step and you start.",
    "© 2026 KIRO Creative Agency · الأسعار بالجنيه المصري · الجيزة، مصر": "© 2026 KIRO Creative Agency · Prices in EGP · Giza, Egypt",
    "تخطَّ إلى الباقات": "Skip to packages",
    "أربع باقات، وسعر واحد واضح.": "Four packages, one clear price.",
    "السعر بالجنيه المصري، والسعر المشطوب جنبه هو نفس الشغل من غير الباقة. التسليم في 1–3 أيام عمل من استلام المحتوى ولينك الصفحة.": "Prices are in EGP. The struck-through price next to each one is the same work without the package. Delivery in 1–3 working days from receiving the content and the page link.",
    "محتاج حاجة واحدة بس؟": "Need just one thing?",
    "نفس الأسعار المكتوبة على الموقع، من غير باقة.": "The same prices listed on the site, without a package.",
    "تخطَّ إلى الخدمات": "Skip to services",
    "محتاج حاجة واحدة؟ خدها لوحدها.": "Need one thing? Take it on its own.",
    "نفس الأسعار المكتوبة على الموقع. اختار الخدمة، وهتفتحلك رسالة واتساب فيها الطلب.": "The same prices listed on the site. Pick the service and a WhatsApp message opens with your request.",
    "بوستر واحد، تصميم أصلي، تسليم PDF عالي الجودة ومقاس جاهز للسوشيال.": "One poster, original design, a high-quality PDF and a ready social size.",
    "الاتنين مع بعض، بمقاسات فيسبوك، وبستايل واحد.": "Both together, at Facebook sizes, in one style.",
    "غلاف جاهز للطباعة، ومقاس مظبوط للمطبعة.": "A print-ready cover, at the right size for the press.",
    "ريل بسيط": "Simple reel",
    "مونتاج وتصحيح ألوان وصوت، ونص خفيف على الفيديو.": "Editing, colour and sound correction, and light text on the video.",
    "من 350 جنيه": "from EGP 350",
    "ريل متوسط": "Medium reel",
    "B-rolls وانتقالات ديناميكية وكابشن متحرك.": "B-rolls, dynamic transitions and animated captions.",
    "من 600 لـ 850 جنيه": "from EGP 600 to 850",
    "ريل متقدم أو إعلاني": "Advanced or promo reel",
    "مونتاج سينمائي وموشن جرافيك وثامبنيل مصمم.": "Cinematic edit, motion graphics explaining the subject, and a designed thumbnail.",
    "من 900 لـ 1,200 جنيه": "from EGP 900 to 1,200",
    "تنسيق كتاب كامل": "Full book formatting",
    "من الغلاف للغلاف. ابعتلنا تفاصيل الكتاب ونرد عليك بالسعر.": "Cover to cover. Send us the book details and we come back with the price.",
    "اسأل عن السعر": "Ask for the price",
    "تخطَّ إلى الريلز": "Skip to reels",
    "ريلز بتتفرج عليها لآخرها.": "Reels you watch to the end.",
    "ثلاث درجات حسب الشغل اللي محتاجه: بسيط، متوسط، أو إعلاني. المدى المكتوب هو المدى اللي بتدفع فيه، والسعر النهائي بيتحدد على الطول والمحتوى.": "Three levels by the work you need: simple, medium, or promo. The range shown is the range you pay in, and the final price follows the length and the content.",
    "السعر النهائي حسب الطول والمحتوى": "The final price follows the length and the content",
    "مقدم 50% والباقي عند التسليم.": "50% deposit, the rest on delivery.",
    "اطلب الريل": "Order a reel",
    "مثال": "Example",
    "ريل لهيستوريا — 55 ثانية.": "The Historia reel — 55 seconds.",
    "مونتاج وموشن من شغل كيرو لصفحة المدرس. شغّله من هنا من غير ما تسيب الصفحة.": "Editing and motion by KIRO for a teacher's page. Play it here without leaving the page.",
    "نزّله من هنا": "Download it here",
    "تخطَّ إلى الملازم": "Skip to booklets",
    "ملازمك جاهزة للطباعة، من أول مرة.": "Print-ready booklets, right the first time.",
    "تنسيق مظبوط للصفحات والجداول والمعادلات، وغلاف جاهز للمطبعة.": "Clean formatting for pages, tables and equations, and a cover ready for the press.",
    "تصميم غلاف جاهز للطباعة، بمقاس مظبوط للمطبعة.": "A print-ready cover design, at the right size for the press.",
    "تنسيق كتاب كامل من الغلاف للغلاف. ابعتلنا تفاصيل الكتاب والسعر بيرجعلك في نفس اليوم.": "Formatting a whole book, cover to cover. Send us the details and the price comes back the same day.",
    "تخطَّ إلى الأعمال": "Skip to work",
    "الأعمال": "Work",
    "33 قطعة، كلها شغل حقيقي.": "33 pieces, all real work.",
    "هويات بصرية وبوسترات لصفحات مدرسين وسناتر. مفيش قطعة هنا من قالب جاهز، ومفيش صورة من موقع تاني.": "Visual identities and posters for teacher and centre pages. Nothing here is a template, and no image is taken from another site.",
    "اطلب": "Order",
    "تخطَّ إلى الأسئلة": "Skip to questions",
    "الأسئلة اللي بتتكرر.": "The questions that keep coming.",
    "لو سؤالك مش هنا، ابعتلنا على واتساب ونجاوبك.": "If your question isn't here, message us on WhatsApp and we'll answer.",
    "تخطَّ إلى الطلب": "Skip to order",
    "الطلب": "Order",
    "اختار، اكتب، وابعت.": "Pick, write, send.",
    "مفيش دفع على الموقع. بتفتحلك رسالة واتساب فيها طلبك كامل، وبنكمل مع بعض هناك.": "No payment on the site. A WhatsApp message opens with your whole request, and we carry on there.",
    "525 جنيه": "EGP 525",
    "650 جنيه": "EGP 650",
    "1,750 جنيه": "EGP 1,750",
    "بيانات الطلب": "Request details",
    "كل اللي بتحتاجه رسالة واحدة. لو مش متأكد من الباقة، اختار «مش متأكد لسه» واحنا نساعدك.": "Everything you need in one message. If you're not sure which package, pick \"Not sure yet\" and we'll help you choose.",
    "ادخل على حسابك.": "Sign in to your account.",
    "بالإيميل أو رقم الموبايل والباسورد. لو نسيت الباسورد، اكتب إيميلك واضغط «نسيت الباسورد؟».": "With your email or phone number and your password. If you've forgotten it, type your email and press \"Forgot password?\".",
    "الدخول بجوجل": "Sign in with Google",
    "افتح حساب جديد": "Create a new account",
    "افتح حساب مدرس.": "Open a teacher account.",
    "بنبعتلك كود على الإيميل تتأكد بيه، وبعدها بتدخل بالإيميل والباسورد اللي هتكتبه هنا.": "We send a code to your email to confirm it, then you sign in with the email and password you write here.",
    "كود الترشيح (اختياري)": "Referral code (optional)",
    "افتح الحساب": "Open the account",
    "تأكيد": "Confirm",
    "ابعت الكود تاني": "Send the code again",
    "التسجيل بجوجل": "Sign up with Google", "باقة الجنى — جنى ثمار": "Gana Package — Harvest Offer", "6 أماكن بس": "Only 6 spots", "الحق وبادر بالحجز": "Book early to claim one", "الباقات": "Packages", "خدمات فردية": "One-off services", "ريلز": "Reels", "ملازم": "Booklets", "أعمالنا": "Work", "أسئلة": "FAQ", "حساب جديد": "Sign up", "حسابي": "My account", "اطلب دلوقتي": "Order now", "سيب التصميم علينا.": "Leave the design to us.", "واتساب": "WhatsApp", "الخصوصية": "Privacy", "الأسعار بالجنيه المصري · الجيزة، مصر": "Prices in EGP · Giza, Egypt", "احسب سعر البوسترات": "Poster price calculator", "جاهز تبدأ؟": "Ready to start?", "جنيه": "EGP", "الاسم": "Name", "من 20": "from 20", "الدخول بحساب جوجل": "Continue with Google", "الاسم بالكامل": "Full name", "رقم الموبايل": "Phone number", "المادة": "Subject", "لينك صفحتك على فيسبوك": "Your Facebook page link", "كود ترشيح (لو حد قالك عليه)": "Referral code (if someone gave you one)", "الإيميل": "Email", "كل بوستر بتضيفه بيظهر قدامك. زوّد وشوف الإجمالي بيتغير على طول.": "Every poster you add shows up here. Add more and watch the total update.", "عدد البوسترات": "Number of posters", "1 – 5 بوسترات": "1 – 5 posters", "150 جنيه للبوستر": "EGP 150 per poster", "6 – 20 بوستر": "6 – 20 posters", "100 جنيه للبوستر": "EGP 100 per poster", "أكتر من 20": "More than 20", "75 جنيه للبوستر": "EGP 75 per poster", "سعر البوستر: 150 جنيه": "Poster price: EGP 150", "الإجمالي": "Total", "كمّل الطلب": "Continue to order", "الباقات الأكبر أو المخصصة بتتفق على واتساب — ابعتلنا التفاصيل وإحنا نرد عليك.": "Bigger or custom packages are arranged on WhatsApp. Send us the details and we'll reply with a price.", "أسئلة شائعة": "Frequently asked questions", "السعر اللي مكتوب نهائي؟": "Is the listed price final?", "أيوه. الباقات بسعرها المكتوب، والخدمات الفردية بسعرها المكتوب. اللي بيتغير بس هو تنسيق الملازم، لأن سعر الصفحة بيتحدد حسب كثافة المحتوى والجداول والمعادلات.": "Yes. Packages and one-off services cost exactly what's listed. The only variable is booklet formatting, because the per-page price depends on how dense the content is, and on tables and equations.", "التعديلات المجانية إيه حكايتها؟": "How do the free revisions work?", "كل باقة فيها عدد تعديلات مجانية مكتوب جنبها: تعديلين في «انطلاقة الترم»، و3 في «الانتشار والتميز»، وتعديلات مرنة في «البراند المتكامل».": "Each package lists its free revisions: two in Term Kickoff, three in Reach & Distinction, and flexible revisions in Full Brand.", "التسليم بيبقى إيه؟": "What do I receive?", "PDF عالي الجودة جاهز للطباعة، ومقاسات جاهزة للسوشيال ميديا. مفيش ملفات Word أو Excel — الشغل كله على Adobe.": "A print-ready, high-quality PDF plus social-ready sizes. No Word or Excel files. Everything is built in Adobe.", "بتصمم إيه بالظبط في الباقة؟": "What exactly do you design in a package?", "صورة بروفايل وغلاف للصفحة، وبوسترات إعلانية وتعليمية، ومقاسات ستوري للبوسترات حسب الباقة، وقوالب جاهزة زي قالب الأسئلة والأجوبة.": "A profile photo and cover, promo and teaching posters, story versions of the posters where the package includes them, and ready templates such as the Q&A template.", "أقدر أطلب حاجة مش في القائمة؟": "Can I order something that isn't listed?", "ابعتلنا على واتساب وقولنا محتاج إيه، ونرد عليك بالسعر.": "Message us on WhatsApp with what you need and we'll come back with a price.", "الأسعار بالجنيه المصري؟": "Are prices in Egyptian pounds?", "أيوه، كل الأسعار بالجنيه المصري (جنيه).": "Yes, every price is in Egyptian pounds (EGP).", "هيستوريا — Historia": "Historia", "هوية صفحة كاملة بسعر واحد. الأسعار بالجنيه المصري، والسعر اللي جنبها هو سعر نفس الشغل من غير الباقة.": "A full page identity at one flat price. Prices are in EGP, and the figure next to it is what the same work costs outside the package.", "خصم 50% لبداية الترم": "50% off for the start of term", "باقة الجنى": "Gana Package", "هوية صفحة كاملة بسعر نص، لعدد محدود — أماكن بس.": "A full page identity at half price, for a limited run of six spots.", "8 بوسترات": "8 posters", "صورة بروفايل احترافية": "Professional profile photo", "غلاف للصفحة": "Page cover", "اطلب الباقة": "Order this package", "بدل": "was", "أماكن بس": "spots", "الحجز بالأولوية لحد ما الأماكن الستة تكتمل.": "First come, first served, until all six spots are taken.", "انطلاقة الترم": "Term Kickoff", "لصفحة محتاجة تبدأ بشكل محترم.": "For a page that needs a proper start.", "توفير 350 جنيه": "Save EGP 350", "4 بوسترات إعلانية": "4 promo posters", "تعديلين مجانًا": "Two free revisions", "الأكثر طلبًا": "Most booked", "الانتشار والتميز": "Reach & Distinction", "لصفحة عايزة تظهر بستايل ثابت طول الترم.": "For a page that should look consistent all term.", "توفير 550 جنيه": "Save EGP 550", "صورة بروفايل + غلاف": "Profile photo + cover", "8 بوسترات إعلانية وتعليمية": "8 promo and teaching posters", "قالب أسئلة وأجوبة ثابت": "A fixed Q&A template", "مقاسات ستوري لـ 3 بوسترات مجانًا": "Story sizes for 3 posters, free", "3 تعديلات مجانًا": "Three free revisions", "البراند المتكامل": "Full Brand", "لصفحة بتبني اسم، مش بس بوستات.": "For a page building a name, not just posting.", "توفير 900 جنيه": "Save EGP 900", "15 بوستر إعلاني وتعليمي": "15 promo and teaching posters", "بالِت ألوان وخطوط ثابتة": "A fixed colour palette and type system", "مقاسات ستوري لـ 5 بوسترات": "Story sizes for 5 posters", "أولوية في التنفيذ وتعديلات مرنة": "Priority turnaround and flexible revisions", "مش محتاج باقة كاملة؟ اطلب اللي محتاجه بس.": "Don't need a full package? Order only what you need.", "تصميم بوستر": "Poster design", "صورة بروفايل + غلاف الصفحة": "Profile photo + page cover", "غلاف ملزمة جاهز للطباعة": "Print-ready booklet cover", "تنسيق صفحات ملزمة": "Booklet page formatting", "ريلز وفيديو": "Reels & video", "فيديو ريلز لحد دقيقة، والسعر حسب الستايل اللي تختاره.": "Reels up to one minute. The price depends on the style you pick.", "بسيط": "Simple", "من 350": "from 350", "قص ولصق": "Cut and assemble", "تصحيح ألوان وصوت": "Colour and audio correction", "نص خفيف على الفيديو": "Light on-screen text", "متوسط": "Mid", "انتقالات ديناميكية": "Dynamic transitions", "كابشن متحرك": "Animated captions", "متقدم أو إعلاني": "Advanced / ad-style", "مونتاج سينمائي": "Cinematic edit", "موشن جرافيك وشرح للمادة": "Motion graphics and lesson explainers", "ثامبنيل مصمم": "Designed thumbnail", "شغل حقيقي": "Real work", "ريل لهيستوريا": "The Historia reel", "55 ثانية، مونتاج وموشن من شغل كيرو لصفحة المدرس. شغّله من هنا من غير ما تسيب الصفحة.": "55 seconds of editing and motion we made for a teacher's page. Play it here without leaving the page.", "صفحة المدرس على فيسبوك": "The teacher's page on Facebook", "متصفحك مش بيدعم الفيديو.": "Your browser can't play video.", "تنسيق الملازم": "Booklet formatting", "ملازمك جاهزة للطباعة، بتنسيق مظبوط من أول مرة.": "Print-ready booklets, laid out right the first time.", "تنسيق الصفحات الداخلية": "Inner page formatting", "السعر النهائي بيتحدد حسب كثافة المحتوى، والجداول، والمعادلات، والرسومات.": "The final price depends on how dense the content is, and on tables, equations and diagrams.", "غلاف الملزمة": "Booklet cover", "تصميم غلاف جاهز للطباعة.": "A print-ready cover design.", "قريبًا — مش متاح للحجز دلوقتي": "Coming soon. Not bookable yet.", "كتب وملازم كاملة": "Full books and booklets", "تنسيق كتاب كامل من الغلاف للغلاف. بنجهزه، وهنعلن عنه هنا أول ما يبقى متاح.": "Full book formatting, cover to cover. We're building it and will announce it here as soon as it's ready.", "شغل حقيقي لمدرسين: بوسترات، ملازم، وهويات بصرية. كلها من إيد كيرو.": "Real work for teachers: posters, booklets and visual identities, all made by KIRO.", "المجموعة كاملة على Behance": "The full collection on Behance", "خطوة واحدة وتبدأ": "One step and you're started", "ابعت طلبك،ونبدأ على طول.": "Send your request,<br>and we start right away.", "اختار الباقة أو الخدمة، واملأ الخانات. هتفتحلك رسالة واتساب جاهزة بكل التفاصيل.": "Pick a package or service, fill in the fields, and a ready WhatsApp message opens with all the details.", "المادة اللي بتدرّسها": "What you teach", "لينك صفحتك": "Your page link", "الباقة أو الخدمة": "Package or service", "أي تفاصيل تحب تضيفها": "Anything else you want to add", "ابعتها على واتساب": "Send it on WhatsApp", "بالضغط، هتفتح رسالة واتساب فيها بياناتك — مش بنخزّن حاجة على الموقع.": "This opens a WhatsApp message with your details. Nothing is stored on the site.", "الصفحة مش موجودة — KIRO Creative Agency": "Page not found — KIRO Creative Agency", "الصفحة دي مش موجودة.": "This page doesn't exist.", "ارجع للرئيسية": "Back to home", "حساب المدرس — KIRO Creative Agency": "Teacher account — KIRO Creative Agency", "حساب المدرس": "Teacher account", "ادخل تشوف باقتك ونقاطك وكود الترشيح بتاعك.": "Sign in to see your package, points and referral code.", "بنجهّز حسابك…": "Loading your account…", "ادخل بحسابك": "Sign in", "تقدر تدخل بحساب جوجل أو بالإيميل والباسورد اللي عملت بيهم الحساب. مش بنشوف باسورد ولا بنبعت رسايل من حسابك.": "Sign in with Google, or with the email and password you signed up with. We never see your password and never send messages from your account.", "بالدخول انت موافق على .": "By signing in you agree to the <a href=\"privacy.html\">privacy policy</a>.", "كمّل بياناتك": "Complete your details", "لسه معندناش حساب ليك. املا الخانات دي ونجهّز لوحتك.": "We don't have a profile for you yet. Fill these in and we'll set up your dashboard.", "احفظ بياناتي": "Save my details", "النقاط": "Points", "ترشيحات اتأكدت": "Confirmed referrals", "مكافآت": "Rewards", "باقات نشطة": "Active packages", "كود الترشيح بتاعك": "Your referral code", "انسخ الكود": "Copy code", "انسخ اللينك": "Copy link", "ابعت اللينك لمدرس لسه بيعمل حساب، أو ابعت الكود لمدرس عنده حساب خليه يفعّله من صفحته. الترشيح بيتسجل باسمك على طول، والنقطة بتتحسبلك بعد ما الدفع يتأكد.": "Send the link to a teacher who hasn't signed up yet, or send the code to one who has and ask them to activate it from their account. The referral is recorded to you right away, and the point lands once the payment is confirmed.", "عندك كود من مدرس تاني؟ اكتبه وفعّله": "Got a code from another teacher? Enter it and activate", "فعّل الكود": "Activate code", "الترشيحات اللي جاية منك": "Referrals from you", "مفيش ترشيحات لسه.": "No referrals yet.", "عروضك": "Your offers", "مفيش عروض لسه.": "No offers yet.", "باقاتك": "Your packages", "مفيش باقات لسه.": "No packages yet.", "مكافآتك": "Your rewards", "مفيش مكافآت لسه.": "No rewards yet.", "لوحة الإدارة": "Admin panel", "ترشيحات مستنية التأكيد": "Referrals awaiting confirmation", "أكّد الترشيح بعد ما الدفع يتأكد. اختار الباقة واكتب المبلغ اللي اتدفع، والنقطة بتتحسب للمدرس اللي رشّح لوحده.": "Confirm a referral once the payment clears. Pick the package, enter the amount paid, and the point goes to the teacher who referred them.", "مفيش ترشيحات مستنية.": "No referrals waiting.", "منح خدمة مقابل ١٠ نقاط": "Grant a service for 10 points", "امنح الخدمة": "Grant service", "كوبونات": "Coupons", "أنشئ كوبون": "Create coupon", "مفيش كوبونات لسه.": "No coupons yet.", "الرسالة الجاهزة للكوبون": "Ready-made coupon message", "انسخ الرسالة": "Copy message", "عرض لمدرس": "Offer for a teacher", "احفظ العرض": "Save offer", "خصم لمدرس": "Discount for a teacher", "احفظ الخصم": "Save discount", "كل المدرسين": "All teachers", "الموبايل": "Phone", "الباقة": "Package", "الحالة": "Status", "الصفحة": "Page", "خروج": "Sign out", "احسب سعر البوسترات — KIRO Creative Agency": "Poster price calculator — KIRO Creative Agency", "أسئلة شائعة — KIRO Creative Agency": "FAQ — KIRO Creative Agency", "KIRO Creative Agency — سيب التصميم علينا": "KIRO Creative Agency — Leave the design to us", "تصميم وهوية صفحات للمدرسين · أسعار واضحة": "Design and identity for teacher pages · Clear prices", "سيب التصميم": "Leave the design", "علينا": "to us.", "وإنت اشرح.": "You just teach.", "باقات هوية كاملة لصفحة المدرس: صورة بروفايل وغلاف، بوسترات إعلانية وتعليمية، مقاسات ستوري، وتعديلات مجانية. تصميم أصلي وتسليم PDF جاهز للطباعة.": "Complete identity packages for a teacher's page: profile photo and cover, promo and teaching posters, story sizes, and free revisions. Original design, delivered as a print-ready PDF.", "شوف الباقات": "See packages", "اطلب باقة": "Order a package", "من 525 جنيه": "from EGP 525", "تصميم أصلي": "Original design", "تسليم جاهز للطباعة": "Print-ready delivery", "هوية صفحة كاملة": "Full page identity", "بوسترات إعلانية وتعليمية": "Promo and teaching posters", "مقاسات ستوري": "Story sizes", "تسليم PDF جاهز للطباعة": "Print-ready PDF delivery", "اشتغلنا مع مدرسين وسناتر": "Teachers and centres we've worked with", "مدرس": "Teacher", "صفط VIP": "Saft VIP", "سنتر": "Centre", "سنتر الفاروق التعليمي": "Al Farouk Education Centre", "مركز الأوائل التعليمي": "Al Awael Education Centre", "بعض التصميمات على الصفحات دي مش من شغل كيرو — بنعرضها عشان تعرف المدرس والسنتر على الأرض، مش عشان ننسب الشغل كله لنفسنا.": "Some of the designs on these pages aren't KIRO's. We show them so you can see the teachers and centres we work with, not to claim all of it as ours.", "ريل هيستوريا": "The Historia reel", "55 ثانية · مونتاج وموشن": "55 seconds · edit and motion", "شوف كل الأعمال": "See all work", "ليه كيرو": "Why KIRO", "تصميم من مصمم، مش قالب": "Designed by a designer, not a template", "شغل كيرو كله تصميم أصلي، والبورتفوليو مفتوح تشوفه قبل ما تدفع مليم.": "Every piece KIRO makes is original, and the portfolio is open so you can look before you pay a pound.", "الشغل كله على Adobe: InDesign وPhotoshop وIllustrator. التسليم PDF عالي الجودة جاهز للمطبعة.": "Everything is built in Adobe: InDesign, Photoshop and Illustrator. Delivery is a high-quality, press-ready PDF.", "أسعار مكتوبة": "Prices in writing", "السعر قدامك من الأول، ومفيش مفاجآت بعد الشغل. والتعديلات المجانية مكتوبة في كل باقة.": "You see the price up front, with no surprises after the work. Free revisions are listed on every package.", "متخصصين في المدرسين": "Built for teachers", "بنفهم موسم الحجز والمراجعات، وبنكلّم الطالب والولي بلغة المدرس.": "We know the booking season and the revision rush, and we speak to students and parents in a teacher's language.", "طريقة الشغل": "How it works", "اختار الباقة": "Pick a package", "شوف الباقات والخدمات الفردية، واختار اللي على قد شغلك.": "Look through the packages and one-off services and pick what fits your page.", "ابعت طلبك": "Send your request", "ابعتلنا بياناتك ومادتك ولينك صفحتك على واتساب.": "Send us your details, your subject and your page link on WhatsApp.", "التنفيذ": "Design", "بنصمم ونسلّم، والتعديلات المجانية متاحة في كل باقة.": "We design and deliver, with free revisions included in every package.", "التسليم": "Delivery", "ملفات PDF عالية الجودة جاهزة للطباعة، ومقاسات جاهزة للسوشيال.": "High-quality print-ready PDFs, plus sizes ready for social.", "أو كلّمنا على واتساب:": "Or message us on WhatsApp:", "الدخول — KIRO Creative Agency": "Log in — KIRO Creative Agency", "هوية بصرية تخلي مدرسك يبان مختلف.": "A visual identity that makes your page stand apart.", "باقات وخدمات بأسعار واضحة": "Packages and services with clear prices", "نقاط ومكافآت على الترشيح": "Points and rewards for referrals", "متابعة باقتك من حسابك": "Track your package from your account", "ع": "ع", "أهلاً بيك تاني": "Welcome back", "ادخل بحسابك وكمّل رحلتك مع كيرو.": "Sign in to pick up where you left off.", "افتكرني": "Remember me", "نسيت الباسورد؟": "Forgot password?", "دخول": "Log in", "أو ادخل بـ": "or continue with", "معندكش حساب؟": "No account yet?", "اعمل حساب": "Sign up", "تنسيق الملازم — KIRO Creative Agency": "Booklet formatting — KIRO Creative Agency", "اطلب باقة — KIRO Creative Agency": "Order a package — KIRO Creative Agency", "أو كلّمنا على واتساب: 0105 566 3606": "Or message us on WhatsApp: 0105 566 3606", "الباقات — KIRO Creative Agency": "Packages — KIRO Creative Agency", "سياسة الخصوصية — KIRO Creative Agency": "Privacy policy — KIRO Creative Agency", "سياسة الخصوصية": "Privacy policy", "إيه اللي بنحفظه عنك، ومين بيشوفه، وإزاي تطلب مسحه.": "What we store about you, who can see it, and how to have it deleted.", "موقع KIRO Creative Agency بيستخدم حساب جوجل عشان يعرف مين انت وانت داخل على صفحة حسابك. مش بنطلب منك باسورد، ومش بنبعت رسايل من حسابك، ومش بنشوف رسايلك.": "The KIRO Creative Agency site uses Google sign-in to know who you are when you open your account page. We never ask for your password, never send messages from your account, and never read your messages.", "بنحفظ إيه": "What we store", "الاسم والإيميل اللي جايين من حساب جوجل.": "The name and email that come from your Google account.", "رقم الموبايل والمادة ولينك صفحتك، لو انت كتبتهم بنفسك.": "Your phone number, subject and page link, if you entered them yourself.", "الباقات اللي حجزتها وقيمتها وحالتها.": "The packages you booked, their value and their status.", "النقاط وكود الترشيح والترشيحات اللي جت من كودك.": "Your points, referral code and the referrals that came from it.", "المكافآت اللي طلبتها.": "The rewards you claimed.", "التقييمات اللي تكتبها، بعد ما نراجعها.": "Reviews you write, once we've checked them.", "مين بيشوف إيه": "Who sees what", "انت بس بتشوف بياناتك: باقتك ونقاطك وكودك ومكافآتك.": "Only you see your data: your package, points, code and rewards.", "محدش من المدرسين التانيين بيشوف بياناتك، وقاعدة البيانات بتمنع ده على مستوى الجدول نفسه.": "No other teacher can see your data. The database blocks it at the table level.", "إحنا بنشوف البيانات عشان ننفّذ الطلبات ونحسب النقاط.": "We see the data to fulfil orders and count points.", "التقييم اللي بتكتبه بيظهر للناس بعد المراجعة، واسمك بس اللي بيظهر معاه.": "A review you write goes public after we check it, and only your name appears with it.", "بنحفظها فين": "Where it's stored", "البيانات محفوظة على Supabase، والموقع نفسه مستضاف على GitHub Pages. مفيش بيع ولا مشاركة مع أطراف تالتة للإعلانات.": "Data is stored on Supabase and the site itself is hosted on GitHub Pages. Nothing is sold or shared with third parties for advertising.", "عايز تمسح بياناتك": "Deleting your data", "ابعت رسالة واتساب على واكتب «امسح بياناتي». بنمسح حسابك وكل اللي متعلق بيه خلال 7 أيام، إلا لو فيه طلب شغل لسه ماشي محتاجين نحتفظ بيه لحد ما يخلص.": "Send a WhatsApp message and write \"delete my data\". We remove your account and everything attached to it within 7 days, unless a job is still running and we need to keep it until it is done.", "عايز تعرف عندك إيه": "Seeing what we hold", "نفس الرقم: ابعت «عايز أشوف بياناتي» وهنبعتلك نسخة من اللي محفوظ عنك.": "Same number: send \"I want to see my data\" and we will send you a copy of what we hold.", "آخر تحديث: ديسمبر 2026.": "Last updated: December 2026.", "ريلز وفيديو — KIRO Creative Agency": "Reels & video — KIRO Creative Agency", "خدمات فردية — KIRO Creative Agency": "One-off services — KIRO Creative Agency", "إنشاء حساب — KIRO Creative Agency": "Create an account — KIRO Creative Agency", "حسابك عند كيرو": "Your KIRO account", "اعمل حساب تشوف باقتك ونقاطك وكود الترشيح بتاعك، وتتابع كل حاجة من مكان واحد.": "Create an account to see your package, points and referral code, and follow everything in one place.", "ليه تعمل حساب؟": "Why create an account?", "ابعت لأصحابك المدرسين، وكل واحد يحجز بيه بيتحسبلك.": "Send your referral link to other teachers; every one who books through it counts for you.", "10 نقاط = خدمة مجانية من اختيارك.": "10 points = a free service of your choice.", "تعرف حجزت إيه ووصل لفين من غير ما تسأل.": "See what you booked and where it's up to, without asking.", "الترشيح من اللينك بيتحسب بعد تأكيد الدفع، والكود اللي بتفعّله بيتحسب على طول.": "A referral from your link counts once the payment is confirmed; a code someone activates counts immediately.", "إنشاء حساب جديد": "Create a new account", "الباسورد": "Password", "اعمل حسابي": "Create my account", "أو": "or", "سجّل بجوجل في خطوة واحدة": "Sign up with Google in one step", "بالدخول انت موافق على . بنبعتلك رسالة تأكيد على الإيميل قبل ما الحساب يشتغل.": "By signing up you agree to the <a href=\"privacy.html\">privacy policy</a>. We email you a confirmation link before the account goes live.", "عندك حساب بالفعل؟": "Already have an account?", "أعمالنا — KIRO Creative Agency": "Work — KIRO Creative Agency", "هويات بصرية": "Visual identities", "من مجموعة كيرو على Behance": "From KIRO's collection on Behance", "هوية بصرية": "Visual identity", "بوسترات مدرسين": "Teacher posters", "اضغط على أي تصميم تشوفه كبير": "Tap any piece to see it large", "بوستر — أماني منصور": "Poster — Amani Mansour", "بوستر — قاسم": "Poster — Qassem", "بوستر — اسامه رفعت": "Poster — Osama Refaat", "بوستر مدرس": "Teacher poster", "بالدخول انت موافق على": "By signing in you agree to the", ". بنبعتلك رسالة تأكيد على الإيميل قبل ما الحساب يشتغل.": ". We email you a confirmation link before the account goes live.", "ادخل من هنا": "Sign in here", "هوية صفحة كاملة بسعر نص، لعدد محدود — أماكن بس.6": "A full page identity at half price, for a limited run of 6 spots.", "جنيه1,050": "EGP 1,050", "أماكن بس6": "6 spots", "السعر النهائي حسب كثافة المحتوى والجداول والمعادلات والرسومات": "Final price depends on content density, tables, equations and diagrams", "جنيه / صفحة": "EGP / page", "مش متأكد لسه": "Not sure yet", "باقة الجنى — 525 جنيه (6 أماكن بس)": "Gana Package — EGP 525 (6 spots only)", "انطلاقة الترم — 650 جنيه": "Term Kickoff — EGP 650", "الانتشار والتميز — 1,050 جنيه": "Reach & Distinction — EGP 1,050", "البراند المتكامل — 1,750 جنيه": "Full Brand — EGP 1,750", "تصميم بوستر — 150 جنيه": "Poster design — EGP 150", "بروفايل + غلاف — 400 جنيه": "Profile + cover — EGP 400", "ريلز / فيديو": "Reels / video", "تنسيق ملزمة": "Booklet formatting", "ابعت رسالة واتساب على واكتب «امسح بياناتي». بنمسح حسابك وكل اللي متعلق بيه خلال 7 أيام، إلا لو فيه طلب شغل لسه ماشي محتاجين نحتفظ بيه لحد ما يخلص.201055663606": "Send a WhatsApp message to <a href=\"https://wa.me/201055663606\" target=\"_blank\" rel=\"noopener\">201055663606</a> and write \"delete my data\". We remove your account and everything attached to it within 7 days, unless a job is still running and we need to keep it until it is done.", "كود ترشيح خاص بيك": "Your own referral code", "نقاط تتحول لمكافآت": "Points that turn into rewards", "باقتك وحالتها": "Your package and its status", "سجّل بجوجل في خطوة واحدة G": "Sign up with Google in one step", "هوية صفحة كاملة بسعر نص، لعدد محدود —": "A full page identity at half price, for a limited run of", "أماكن بس.": "spots.", "ابعت رسالة واتساب على": "Send a WhatsApp message to", "واكتب «امسح بياناتي». بنمسح حسابك وكل اللي متعلق بيه خلال 7 أيام، إلا لو فيه طلب شغل لسه ماشي محتاجين نحتفظ بيه لحد ما يخلص.": "and write \"delete my data\". We remove your account and everything attached to it within 7 days, unless a job is still running and we need to keep it until it is done.", "الدخول": "Log in", "مش عارف تختار؟": "Not sure which one?", "املأ الفورم": "Fill in the order form", "واحنا نساعدك تختار.": "and we'll help you pick.", "مفيش مدرسين": "No teachers", "مفيش خدمات": "No services", "مفيش مدرسين لسه.": "No teachers yet.", "بالدخول انت موافق على . بنبعتلك كود على إيميلك، وبيه بيفتح حسابك على طول.": "By signing up you agree to the <a href=\"privacy.html\">privacy policy</a>. We email you a code, and that code opens your account." };
  Object.assign(T, {"شغالين معاهم من بداية 2027": "Working with us from the start of 2027", "قايمة 2027 بتتجهّز": "The 2027 list is being prepared", "لغة عربية": "Arabic", "برمجة": "Programming", "تاريخ": "History"});
  var A = { "اكتب اسمك الأول": "Your first name", "رياضيات — ثانوية عامة": "Maths — secondary school", "مثلاً: محتاج 6 بوسترات لمادة التاريخ": "e.g. I need 6 posters for history", "اسمك زي ما يظهر على الصفحة": "Your name as it appears on the page", "01xxxxxxxxx": "01xxxxxxxxx", "https://facebook.com/...": "https://facebook.com/...", "ادخل بحساب جوجل تشوف باقتك ونقاطك وكود الترشيح بتاعك.": "Sign in with Google to see your package, points and referral code.", "حساب المدرس — KIRO Creative Agency": "Teacher account — KIRO Creative Agency", "باقات تصميم وهوية صفحات المدرسين بأسعار واضحة بالجنيه المصري.": "Design and identity packages for teacher pages, with clear prices in EGP.", "عرض باقة الجنى": "View the Gana package", "العربي / English": "Arabic / English", "تبديل الوضع الليلي": "Toggle dark mode", "دارك / لايت": "Dark / light", "القائمة": "Menu", "مثال: رياضيات": "e.g. Maths", "ملاحظة (اختياري)": "Note (optional)", "الكود": "Code", "٪ الخصم": "% discount", "اسم العرض": "Offer title", "٪ (اختياري)": "% (optional)", "مبلغ بالجنيه (اختياري)": "Amount in EGP (optional)", "احسب سعر البوسترات: 150 جنيه للبوستر من 1 لـ 5، و100 جنيه من 6 لـ 20، و75 جنيه فوق 20.": "Poster prices: EGP 150 each for 1–5, EGP 100 for 6–20, EGP 75 above 20.", "احسب سعر البوسترات — KIRO Creative Agency": "Poster price calculator — KIRO Creative Agency", "بوستر أقل": "One fewer poster", "بوستر أكتر": "One more poster", "أسئلة عن الأسعار، التعديلات المجانية، والتسليم في باقات KIRO.": "Answers on prices, free revisions and delivery in KIRO packages.", "أسئلة شائعة — KIRO Creative Agency": "FAQ — KIRO Creative Agency", "باقات تصميم وهوية صفحات المدرسين بأسعار واضحة بالجنيه المصري، وتصميم بوسترات وريلز وتنسيق ملازم جاهزة للطباعة.": "Design and identity packages for teacher pages with clear prices in EGP, plus poster design, reels and print-ready booklet formatting.", "KIRO Creative Agency — سيب التصميم علينا": "KIRO Creative Agency — Leave the design to us", "مدرسين وسناتر اشتغلنا معاهم": "Teachers and centres we've worked with", "هيستوريا — Historia": "Historia", "صفط VIP": "Saft VIP", "سنتر الفاروق التعليمي": "Al Farouk Education Centre", "مركز الأوائل التعليمي": "Al Awael Education Centre", "ريل هيستوريا — Historia": "The Historia reel", "من مجموعة هويات بصرية على Behance": "From the visual identity collection on Behance", "اسمك": "Your name", "مثال: رياضيات — ثانوية عامة": "e.g. Maths — final year secondary", "مثال: عايز أبدأ بصفحة جديدة لمادة جديدة": "e.g. I want to start a new page for a new subject", "ادخل بحسابك على كيرو بالإيميل أو رقم الموبايل أو حساب جوجل.": "Sign in to KIRO with your email, phone number or Google account.", "الدخول — KIRO Creative Agency": "Log in — KIRO Creative Agency", "الإيميل أو رقم الموبايل": "Email or phone number", "الباسورد": "Password", "إظهار الباسورد": "Show password", "تنسيق صفحات الملازم من 20 جنيه للصفحة، وغلاف الملزمة 100 جنيه، وتسليم PDF جاهز للطباعة.": "Booklet page formatting from EGP 20 a page, booklet cover EGP 100, delivered as a print-ready PDF.", "تنسيق الملازم — KIRO Creative Agency": "Booklet formatting — KIRO Creative Agency", "ابعت طلبك في خطوة واحدة: اختار الباقة أو الخدمة، وهتفتحلك رسالة واتساب جاهزة.": "Send your request in one step: pick a package or service and a ready WhatsApp message opens.", "اطلب باقة — KIRO Creative Agency": "Order a package — KIRO Creative Agency", "باقة الجنى 525 جنيه، انطلاقة الترم 650 جنيه، الانتشار والتميز 1,050 جنيه، البراند المتكامل 1,750 جنيه. أسعار بالجنيه المصري.": "Gana package EGP 525, Term Kickoff EGP 650, Reach & Distinction EGP 1,050, Full Brand EGP 1,750. Prices in EGP.", "الباقات — KIRO Creative Agency": "Packages — KIRO Creative Agency", "إيه اللي بنحفظه عنك في موقع KIRO، مين بيشوفه، وإزاي تطلب مسحه.": "What the KIRO site stores about you, who can see it, and how to have it deleted.", "سياسة الخصوصية — KIRO Creative Agency": "Privacy policy — KIRO Creative Agency", "ريلز لحد دقيقة: بسيط من 350 جنيه، متوسط 600–850 جنيه، متقدم أو إعلاني 900–1,200 جنيه.": "Reels up to a minute: Simple from EGP 350, Mid EGP 600–850, Advanced / ad-style EGP 900–1,200.", "ريلز وفيديو — KIRO Creative Agency": "Reels & video — KIRO Creative Agency", "تصميم بوستر 150 جنيه، بروفايل وغلاف 400 جنيه، غلاف ملزمة 100 جنيه، تنسيق صفحات من 20 جنيه.": "Poster design EGP 150, profile and cover EGP 400, booklet cover EGP 100, page formatting from EGP 20.", "خدمات فردية — KIRO Creative Agency": "One-off services — KIRO Creative Agency", "اعمل حساب مدرس عند كيرو: كود ترشيح ونقاط ومكافآت ومتابعة باقتك.": "Create a teacher account at KIRO: referral code, points, rewards and package tracking.", "إنشاء حساب — KIRO Creative Agency": "Create an account — KIRO Creative Agency", "رياضيات": "Maths", "8 حروف على الأقل": "At least 8 characters", "شغل كيرو لمدرسين: بوسترات، ملازم، وهويات بصرية.": "KIRO's work for teachers: posters, booklets and visual identities.", "أعمالنا — KIRO Creative Agency": "Work — KIRO Creative Agency", "بوستر مدرس — أماني منصور": "Teacher poster — Amani Mansour", "بوستر مدرس — قاسم": "Teacher poster — Qassem", "بوستر مدرس — اسامه رفعت": "Teacher poster — Osama Refaat", "بوستر مدرس": "Teacher poster", "عرض التصميم": "View design", "إغلاق": "Close", "السابق": "Previous", "التالي": "Next", "الدخول": "Log in" };
  var J = { "السلام عليكم، عايز عرض سعر لباقة إدارة صفحة.": "Hello, I'd like a quote for a page management package.", "الاسم: ": "Name: ", "المادة: ": "Subject: ", "الصفحة: ": "Page: ", "الباقة: ": "Package: ", "مش متأكد لسه": "Not sure yet", "ملاحظات: ": "Notes: ", "سعر البوستر: ": "Poster price: ", " جنيه": " EGP", "عايز ": "I want ", " بوستر — الإجمالي ": " posters, total ", " جنيه حسب الحاسبة.": " EGP from the calculator.", "اكتب الإيميل أو رقم الموبايل والباسورد.": "Enter your email or phone number and your password.", "مفيش حساب بالرقم ده. جرّب الإيميل أو اعمل حساب جديد.": "No account with that number. Try your email or create an account.", "الإيميل أو الباسورد مش صح. جرّب تاني.": "That email or password is not right. Try again.", "الباسورد مش صح. جرّب تاني.": "That password is not right. Try again.", "تمام، بننقلك لحسابك…": "All good, taking you to your account…", "اكتب إيميلك في الخانة الأولانية الأول، وبعدها اضغط نسيت الباسورد.": "Type your email in the first field, then press forgot password.", "بعتنا رسالة فيها لينك تغيير الباسورد على إيميلك.": "We sent a password reset link to your email.", "مش قادرين نبعت الرسالة دلوقتي.": "We could not send that email right now.", "الدخول بجوجل مش شغال دلوقتي.": "Google sign-in is not working right now.", "بنجهّز…": "Working…", "مدرس": "Teacher", "انت جاي بترشيح من ": "You came from a referral by ", " — الترشيح هيتسجل باسمه لما تعمل الحساب.": ". The referral is recorded to them when you create your account.", "كود الترشيح ": "Referral code ", " هيتسجل مع حسابك.": " will be attached to your account.", "التسجيل بجوجل مش شغال دلوقتي: ": "Google sign-up isn't working right now: ", "لحظة…": "One moment…", "بعتنا رسالة تأكيد على ": "We sent a confirmation email to ", ". افتحها واضغط اللينك، وبعدها ادخل على حسابك.": ". Open it, tap the link, then sign in to your account.", "حصلت مشكلة، جرّب تاني.": "Something went wrong. Try again.", "انت داخل بالفعل. تقدر تروح لحسابك على طول.": "You're already signed in. You can go straight to your account.", "قيد المراجعة": "Under review", "معتمد": "Approved", "موقوف": "Paused", "مستني الدفع": "Awaiting payment", "اتأكد — النقطة اتحسبت": "Confirmed, point added", "اتنسخ": "Copied", "انسخ الكود": "Copy code", "انسخ اللينك": "Copy link", "مفيش ترشيحات لسه.": "No referrals yet.", "اتفعّل — النقطة اتحسبت": "Activated, point added", "مفيش عروض لسه.": "No offers yet.", "٪ خصم": "% off", " جنيه خصم": " EGP off", "عرض": "Offer", "مفيش مكافآت لسه.": "No rewards yet.", "اتسلّمت": "Delivered", "ملغية": "Cancelled", "قيد التنفيذ": "In progress", "مكافأة": "Reward", " نقطة": " points", "مفيش باقات لسه.": "No packages yet.", "شغالة": "Active", "محجوزة": "Reserved", "خلصت": "Completed", "باقة": "Package", "اكتب الكود الأول.": "Enter the code first.", "بنفعّل…": "Activating…", "فعّل الكود": "Activate code", "مش قادرين نفعّل الكود دلوقتي: ": "We can't activate that code right now: ", "الكود مش موجود. راجع الحروف.": "That code doesn't exist. Check the letters.", "ده كودك انت.": "That's your own code.", "انت متسجل بترشيح قبل كده.": "You've already been referred.", "كمّل بيانات حسابك الأول.": "Complete your account details first.", "مش قادرين نفعّل الكود.": "We can't activate that code.", "اتفعّل. اتسجل باسم ": "Activated. Recorded to ", "والنقطة اتحسبت على طول.": " and the point was added.", "المدرس": "the teacher", "٪": "%", "أهلاً 👋\nمعاك كود خصم ": "Hi 👋\nHere's a discount code for ", " على خدمات وباقات KIRO Creative Agency.\nالكود: ": " on services and packages at KIRO Creative Agency.\nCode: ", "\nقولّي عليه وانت بتحجز وأنا أخصمها ليك على طول.": "\nMention it when you book and I'll take it off for you.", "لوحة الإدارة مش متاحة للحساب ده.": "The admin panel isn't available for this account.", "مفيش مدرسين": "No teachers", "مفيش خدمات": "No services", "مفيش مدرسين لسه.": "No teachers yet.", "الصفحة": "Page", "مفيش ترشيحات مستنية.": "No referrals waiting.", "المبلغ": "Amount", "أكّد": "Confirm", "ناقص": "Missing", "خطأ": "Error", "اتأكد": "Confirm", "اختار مدرس وخدمة.": "Pick a teacher and a service.", "امنح الخدمة": "Grant service", "مش اتحفظ: ": "Not saved: ", "مش قادرين نمنح الخدمة.": "We can't grant that service.", "اتمنحت: ": "Granted: ", ". فاضل للمدرس ": " points left for the teacher.", " نقطة.": ".", "مفيش كوبونات لسه.": "No coupons yet.", "رسالة": "Message", "إيقاف": "Pause", "تشغيل": "Activate", "لكل المدرسين": "All teachers", " · موقوف": " · paused", "اتنسخت": "Copied", "انسخ الرسالة": "Copy message", "اكتب الكود ونسبة الخصم.": "Enter the code and the discount percentage.", "أنشئ كوبون": "Create coupon", "الكود موجود قبل كده.": "That code already exists.", "مش قادرين نحفظ الكوبون.": "We can't save that coupon.", " · ": " · ", "اختار مدرس واكتب اسم العرض.": "Pick a teacher and enter the offer title.", "احفظ العرض": "Save offer", "اختار مدرس واكتب نسبة الخصم.": "Pick a teacher and enter the discount percentage.", "الخصم اتحفظ.": "Discount saved.", "مش قادرين نقرا حسابك دلوقتي: ": "We can't read your account right now: ", "بنجهّز الدخول…": "Signing in…", "الدخول مش شغال دلوقتي: ": "Sign-in isn't working right now: ", "الدخول بحساب جوجل": "Continue with Google", "بنحفظ…": "Saving…", "لازم تدخل تاني.": "You need to sign in again.", "مش قادرين نحفظ: ": "We can't save that: ", "اتحفظ. بنجهّز لوحتك…": "Saved. Setting up your dashboard…", " جنيه — ": " EGP — ", " والنقطة اتحسبت على طول.": " and the point was added.", "المدرس عنده ": "The teacher has ", " نقطة بس، محتاج ١٠.": " points only, needs 10." };

  var SKIP = { SCRIPT: 1, STYLE: 1, VIDEO: 1, AUDIO: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var ATTRS = ["placeholder", "aria-label", "title", "alt", "content"];
  var frags = [];
  var missing = [];
  window.__i18nMissing = missing;

  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  window.kiroT = function (s) {
    if (s == null) return s;
    /* the dictionary is Arabic → English: it only applies when the page is English.
       Translating in Arabic mode is what put English in the WhatsApp message. */
    if (window.kiroLangNow && window.kiroLangNow() !== "en") return s;
    var k = String(s);
    if (J[k] !== undefined) return J[k];
    var n = norm(k);
    if (J[n] !== undefined) return J[n];
    if (T[n] !== undefined) return T[n];
    return s;
  };
  window.kiroLangNow = function () {
    return document.documentElement.getAttribute("lang") === "en" ? "en" : "ar";
  };
  /* for strings built in JavaScript: pick the pair by the live language */
  window.kiroPick = function (ar, en) {
    return window.kiroLangNow() === "en" ? en : ar;
  };

  function hasControl(el) {
    return !!(el.querySelector && el.querySelector("input,select,textarea,video,audio,img,svg,picture,iframe,canvas,object,embed"));
  }

  function swapAttrs(root, toEn) {
    var els = root.querySelectorAll("[placeholder],[aria-label],[title],[alt],[content]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      for (var j = 0; j < ATTRS.length; j++) {
        var attr = ATTRS[j], store = "data-i18n-" + attr;
        if (!el.hasAttribute(attr)) continue;
        if (toEn) {
          var cur = el.getAttribute(attr);
          var en = A[norm(cur)];
          if (en !== undefined && !el.hasAttribute(store)) {
            el.setAttribute(store, cur);
            el.setAttribute(attr, en);
          }
        } else if (el.hasAttribute(store)) {
          el.setAttribute(attr, el.getAttribute(store));
          el.removeAttribute(store);
        }
      }
    }
  }

  function swapTextNodes(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType !== 3) continue;
      var raw = n.nodeValue, k = norm(raw);
      if (!k || T[k] === undefined || T[k].indexOf("<") !== -1) continue;
      var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
      frags.push([n, raw]);
      n.nodeValue = lead + T[k] + trail;
    }
  }

  function restoreFrags() {
    for (var i = frags.length - 1; i >= 0; i--) {
      if (frags[i][0] && frags[i][0].nodeType === 3) frags[i][0].nodeValue = frags[i][1];
    }
    frags.length = 0;
  }

  function walk(el, toEn) {
    var kids = el.children;
    for (var i = 0; i < kids.length; i++) {
      var c = kids[i];
      if (SKIP[c.tagName]) continue;
      if (c.hasAttribute("data-no-i18n")) continue;
      if (toEn) {
        /* an explicit data-en on the element wins: new pages carry their own English */
        if (c.hasAttribute("data-en")) {
          if (!c.hasAttribute("data-i18n-ar")) c.setAttribute("data-i18n-ar", c.innerHTML);
          c.textContent = c.getAttribute("data-en");
          continue;
        }
        var t = norm(c.textContent);
        if (t && T[t] !== undefined && !hasControl(c)) {
          if (!c.hasAttribute("data-i18n-ar")) c.setAttribute("data-i18n-ar", c.innerHTML);
          c.innerHTML = T[t];
          continue;
        }
      } else if (c.hasAttribute("data-i18n-ar")) {
        c.innerHTML = c.getAttribute("data-i18n-ar");
        c.removeAttribute("data-i18n-ar");
        continue;
      }
      walk(c, toEn);
      if (toEn) swapTextNodes(c);
    }
  }

  function syncWa(lang) {
    var els = document.querySelectorAll("[data-wa-ar]");
    for (var i = 0; i < els.length; i++) {
      var v = lang === "en" ? els[i].getAttribute("data-wa-en") : els[i].getAttribute("data-wa-ar");
      if (v) els[i].setAttribute("href", v);
    }
  }

  function syncButtons(lang) {
    var b = document.getElementById("langBtn");
    if (b) {
      var span = b.querySelector("[data-ar]") || b.querySelector(".pref-txt") || b;
      var ar = span.getAttribute && span.getAttribute("data-ar");
      var en = span.getAttribute && span.getAttribute("data-en");
      span.textContent = lang === "en" ? (ar || "EN") : (en || "ع");
      b.setAttribute("aria-label", lang === "en" ? "التبديل للعربي" : "Switch to English");
    }
  }

  function audit() {
    missing.length = 0;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n, seen = {};
    while ((n = w.nextNode()) && missing.length < 60) {
      var p = n.parentNode;
      if (!p || SKIP[p.tagName]) continue;
      if (p.closest && (p.closest("video") || p.closest(".prefs") || p.closest(".login-lang"))) continue;
      var k = norm(n.nodeValue);
      if (k && /[\u0600-\u06FF]/.test(k) && !seen[k]) { seen[k] = 1; missing.push(p.tagName + ": " + k); }
    }
  }

  function apply(lang) {
    var toEn = lang === "en";
    if (!toEn) restoreFrags();
    document.documentElement.setAttribute("lang", toEn ? "en" : "ar");
    document.documentElement.setAttribute("dir", toEn ? "ltr" : "rtl");
    if (document.body) document.body.classList.toggle("is-en", toEn);
    walk(document.documentElement, toEn);
    swapAttrs(document.documentElement, toEn);
    syncButtons(lang);
    syncWa(lang);
    document.dispatchEvent(new CustomEvent("kiro:lang", { detail: lang }));
  }

  window.kiroLang = function (lang) {
    lang = lang === "en" ? "en" : "ar";
    apply(lang);
    try { localStorage.setItem("kiro-lang", lang); } catch (e) {}
  };

  function init() {
    if (window.kiroLangNow() === "en") { apply("en"); audit(); }
    else syncButtons("ar");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
