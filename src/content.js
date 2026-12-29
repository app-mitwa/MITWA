// India editorial preview. A null review means pending clinical approval.
const TOPICS = [
  {
    "id": "hymen",
    "category": "Myths & taboos",
    "emoji": "🪷",
    "title": "Can a hymen or bleeding prove virginity?",
    "hi": "क्या हाइमन या खून आना कौमार्य साबित करता है?",
    "short": "No. The hymen is a variable tissue, and bleeding cannot establish someone’s sexual history.",
    "shortHi": "नहीं। हाइमन की बनावट अलग-अलग होती है और खून आने या न आने से किसी का यौन इतिहास साबित नहीं होता।",
    "deep": "The hymen is tissue around the vaginal opening, not a sealed barrier. Its appearance varies naturally. Many people do not bleed during first vaginal intercourse, and no examination can reliably prove whether someone has had sex. “Virginity testing” has no scientific basis and can cause harm. Nobody’s worth or dignity depends on sexual history.",
    "myth": "Everyone must bleed on their wedding night to prove virginity.",
    "fact": "Bleeding varies and cannot establish virginity. Virginity is not a medical diagnosis.",
    "tags": [
      "first night",
      "suhagraat",
      "hymen",
      "virginity",
      "bleeding",
      "seal",
      "parda",
      "शादी"
    ],
    "related": [
      "body-image",
      "consent",
      "periods"
    ],
    "quiz": {
      "q": "Can a medical exam reliably determine if someone has ever had sex?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "There is no scientifically valid examination that can establish a person’s sexual history."
    },
    "sources": [
      "hymen"
    ],
    "review": null
  },
  {
    "id": "periods",
    "category": "Periods & hormones",
    "emoji": "🌸",
    "title": "Why do periods happen?",
    "hi": "पीरियड्स क्यों होते हैं?",
    "short": "Periods are part of the menstrual cycle. Flow and cycle length naturally vary from person to person.",
    "shortHi": "पीरियड्स मासिक चक्र का हिस्सा हैं। हर व्यक्ति का चक्र और रक्तस्राव अलग हो सकता है।",
    "deep": "During a menstrual cycle, hormones influence the uterus lining and ovulation. If pregnancy does not occur, the lining sheds as menstrual bleeding. Cycles are not always exactly 28 days, especially during adolescence. Severe pain, very heavy bleeding or persistent changes deserve assessment. A cycle tracker is for personal reflection, not contraception or diagnosis.",
    "myth": "Periods make someone impure or unable to bathe.",
    "fact": "Menstruation is a biological process; bathing and normal hygiene are safe.",
    "tags": [
      "menstruation",
      "mahavari",
      "period pain",
      "cramps",
      "cycle",
      "माहवारी",
      "पीरियड्स",
      "period",
      "periods",
      "मासिक धर्म"
    ],
    "related": [
      "puberty",
      "body-image",
      "contraception"
    ],
    "quiz": {
      "q": "Must every menstrual cycle be exactly 28 days?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "Normal cycle lengths vary, and some variability is especially common during adolescence."
    },
    "sources": [
      "first",
      "periods"
    ],
    "review": null
  },
  {
    "id": "discharge",
    "category": "Periods & hormones",
    "emoji": "💧",
    "title": "Is vaginal discharge normal?",
    "hi": "वजाइनल डिस्चार्ज सामान्य है?",
    "short": "Vaginal discharge often changes through the menstrual cycle. New symptoms can sometimes need assessment.",
    "shortHi": "मासिक चक्र के दौरान वजाइनल डिस्चार्ज बदल सकता है। नए या परेशान करने वाले लक्षणों पर सलाह लें।",
    "deep": "Discharge can help keep the vagina healthy and may vary in appearance over the cycle. A strong new odour, itching, pain, unusual colour or bleeding should be assessed by a qualified clinician. Avoid douching or products that promise to “clean” inside the vagina.",
    "myth": "The inside of the vagina needs perfumed cleansing products.",
    "fact": "The vagina is self-cleaning; scented internal products can irritate it.",
    "tags": [
      "safed pani",
      "white discharge",
      "vaginal health",
      "itching",
      "hygiene",
      "सफेद पानी",
      "सफेद पानी",
      "सफ़ेद पानी",
      "vaginal discharge"
    ],
    "related": [
      "periods",
      "body-image",
      "sti-basics"
    ],
    "quiz": {
      "q": "Is internal vaginal douching needed as routine hygiene?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "Routine internal cleansing is not needed and may cause irritation."
    },
    "sources": [
      "discharge"
    ],
    "review": null
  },
  {
    "id": "first-period",
    "category": "Periods & hormones",
    "emoji": "📅",
    "title": "What to know about a first period",
    "hi": "पहले पीरियड के बारे में क्या जानें?",
    "short": "A first period is one part of puberty. It does not make someone fully grown or ready for sex.",
    "shortHi": "पहला पीरियड यौवन का हिस्सा है। इसका मतलब यह नहीं कि व्यक्ति सेक्स या विवाह के लिए तैयार है।",
    "deep": "The first period may be light, irregular or surprising. Learning about pads, menstrual cups and other products can help, as can identifying a trusted adult or healthcare professional. Periods do not determine maturity, consent or readiness for relationships. Seek help for severe pain, very heavy bleeding or concerning symptoms.",
    "myth": "A first period means a person is ready for marriage or sex.",
    "fact": "Menstruation is a biological milestone, not an indicator of emotional maturity or consent.",
    "tags": [
      "menarche",
      "first period",
      "pads",
      "tampons",
      "puberty",
      "period help"
    ],
    "related": [
      "periods",
      "puberty",
      "consent"
    ],
    "quiz": {
      "q": "Does menstruation determine readiness for relationships?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "Readiness and consent are separate from physical changes."
    },
    "sources": [
      "start",
      "periods"
    ],
    "review": null
  },
  {
    "id": "vulva-vagina",
    "category": "Women's body & confidence",
    "emoji": "🌺",
    "title": "Vulva or vagina: what is the difference?",
    "hi": "वल्वा और योनि में क्या फ़र्क है?",
    "short": "The vulva is the external genital area; the vagina is the internal canal. Knowing the difference helps body confidence.",
    "shortHi": "वल्वा शरीर के बाहर दिखने वाले जननांगों का समूह है। योनि शरीर के अंदर की नली है।",
    "deep": "The vulva includes the labia, clitoris and openings for urine and the vagina. The vagina is the muscular internal canal. Learning these names can improve health literacy, confidence and conversations about consent and healthcare. Anatomical appearance varies naturally.",
    "myth": "The vulva and vagina are the same body part.",
    "fact": "The vulva refers to external genital structures; the vagina is the internal canal.",
    "tags": [
      "vulva",
      "vagina",
      "yoni",
      "labia",
      "female anatomy",
      "वल्वा योनि अंतर"
    ],
    "related": [
      "clitoris",
      "body-diversity",
      "discharge"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "The vulva and vagina are the same body part.",
        "The vulva refers to external genital structures; the vagina is the internal canal.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "The vulva refers to external genital structures; the vagina is the internal canal."
    },
    "sources": [
      "vulva",
      "vagina"
    ],
    "review": null
  },
  {
    "id": "clitoris",
    "category": "Women's body & confidence",
    "emoji": "🌼",
    "title": "What is the clitoris, and why does it matter?",
    "hi": "क्लिटोरिस क्या है और इसका क्या काम है?",
    "short": "The clitoris has visible and internal parts and plays an important role in sexual sensation for many people.",
    "shortHi": "क्लिटोरिस एक संवेदनशील अंग है। इसका कुछ हिस्सा बाहर दिखता है और बाकी शरीर के अंदर होता है।",
    "deep": "The clitoris is more than its small external tip. Internal structures extend beneath surrounding tissue. Sensitivity and preferences vary widely; no one sexual response is required for wellbeing. Understanding anatomy helps challenge myths that focus only on penetration.",
    "myth": "Women can experience sexual pleasure only through penetration.",
    "fact": "Pleasure varies; clitoral anatomy matters for many people and penetration is not required.",
    "tags": [
      "clitoris",
      "sexual pleasure",
      "anatomy",
      "भगशेफ क्लिटोरिस"
    ],
    "related": [
      "vulva-vagina",
      "gspot-myths",
      "female-masturbation"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Women can experience sexual pleasure only through penetration.",
        "Pleasure varies; clitoral anatomy matters for many people and penetration is not required.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Pleasure varies; clitoral anatomy matters for many people and penetration is not required."
    },
    "sources": [
      "clit"
    ],
    "review": null
  },
  {
    "id": "body-diversity",
    "category": "Women's body & confidence",
    "emoji": "🪷",
    "title": "Do all vulvas look the same?",
    "hi": "क्या सभी के वल्वा एक जैसे दिखते हैं?",
    "short": "Labia, colour, shape and symmetry differ naturally. There is no single medically ideal appearance.",
    "shortHi": "वल्वा के आकार, रंग और त्वचा की तहों में फ़र्क होना आम है।",
    "deep": "Vulvas can look different in size, colour, folds and symmetry. Pictures on social media or in pornography are not reliable guides to natural variation. New painful lumps, sores or persistent itching should be assessed, rather than judged against an online image.",
    "myth": "Healthy vulvas must all have the same shape and colour.",
    "fact": "Natural variation is common; no single appearance represents everybody.",
    "tags": [
      "vulva shapes",
      "labia",
      "vaginal appearance",
      "body image",
      "लेबिया"
    ],
    "related": [
      "vulva-vagina",
      "breast-development",
      "body-image"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Healthy vulvas must all have the same shape and colour.",
        "Natural variation is common; no single appearance represents everybody.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Natural variation is common; no single appearance represents everybody."
    },
    "sources": [
      "vulva"
    ],
    "review": null
  },
  {
    "id": "period-cramps",
    "category": "Periods & hormones",
    "emoji": "🌷",
    "title": "Are painful periods always normal?",
    "hi": "क्या माहवारी में दर्द हमेशा सामान्य है?",
    "short": "Mild cramps can occur, but severe or worsening pain that affects everyday life deserves medical assessment.",
    "shortHi": "अगर दर्द से पढ़ाई, काम या रोज़मर्रा की ज़िंदगी प्रभावित हो तो डॉक्टर से बात करें।",
    "deep": "Menstrual pain varies. If pain disrupts school, work or normal activities, you should not have to simply tolerate it. Conditions such as endometriosis and adenomyosis may cause significant pelvic or period pain. Only a clinician can assess the cause of persistent or worsening symptoms.",
    "myth": "Everyone must tolerate severe period pain.",
    "fact": "Persistent or severe period pain is worth professional assessment.",
    "tags": [
      "period pain",
      "cramps",
      "pet dard",
      "endometriosis",
      "period cramps",
      "why do periods hurt",
      "periods pain",
      "पीरियड्स में दर्द",
      "माहवारी का दर्द",
      "पेट दर्द",
      "period me dard",
      "periods mein dard"
    ],
    "related": [
      "periods",
      "heavy-bleeding",
      "pelvic-health"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Everyone must tolerate severe period pain.",
        "Persistent or severe period pain is worth professional assessment.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Persistent or severe period pain is worth professional assessment."
    },
    "sources": [
      "pain",
      "first"
    ],
    "review": null
  },
  {
    "id": "heavy-bleeding",
    "category": "Periods & hormones",
    "emoji": "🩸",
    "title": "When should heavy periods be checked?",
    "hi": "माहवारी में ज़्यादा खून आने पर कब जाँच कराएँ?",
    "short": "Heavy bleeding that is new, persistent or affecting daily life is a good reason to seek advice.",
    "shortHi": "अगर रक्तस्राव बढ़ गया है, बार-बार ज़्यादा होता है या रोज़ के काम प्रभावित करता है तो सलाह लें।",
    "deep": "Bleeding patterns vary. A noticeable change, very heavy or prolonged bleeding, dizziness or fatigue should prompt medical discussion. Adenomyosis is one possible cause of heavy or painful periods, but there are many other explanations and diagnosis requires assessment.",
    "myth": "Every heavy period has the same cause.",
    "fact": "Heavy bleeding can have different causes; an individual assessment matters.",
    "tags": [
      "heavy periods",
      "bleeding",
      "adenomyosis",
      "flow",
      "heavy bleeding",
      "ज़्यादा खून",
      "भारी माहवारी"
    ],
    "related": [
      "period-cramps",
      "periods",
      "pelvic-health"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Every heavy period has the same cause.",
        "Heavy bleeding can have different causes; an individual assessment matters.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Heavy bleeding can have different causes; an individual assessment matters."
    },
    "sources": [
      "heavy"
    ],
    "review": null
  },
  {
    "id": "breast-development",
    "category": "Breast & chest health",
    "emoji": "💗",
    "title": "Why do breasts differ in size and shape?",
    "hi": "स्तनों के आकार में फ़र्क क्यों होता है?",
    "short": "Breast and chest size, shape and symmetry vary naturally, especially during puberty and hormonal changes.",
    "shortHi": "दोनों स्तन अलग गति से बढ़ सकते हैं। थोड़ा फ़र्क आम है। नए बदलाव की जाँच कराएँ।",
    "deep": "Breast and chest tissue can develop at different rates, and mild asymmetry is common. It helps to know what is usual for your body, rather than comparing with unrealistic standards. An unexpected new lump, skin change or nipple discharge should be assessed.",
    "myth": "Healthy breasts must be perfectly symmetrical.",
    "fact": "Natural differences are common; new or unusual changes are more important than symmetry.",
    "tags": [
      "breast size",
      "uneven breasts",
      "puberty",
      "boobs",
      "स्तनों का विकास"
    ],
    "related": [
      "breast-awareness",
      "body-diversity",
      "puberty"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Healthy breasts must be perfectly symmetrical.",
        "Natural differences are common; new or unusual changes are more important than symmetry.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Natural differences are common; new or unusual changes are more important than symmetry."
    },
    "sources": [
      "breasts"
    ],
    "review": null
  },
  {
    "id": "breast-awareness",
    "category": "Breast & chest health",
    "emoji": "🎀",
    "title": "What breast changes should I pay attention to?",
    "hi": "स्तनों में किन बदलावों पर ध्यान देना चाहिए?",
    "short": "Being familiar with your breasts or chest helps you notice changes such as new lumps, skin changes or nipple discharge.",
    "shortHi": "नई गाँठ, त्वचा में गड्ढा या निप्पल से असामान्य स्राव की जाँच कराएँ।",
    "deep": "Breast awareness is about recognising new changes, not diagnosing yourself. Check with a clinician if you notice a new lump in the breast or underarm, skin dimpling, unusual nipple discharge or a persistent change. Many changes are not cancer, but they still deserve assessment.",
    "myth": "Only a painful breast lump deserves attention.",
    "fact": "New breast lumps or unusual changes should be assessed whether or not they hurt.",
    "tags": [
      "breast lump",
      "breast health",
      "nipple",
      "screening",
      "स्तन में गांठ",
      "स्तन में गाँठ",
      "breast changes"
    ],
    "related": [
      "breast-development",
      "menopause",
      "body-image"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Only a painful breast lump deserves attention.",
        "New breast lumps or unusual changes should be assessed whether or not they hurt.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "New breast lumps or unusual changes should be assessed whether or not they hurt."
    },
    "sources": [
      "breast"
    ],
    "review": null
  },
  {
    "id": "menopause",
    "category": "Periods & hormones",
    "emoji": "🌤️",
    "title": "What happens during perimenopause and menopause?",
    "hi": "मेनोपॉज़ से पहले और उसके दौरान क्या होता है?",
    "short": "Menopause involves the end of periods and may bring changes in sleep, temperature, mood or vaginal comfort.",
    "shortHi": "रजोनिवृत्ति से पहले माहवारी, नींद और शरीर में गर्मी के एहसास में बदलाव हो सकते हैं। हर किसी का अनुभव अलग है।",
    "deep": "The transition often occurs in midlife, but timing and symptoms vary. Hot flushes, sleep problems, mood changes, concentration difficulties and vaginal dryness are possible. Not everyone experiences these changes. A clinician can help when symptoms interfere with daily life.",
    "myth": "Everyone goes through menopause in exactly the same way.",
    "fact": "Timing and symptoms vary; support is available when changes are troublesome.",
    "tags": [
      "menopause",
      "perimenopause",
      "hot flashes",
      "hormones",
      "रजोनिवृत्ति",
      "मेनोपॉज"
    ],
    "related": [
      "periods",
      "vaginal-irritation",
      "breast-awareness"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Everyone goes through menopause in exactly the same way.",
        "Timing and symptoms vary; support is available when changes are troublesome.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Timing and symptoms vary; support is available when changes are troublesome."
    },
    "sources": [
      "menopause"
    ],
    "review": null
  },
  {
    "id": "pelvic-health",
    "category": "Pelvic wellbeing",
    "emoji": "🫧",
    "title": "What is the pelvic floor and why does it matter?",
    "hi": "पेल्विक फ्लोर क्या है और यह क्यों ज़रूरी है?",
    "short": "The pelvic floor supports pelvic organs and is involved in bladder and bowel control.",
    "shortHi": "ये मांसपेशियाँ पेट के निचले हिस्से के अंगों को सहारा देती हैं और पेशाब व मल पर नियंत्रण में मदद करती हैं।",
    "deep": "Pelvic health matters at different ages, not just after childbirth. Persistent pressure, a vaginal bulge, urinary changes or pain can have different causes, including pelvic organ prolapse. There is no reason to feel embarrassed about seeking care for pelvic symptoms.",
    "myth": "Pelvic health only matters after childbirth.",
    "fact": "Pelvic wellbeing is relevant throughout life, and persistent symptoms deserve attention.",
    "tags": [
      "pelvic floor",
      "pelvic pain",
      "urinary incontinence",
      "prolapse",
      "पेल्विक फ्लोर"
    ],
    "related": [
      "period-cramps",
      "heavy-bleeding",
      "vaginal-irritation"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Pelvic health only matters after childbirth.",
        "Pelvic wellbeing is relevant throughout life, and persistent symptoms deserve attention.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Pelvic wellbeing is relevant throughout life, and persistent symptoms deserve attention."
    },
    "sources": [
      "pelvic"
    ],
    "review": null
  },
  {
    "id": "vaginal-irritation",
    "category": "Intimate wellbeing",
    "emoji": "💧",
    "title": "When should vaginal itching or irritation be checked?",
    "hi": "योनि में खुजली या जलन होने पर कब जाँच कराएँ?",
    "short": "Persistent itching, soreness, unusual discharge or a new smell can have several causes and may need assessment.",
    "shortHi": "खुजली या जलन के कई कारण हो सकते हैं। परेशानी बनी रहे, बार-बार हो या दर्द हो तो जाँच कराएँ।",
    "deep": "Vaginal discharge often varies naturally. Thrush, bacterial imbalance and irritation from products can cause discomfort; these symptoms do not automatically indicate an STI. Avoid unnecessary scented washes or douching. Speak with a clinician if symptoms recur, persist or are painful.",
    "myth": "Every change in vaginal discharge means an STI.",
    "fact": "Discharge changes can have different causes; persistent symptoms deserve assessment.",
    "tags": [
      "vaginal itching",
      "thrush",
      "BV",
      "safed pani",
      "discharge",
      "योनि में खुजली",
      "जलन"
    ],
    "related": [
      "discharge",
      "vulva-vagina",
      "cervical-care"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Every change in vaginal discharge means an STI.",
        "Discharge changes can have different causes; persistent symptoms deserve assessment.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Discharge changes can have different causes; persistent symptoms deserve assessment."
    },
    "sources": [
      "vaginitis",
      "discharge"
    ],
    "review": null
  },
  {
    "id": "contraception-options",
    "category": "Contraception & choices",
    "emoji": "🧭",
    "title": "How do I understand contraception options?",
    "hi": "गर्भनिरोध का तरीका कैसे चुनें?",
    "short": "Contraceptive methods differ in how they work and which preferences and health needs they suit.",
    "shortHi": "कंडोम, गोलियाँ और गर्भाशय में लगाए जाने वाले साधन कुछ विकल्प हैं। अपनी ज़रूरत और सेहत के अनुसार सलाह लें।",
    "deep": "India’s national family planning programme includes condoms, pills, injectable contraception and intrauterine devices. A primary health centre can explain what is available locally and how each option fits your health and preferences. Condoms also reduce the risk of many STIs. The pill does not.",
    "myth": "There is one best contraceptive choice for everyone.",
    "fact": "The suitable method depends on personal preferences and health circumstances.",
    "tags": [
      "contraception",
      "birth control",
      "pill",
      "condom",
      "गर्भनिरोध के तरीके",
      "गर्भनिरोधक गोली"
    ],
    "related": [
      "contraception",
      "periods",
      "healthy-relationships"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "There is one best contraceptive choice for everyone.",
        "The suitable method depends on personal preferences and health circumstances.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "The suitable method depends on personal preferences and health circumstances."
    },
    "sources": [
      "fp",
      "choices"
    ],
    "review": null
  },
  {
    "id": "cervical-care",
    "category": "Intimate wellbeing",
    "emoji": "🌸",
    "title": "Who should know about cervical screening?",
    "hi": "गर्भाशय ग्रीवा की जाँच किसके लिए है?",
    "short": "Cervical screening can be relevant to anyone who has a cervix, including some trans and non-binary people.",
    "shortHi": "जिन लोगों में गर्भाशय ग्रीवा है, उनके लिए यह जाँच उपयोगी हो सकती है। इनमें कुछ ट्रांस और नॉन-बाइनरी लोग भी हैं।",
    "deep": "Screening looks for changes in the cervix before symptoms appear. India’s public programme offers cervical screening to women from age 30. If you have a cervix, ask a primary health centre about screening and follow-up for your circumstances. You can ask about symptoms at any age.",
    "myth": "Only people who identify as women may need cervical screening.",
    "fact": "The presence of a cervix, not a gender label alone, determines relevance.",
    "tags": [
      "cervix",
      "pap smear",
      "HPV",
      "trans men",
      "सर्वाइकल कैंसर",
      "गर्भाशय ग्रीवा"
    ],
    "related": [
      "vulva-vagina",
      "contraception-options",
      "gender-identity"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Only people who identify as women may need cervical screening.",
        "The presence of a cervix, not a gender label alone, determines relevance.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "The presence of a cervix, not a gender label alone, determines relevance."
    },
    "sources": [
      "screen"
    ],
    "review": null
  },
  {
    "id": "gspot-myths",
    "category": "Women's body & confidence",
    "emoji": "✨",
    "title": "Is there one G-spot that works for everyone?",
    "hi": "क्या जी-स्पॉट सभी में एक जैसा होता है?",
    "short": "Sensitivity varies; there is no universal spot or experience that everyone must have.",
    "shortHi": "हर व्यक्ति की संवेदनशीलता अलग होती है। सबका अनुभव एक जैसा होना ज़रूरी नहीं है।",
    "deep": "The popular term G-spot does not describe a simple switch with identical effects in every person. Sensation may relate to tissue in the front vaginal wall and nearby clitoral structures. Personal variation is normal, and sexual performance pressure is not a useful measure of wellbeing.",
    "myth": "One exact spot must produce the same response in everyone.",
    "fact": "Bodies and sensitivity differ; no particular pleasure response is required.",
    "tags": [
      "g spot",
      "pleasure",
      "orgasm myths",
      "जी स्पॉट"
    ],
    "related": [
      "clitoris",
      "vulva-vagina",
      "female-masturbation"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "One exact spot must produce the same response in everyone.",
        "Bodies and sensitivity differ; no particular pleasure response is required.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Bodies and sensitivity differ; no particular pleasure response is required."
    },
    "sources": [
      "gspot",
      "clit"
    ],
    "review": null
  },
  {
    "id": "female-masturbation",
    "category": "Self-discovery",
    "emoji": "🦋",
    "title": "Can women masturbate? Is it normal?",
    "hi": "क्या महिलाओं का हस्तमैथुन करना सामान्य है?",
    "short": "Yes. Self-exploration occurs across genders, and choosing not to masturbate is also normal.",
    "shortHi": "हस्तमैथुन करना या न करना व्यक्तिगत पसंद है। इससे प्रजनन क्षमता को नुकसान नहीं होता।",
    "deep": "Sexual curiosity is not limited to one gender. Masturbation is not inherently harmful to reproductive health. Some people experience guilt due to social messages; those feelings can be explored compassionately. Seek advice if an activity causes pain, significant distress or affects everyday life.",
    "myth": "Women do not experience sexual curiosity or masturbate.",
    "fact": "People of different genders may experience curiosity and self-exploration.",
    "tags": [
      "women masturbation",
      "female masturbation",
      "sexual guilt",
      "महिला हस्तमैथुन"
    ],
    "related": [
      "clitoris",
      "sexual-guilt",
      "gspot-myths"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Women do not experience sexual curiosity or masturbate.",
        "People of different genders may experience curiosity and self-exploration.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "People of different genders may experience curiosity and self-exploration."
    },
    "sources": [
      "mast",
      "guilt"
    ],
    "review": null
  },
  {
    "id": "masturbation",
    "category": "Self-discovery",
    "emoji": "🌱",
    "title": "Does masturbation make you weak?",
    "hi": "क्या हस्तमैथुन से कमजोरी आती है?",
    "short": "Masturbation does not cause infertility, hair loss or permanent physical weakness.",
    "shortHi": "हस्तमैथुन से बांझपन, बाल झड़ना या स्थायी शारीरिक कमज़ोरी नहीं होती।",
    "deep": "Masturbation is a common form of self-exploration. There is no medically prescribed frequency that suits everybody. It can become an issue when an activity causes pain, distress or interferes with studies, sleep or relationships. Feelings of guilt can arise from social messages rather than physical harm. Choosing not to masturbate is normal, too.",
    "myth": "Masturbation uses up all your sperm and weakens your body.",
    "fact": "The body continues producing sperm after puberty. Masturbation does not permanently use up fertility or strength.",
    "tags": [
      "hand practice",
      "hastmaithun",
      "mutthi",
      "self exploration",
      "hair fall",
      "semen weakness",
      "वीर्य",
      "हस्तमैथुन"
    ],
    "related": [
      "wet-dreams",
      "porn-habits",
      "body-image"
    ],
    "quiz": {
      "q": "Which sign is a better reason to seek help?",
      "options": [
        "A particular weekly number",
        "Persistent distress, pain or disruption of daily life",
        "Occasional sexual curiosity"
      ],
      "correct": 1,
      "why": "The important factors are wellbeing, comfort and interference with daily life—not shame or an arbitrary number."
    },
    "sources": [
      "mast",
      "wet"
    ],
    "review": null
  },
  {
    "id": "wet-dreams",
    "category": "Puberty & body",
    "emoji": "🌙",
    "title": "Why do wet dreams (nightfall) happen?",
    "hi": "नाइटफॉल या स्वप्नदोष क्यों होता है?",
    "short": "Wet dreams are involuntary ejaculation during sleep. They are common and usually do not need treatment.",
    "shortHi": "सोते समय अनजाने में वीर्यपात होना एक सामान्य शारीरिक घटना हो सकती है। आमतौर पर इलाज की ज़रूरत नहीं होती।",
    "deep": "Nocturnal emissions can occur during puberty and adulthood, with or without remembering a dream. They are not an illness and do not mean someone has done something wrong. The timing and frequency vary widely. Persistent pain, blood, burning or other unusual symptoms deserve medical assessment. In India, “swapnadosh” is sometimes used in advertisements selling unnecessary tonics; be cautious of such claims.",
    "myth": "Nightfall drains your life energy and needs expensive tonics.",
    "fact": "Wet dreams are a normal bodily occurrence and, by themselves, do not cause lasting weakness.",
    "tags": [
      "nightfall",
      "swapnadosh",
      "swapna dosh",
      "night discharge",
      "semen leak",
      "स्वप्नदोष",
      "वीर्य"
    ],
    "related": [
      "morning-erections",
      "masturbation",
      "puberty"
    ],
    "quiz": {
      "q": "What should you do after an occasional wet dream without other symptoms?",
      "options": [
        "Assume you are ill",
        "Buy a strength tonic",
        "Know that it is usually normal"
      ],
      "correct": 2,
      "why": "Occasional wet dreams are generally a normal part of human physiology."
    },
    "sources": [
      "wet",
      "puberty"
    ],
    "review": null
  },
  {
    "id": "morning-erections",
    "category": "Puberty & body",
    "emoji": "☀️",
    "title": "What causes morning erections?",
    "hi": "सुबह इरेक्शन क्यों होता है?",
    "short": "Erections can happen during sleep and on waking without sexual thoughts. This is often normal.",
    "shortHi": "नींद या सुबह जागने पर बिना यौन विचारों के भी इरेक्शन हो सकता है। यह अक्सर सामान्य होता है।",
    "deep": "Erections often occur at different points in the sleep cycle, especially during REM sleep. Not waking up with an erection every day is not automatically a problem. Changes may relate to sleep, stress, age or health. A painful erection that does not go away can be an emergency. Seek urgent medical help.",
    "myth": "A morning erection proves someone was having sexual thoughts.",
    "fact": "Many erections during sleep are automatic physical responses, not deliberate thoughts.",
    "tags": [
      "morning wood",
      "subah erection",
      "sleep erection",
      "penis",
      "REM"
    ],
    "related": [
      "puberty",
      "body-image",
      "wet-dreams"
    ],
    "quiz": {
      "q": "Morning erections always mean a person was thinking about sex.",
      "options": [
        "Myth",
        "Fact"
      ],
      "correct": 0,
      "why": "They are frequently related to normal sleep physiology."
    },
    "sources": [
      "erect",
      "priapism"
    ],
    "review": null
  },
  {
    "id": "porn-habits",
    "category": "Porn & digital life",
    "emoji": "📱",
    "title": "Porn vs reality: what is different?",
    "hi": "पोर्न और असल जिंदगी में क्या फ़र्क है?",
    "short": "Pornography is entertainment, not a reliable guide to real bodies, consent, relationships or expectations.",
    "shortHi": "पोर्न मनोरंजन है, वास्तविक शरीर, रिश्तों या सहमति की विश्वसनीय शिक्षा नहीं।",
    "deep": "Commercial sexual media is produced and edited. It does not reliably show ordinary communication, boundaries, safety or body diversity. Someone who watches pornography is not automatically “addicted”; the important questions are whether the use feels out of control, causes distress, or interferes with everyday life. If you want to change a habit, consider identifying triggers, limiting screen time, and seeking support when needed.",
    "myth": "Porn shows how sex and relationships are supposed to work.",
    "fact": "Real intimacy depends on communication, consent and personal comfort; there is no single script or performance standard.",
    "tags": [
      "porn",
      "blue film",
      "porn addiction",
      "digital wellbeing",
      "mobile habit",
      "sexual media"
    ],
    "related": [
      "consent",
      "body-image",
      "masturbation"
    ],
    "quiz": {
      "q": "What is a helpful way to judge a digital habit?",
      "options": [
        "Whether it disrupts wellbeing or responsibilities",
        "Whether others have the same habit",
        "Whether it matches a fixed number"
      ],
      "correct": 0,
      "why": "Impact, control, distress and context matter more than labels or arbitrary counts."
    },
    "sources": [
      "porn"
    ],
    "review": null
  },
  {
    "id": "semen-myths",
    "category": "Myths & taboos",
    "emoji": "🔎",
    "title": "Does losing semen reduce strength?",
    "hi": "क्या वीर्य निकलने से ताकत कम होती है?",
    "short": "Semen loss from ejaculation or wet dreams does not inherently drain physical strength.",
    "shortHi": "वीर्यपात या स्वप्नदोष से शरीर की स्थायी ताकत खत्म नहीं होती।",
    "deep": "Myths about semen loss can cause unnecessary worry and lead people toward unproven remedies. Semen is produced by reproductive organs; it is not spinal fluid or a limited source of “life energy.” Pain, blood or other symptoms should be evaluated on their own merits. Beware of products claiming to cure ordinary development.",
    "myth": "Every ejaculation causes permanent energy loss.",
    "fact": "Normal ejaculation does not permanently deplete energy, muscle or fertility.",
    "tags": [
      "virya",
      "dhat syndrome",
      "semen loss",
      "swapnadosh",
      "weakness",
      "वीर्य कमजोरी"
    ],
    "related": [
      "masturbation",
      "wet-dreams",
      "sexual-guilt"
    ],
    "quiz": {
      "q": "Are costly “semen strength” tonics required for ordinary wet dreams?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "Ordinary wet dreams do not require treatment."
    },
    "sources": [
      "wet",
      "mast"
    ],
    "review": null
  },
  {
    "id": "body-image",
    "category": "Body confidence",
    "emoji": "💛",
    "title": "Is my body normal?",
    "hi": "क्या मेरा शरीर सामान्य है?",
    "short": "Human bodies and genitals come in many natural shapes and sizes. Comparison can create unnecessary anxiety.",
    "shortHi": "हर शरीर और जननांग का आकार अलग हो सकता है। दूसरों से तुलना बेवजह चिंता पैदा कर सकती है।",
    "deep": "Breast, chest, genital and body-hair differences are common. Pornography and social media rarely represent the full range of ordinary bodies. Focus on comfort, function and health rather than an arbitrary ideal. Seek professional advice for a new lump, persistent pain, unexpected swelling or a change that worries you.",
    "myth": "There is one correct genital or breast size.",
    "fact": "Normal anatomy varies widely. Size alone does not determine health, worth or relationship satisfaction.",
    "tags": [
      "size anxiety",
      "penis size",
      "breast size",
      "vulva",
      "shape",
      "body confidence",
      "comparison"
    ],
    "related": [
      "porn-habits",
      "puberty",
      "hymen"
    ],
    "quiz": {
      "q": "Which is most useful when judging whether a change needs medical attention?",
      "options": [
        "An online size ranking",
        "Pain, symptoms or a new concerning change"
      ],
      "correct": 1,
      "why": "Symptoms and changes matter more than comparisons with others."
    },
    "sources": [
      "body",
      "vulva"
    ],
    "review": null
  },
  {
    "id": "sexual-guilt",
    "category": "Myths & taboos",
    "emoji": "💭",
    "title": "Why do sexual thoughts sometimes cause guilt?",
    "hi": "यौन विचारों पर अपराधबोध क्यों होता है?",
    "short": "Curiosity and thoughts can be part of growing up. Guilt is sometimes shaped by culture, religion and stigma.",
    "shortHi": "जिज्ञासा और विचार बढ़ती उम्र का हिस्सा हो सकते हैं। अपराधबोध पर संस्कृति और समाज का प्रभाव पड़ सकता है।",
    "deep": "Beliefs about sexuality differ across families and communities. A thought does not define your character or require you to act on it. You can honour your personal values while learning accurate information about your body. If shame or anxiety is persistent and overwhelming, a supportive mental-health professional may help.",
    "myth": "Having a sexual thought means you are a bad person.",
    "fact": "Thoughts alone do not determine your character or behaviour.",
    "tags": [
      "shame",
      "guilt",
      "taboo",
      "culture",
      "sex thoughts",
      "religion",
      "anxiety"
    ],
    "related": [
      "masturbation",
      "sexual-orientation",
      "healthy-relationships"
    ],
    "quiz": {
      "q": "Does having a thought mean you must act on it?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "People can choose what they do; thoughts are not actions."
    },
    "sources": [
      "guilt",
      "mast"
    ],
    "review": null
  },
  {
    "id": "testicular-health",
    "category": "Men's wellbeing",
    "emoji": "🧩",
    "title": "Is it normal for testicles to look different?",
    "hi": "क्या अंडकोषों में थोड़ा फ़र्क सामान्य है?",
    "short": "Some natural asymmetry is common. Sudden severe testicular pain requires urgent evaluation.",
    "shortHi": "आकार या स्थिति में थोड़ा फ़र्क आम है। अचानक तेज़ दर्द हो तो तुरंत आपात चिकित्सा लें।",
    "deep": "Testicles help produce sperm and hormones. Differences in position can be normal, but a new lump, swelling or persistent pain deserves a clinical check. Sudden severe pain should be assessed urgently. Online photos are not a substitute for medical assessment.",
    "myth": "Testicles must be identical in size and position.",
    "fact": "Some asymmetry is normal; new or painful changes should be assessed.",
    "tags": [
      "testicles",
      "scrotum",
      "lump",
      "testicular pain",
      "अंडकोष में दर्द",
      "अंडकोष"
    ],
    "related": [
      "morning-erections",
      "semen-myths",
      "body-image"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "Testicles must be identical in size and position.",
        "Some asymmetry is normal; new or painful changes should be assessed.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Some asymmetry is normal; new or painful changes should be assessed."
    },
    "sources": [
      "testes"
    ],
    "review": null
  },
  {
    "id": "erection-concerns",
    "category": "Men's wellbeing",
    "emoji": "🌅",
    "title": "What if erections change or become a worry?",
    "hi": "इरेक्शन में बदलाव हो तो क्या करें?",
    "short": "Erections vary with sleep, stress and health. Persistent changes or pain deserve assessment.",
    "shortHi": "नींद, तनाव और सेहत का असर पड़ सकता है। लगातार दिक्कत या दर्द होने पर डॉक्टर से बात करें।",
    "deep": "Sleep-related erections are common and do not always reflect sexual thoughts. Stress, tiredness and other factors can influence erections. An occasional change does not establish a diagnosis, but ongoing difficulty, a new painful change or substantial distress can be discussed with a qualified clinician.",
    "myth": "One unexpected erection change means permanent damage.",
    "fact": "Erections vary; persistent concerns and painful changes deserve individual assessment.",
    "tags": [
      "erection concerns",
      "erectile anxiety",
      "morning wood",
      "इरेक्शन की समस्या"
    ],
    "related": [
      "morning-erections",
      "body-image",
      "healthy-relationships"
    ],
    "quiz": {
      "q": "Which statement is better supported?",
      "options": [
        "One unexpected erection change means permanent damage.",
        "Erections vary; persistent concerns and painful changes deserve individual assessment.",
        "Every person must have the exact same experience."
      ],
      "correct": 1,
      "why": "Erections vary; persistent concerns and painful changes deserve individual assessment."
    },
    "sources": [
      "ed",
      "erect"
    ],
    "review": null
  },
  {
    "id": "sexual-orientation",
    "category": "LGBTQ+ & identity",
    "emoji": "🌈",
    "title": "What is sexual orientation?",
    "hi": "यौन अभिविन्यास क्या होता है?",
    "short": "Sexual orientation describes patterns of attraction. There is no need to rush to choose a label.",
    "shortHi": "यौन अभिविन्यास आकर्षण के अनुभव से जुड़ा है। अपने लिए किसी लेबल को तुरंत चुनना ज़रूरी नहीं।",
    "deep": "People may identify as heterosexual, gay, lesbian, bisexual, pansexual, asexual, queer or another term. Romantic and sexual attraction are not always the same. Questioning is normal. Nobody should be forced to disclose their orientation, and LGBTQ+ identities are not illnesses.",
    "myth": "Questioning your orientation means something is wrong.",
    "fact": "Exploring or questioning identity can be a normal part of self-understanding.",
    "tags": [
      "gay",
      "lesbian",
      "bisexual",
      "queer",
      "asexual",
      "lgbtq",
      "attraction",
      "coming out"
    ],
    "related": [
      "gender-identity",
      "healthy-relationships",
      "asexuality"
    ],
    "quiz": {
      "q": "Does a person have to choose a sexuality label immediately?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "People may use labels, change them or choose not to use them."
    },
    "sources": [
      "orientation",
      "gender"
    ],
    "review": null
  },
  {
    "id": "gender-identity",
    "category": "LGBTQ+ & identity",
    "emoji": "🫶",
    "title": "Gender identity, pronouns and expression",
    "hi": "जेंडर पहचान और सर्वनाम समझें",
    "short": "Gender identity is a person’s internal sense of gender. It is distinct from orientation and appearance.",
    "shortHi": "जेंडर पहचान व्यक्ति का अपने जेंडर के बारे में अनुभव है। यह आकर्षण और बाहरी रूप से अलग है।",
    "deep": "Some people are cisgender, transgender, non-binary or use other identities. Pronouns are one way of showing respect. Avoid assuming gender from body parts, clothes or voice. Nobody has to come out if it could put them at risk. Being transgender or non-binary is not a disease.",
    "myth": "Gender identity and sexual orientation mean the same thing.",
    "fact": "Identity concerns who a person is; orientation concerns attraction. They are different concepts.",
    "tags": [
      "trans",
      "nonbinary",
      "pronouns",
      "gender",
      "identity",
      "lgbtq",
      "transgender"
    ],
    "related": [
      "sexual-orientation",
      "asexuality",
      "healthy-relationships"
    ],
    "quiz": {
      "q": "Can you reliably know someone’s pronouns from appearance?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "The respectful approach is to ask when appropriate or follow the language the person uses."
    },
    "sources": [
      "gender"
    ],
    "review": null
  },
  {
    "id": "asexuality",
    "category": "LGBTQ+ & identity",
    "emoji": "✨",
    "title": "What if I do not feel sexual attraction?",
    "hi": "अगर यौन आकर्षण महसूस न हो तो?",
    "short": "People experience attraction in different ways; being asexual is a valid orientation.",
    "shortHi": "लोग आकर्षण को अलग-अलग तरह से अनुभव करते हैं। एसेक्शुअल होना एक मान्य पहचान है।",
    "deep": "Asexual people may experience little or no sexual attraction. Romantic attraction, relationships and personal choices vary. It is also normal not to be interested in sex at a particular time or at all. You do not have to prove or change your experience for others.",
    "myth": "Everyone must want sex to be healthy or happy.",
    "fact": "There is no single level of attraction or sexual activity required for a fulfilling life.",
    "tags": [
      "asexual",
      "ace",
      "aromantic",
      "no attraction",
      "lgbtq"
    ],
    "related": [
      "sexual-orientation",
      "healthy-relationships",
      "consent"
    ],
    "quiz": {
      "q": "Must everyone be sexually active to have a healthy life?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "A fulfilling life does not require sexual activity."
    },
    "sources": [
      "asex",
      "orientation"
    ],
    "review": null
  },
  {
    "id": "puberty",
    "category": "Puberty & body",
    "emoji": "🌿",
    "title": "Why does puberty look different for everyone?",
    "hi": "सबका यौवन अलग क्यों होता है?",
    "short": "Puberty involves gradual physical and emotional changes, and it starts at different ages for different people.",
    "shortHi": "यौवन में शरीर और भावनाओं में बदलाव आते हैं। इनकी शुरुआत और गति हर व्यक्ति में अलग हो सकती है।",
    "deep": "Hormones influence growth, hair, voice, menstruation, erections, skin and emotions. It is common for friends to develop at different times. Avoid comparing yourself to edited images or peer rumours. If development feels unusually early, delayed or distressing, a qualified clinician can offer guidance.",
    "myth": "Everyone your age should look and develop the same.",
    "fact": "Healthy development happens across a range of timings and body shapes.",
    "tags": [
      "puberty",
      "teen body",
      "adolescence",
      "voice",
      "body hair",
      "kishor",
      "यौवन"
    ],
    "related": [
      "morning-erections",
      "wet-dreams",
      "periods"
    ],
    "quiz": {
      "q": "Does puberty follow the same timetable for everyone?",
      "options": [
        "No, it varies",
        "Yes, exactly"
      ],
      "correct": 0,
      "why": "Timing varies due to many biological factors."
    },
    "sources": [
      "puberty",
      "puberty2",
      "wet"
    ],
    "review": null
  },
  {
    "id": "consent",
    "category": "Relationships & consent",
    "emoji": "🤝",
    "title": "What does consent actually mean?",
    "hi": "सहमति (कंसेंट) का असली मतलब क्या है?",
    "short": "Consent is a freely given, informed and ongoing agreement. Anyone can change their mind.",
    "shortHi": "सहमति स्वतंत्र और जानकारी के साथ दी गई लगातार बनी रहने वाली सहमति है। इसे कभी भी वापस लिया जा सकता है।",
    "deep": "Consent is not silence, pressure, guilt, a past yes, or the status of a relationship. People should be able to say yes or no without fear. Consent matters in person and online, including sharing intimate images. In unsafe situations, prioritise getting to safety rather than debating with someone who might retaliate.",
    "myth": "Being in a relationship means consent is automatic.",
    "fact": "Every person retains control over their own boundaries, including in relationships and marriage.",
    "tags": [
      "consent",
      "boundaries",
      "pressure",
      "relationship",
      "no means no",
      "sahmati",
      "सहमति",
      "सहमति",
      "consent",
      "raza mandi"
    ],
    "related": [
      "healthy-relationships",
      "online-safety",
      "hymen"
    ],
    "quiz": {
      "q": "Can someone withdraw consent after first agreeing?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 0,
      "why": "Consent is ongoing and can change at any time."
    },
    "sources": [
      "yes",
      "safe"
    ],
    "review": null
  },
  {
    "id": "healthy-relationships",
    "category": "Relationships & consent",
    "emoji": "💬",
    "title": "How do healthy relationships work?",
    "hi": "स्वस्थ रिश्ते कैसे बनते हैं?",
    "short": "Healthy relationships involve respect, honesty, communication, trust and room for personal boundaries.",
    "shortHi": "स्वस्थ रिश्तों में सम्मान, भरोसा, बातचीत और व्यक्तिगत सीमाओं का ध्यान रखा जाता है।",
    "deep": "Relationships are varied and do not have to follow one timeline. Being in a relationship does not mean owing anyone physical intimacy. Notice how someone responds when you express boundaries. Respectful partners listen and avoid threats, control or manipulation. Seek support if you feel unsafe.",
    "myth": "Jealousy or pressure is proof of love.",
    "fact": "Care is best demonstrated through respect, safety and mutual communication.",
    "tags": [
      "love",
      "crush",
      "dating",
      "partner",
      "marriage",
      "relationship pressure"
    ],
    "related": [
      "consent",
      "online-safety",
      "sexual-orientation"
    ],
    "quiz": {
      "q": "Which response best reflects respect?",
      "options": [
        "Pressure after someone says no",
        "Accept and discuss a boundary calmly"
      ],
      "correct": 1,
      "why": "Healthy relationships make room for each person’s autonomy."
    },
    "sources": [
      "rel",
      "yes"
    ],
    "review": null
  },
  {
    "id": "online-safety",
    "category": "Porn & digital life",
    "emoji": "🔐",
    "title": "Digital boundaries and intimate images",
    "hi": "ऑनलाइन सुरक्षा और निजी तस्वीरें",
    "short": "Your digital privacy and consent matter. Never pressure anyone to send intimate images.",
    "shortHi": "डिजिटल निजता और सहमति ज़रूरी हैं। किसी पर निजी तस्वीरें भेजने का दबाव नहीं डालना चाहिए।",
    "deep": "Images shared online can be saved, forwarded or used without consent. Never share intimate images of someone without permission. Minors should not create, request or circulate sexual images. If someone is threatening to expose images, preserve evidence where safe, seek support from a trusted adult or appropriate service, and avoid engaging with extortion demands.",
    "myth": "A private message can never be shared elsewhere.",
    "fact": "Digital content can be copied or forwarded; take privacy and consent seriously.",
    "tags": [
      "cyber safety",
      "nudes",
      "sextortion",
      "privacy",
      "digital consent",
      "online"
    ],
    "related": [
      "consent",
      "healthy-relationships",
      "porn-habits"
    ],
    "quiz": {
      "q": "Is consent to receive an image the same as permission to forward it?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "why": "Each kind of sharing requires consent."
    },
    "sources": [
      "online",
      "cyber"
    ],
    "review": null
  },
  {
    "id": "contraception",
    "category": "Health essentials",
    "emoji": "🧭",
    "title": "What should I know about contraception?",
    "hi": "गर्भनिरोध के बारे में क्या जानें?",
    "short": "Contraception offers different ways to prevent pregnancy. Different options suit different people.",
    "shortHi": "गर्भनिरोध के कई तरीके हैं। सही विकल्प व्यक्ति की ज़रूरतों और स्वास्थ्य पर निर्भर करता है।",
    "deep": "Condoms, pills, devices and other methods have different benefits and limitations. Condoms also help reduce the spread of many sexually transmitted infections. Emergency contraception is time-sensitive, and a pharmacist or clinician can help explain options. Do not rely on a generic period tracker to prevent pregnancy.",
    "myth": "One method is right for everyone.",
    "fact": "Method choice depends on preferences, medical factors, access and individual needs.",
    "tags": [
      "condom",
      "pregnancy prevention",
      "emergency contraception",
      "आपातकालीन गर्भनिरोध",
      "birth control",
      "contraceptive"
    ],
    "related": [
      "periods",
      "sti-basics",
      "consent"
    ],
    "quiz": {
      "q": "Can cycle tracking alone reliably replace contraception?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "An educational cycle log is not reliable contraception."
    },
    "sources": [
      "choices",
      "fp",
      "ec"
    ],
    "review": null
  },
  {
    "id": "sti-basics",
    "category": "Health essentials",
    "emoji": "🩺",
    "title": "STIs: the basics without stigma",
    "hi": "यौन संचारित संक्रमण: ज़रूरी बातें",
    "short": "STIs can affect anyone who has relevant exposures. Some have no symptoms, and testing and treatment can help.",
    "shortHi": "यौन संचारित संक्रमण कुछ लोगों में बिना लक्षण के भी हो सकते हैं। जांच और इलाज उपलब्ध हैं।",
    "deep": "Different infections have different transmission routes, tests and treatments. Condoms reduce risk for many STIs but do not eliminate every risk. If you have symptoms or a potential exposure, seek qualified medical advice rather than relying on symptoms alone. Avoid judging anyone based on diagnosis or identity.",
    "myth": "You can always tell when someone has an STI.",
    "fact": "Some STIs have no noticeable symptoms, so appearance alone is not a guide.",
    "tags": [
      "STI",
      "STD",
      "HIV",
      "testing",
      "condoms",
      "infection",
      "sti",
      "std",
      "stis",
      "sexually transmitted infections",
      "यौन संक्रमण"
    ],
    "related": [
      "contraception",
      "consent",
      "healthy-relationships"
    ],
    "quiz": {
      "q": "Can some STIs occur without symptoms?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 0,
      "why": "Asymptomatic infections are possible; testing advice depends on exposure and context."
    },
    "sources": [
      "sti"
    ],
    "review": null
  },
  {
    "id": "attraction",
    "category": "Relationships & consent",
    "emoji": "💞",
    "title": "What is the difference between a crush, attraction and love?",
    "hi": "क्रश, आकर्षण और प्यार में क्या फर्क है?",
    "short": "Crushes, attraction and love are related experiences but they are not identical.",
    "shortHi": "क्रश, आकर्षण और प्यार जुड़े हुए अनुभव हैं, लेकिन एक जैसे नहीं हैं।",
    "deep": "Physical attraction, emotional closeness and romantic feelings may overlap or occur separately. A crush may be intense and brief; a healthy relationship develops through mutual respect and trust. Everyone experiences attraction differently, and not having a crush is also normal.",
    "myth": "Strong attraction guarantees a healthy relationship.",
    "fact": "Healthy relationships depend on communication, kindness, mutual respect and choice.",
    "tags": [
      "love",
      "crush",
      "lust",
      "romantic feelings",
      "dating",
      "attraction"
    ],
    "related": [
      "healthy-relationships",
      "consent",
      "sexual-orientation"
    ],
    "quiz": {
      "q": "Is intense attraction enough to guarantee a respectful relationship?",
      "options": [
        "No",
        "Yes"
      ],
      "correct": 0,
      "why": "Respect and safe communication are essential beyond attraction."
    },
    "sources": [
      "love",
      "rel"
    ],
    "review": null
  }
];

const HOME_CATEGORIES = [
  [
    "Periods & hormones",
    "🌸",
    "Periods, cycles, cramps and hormones"
  ],
  [
    "Women's body & confidence",
    "🪷",
    "Vulva, clitoris and body confidence"
  ],
  [
    "Intimate wellbeing",
    "💧",
    "Discharge, comfort and cervical health"
  ],
  [
    "Breast & chest health",
    "🎀",
    "Development and breast awareness"
  ],
  [
    "Pelvic wellbeing",
    "🌷",
    "Pelvic floor, pain and changes"
  ],
  [
    "Contraception & choices",
    "🧭",
    "Explore your options with confidence"
  ],
  [
    "Puberty & body",
    "🌿",
    "Growing up, erections and nightfall"
  ],
  [
    "Self-discovery",
    "🌱",
    "Curiosity and masturbation myths"
  ],
  [
    "Men's wellbeing",
    "💛",
    "Erection concerns and testicular health"
  ],
  [
    "LGBTQ+ & identity",
    "🌈",
    "Every identity deserves respect"
  ]
];

const CATEGORIES = [
  [
    "Women's body & confidence",
    "🪷",
    "Body literacy and confidence"
  ],
  [
    "Intimate wellbeing",
    "💧",
    "Intimate health"
  ],
  [
    "Breast & chest health",
    "🎀",
    "Breast awareness"
  ],
  [
    "Pelvic wellbeing",
    "🌷",
    "Pelvic health"
  ],
  [
    "Contraception & choices",
    "🧭",
    "Your choices"
  ],
  [
    "Men's wellbeing",
    "🌿",
    "Men’s wellbeing"
  ],
  [
    "Puberty & body",
    "🌿",
    "Growing up, erections, wet dreams"
  ],
  [
    "Self-discovery",
    "🌱",
    "Masturbation and curiosity"
  ],
  [
    "Porn & digital life",
    "📱",
    "Media literacy and online safety"
  ],
  [
    "Periods & hormones",
    "🌸",
    "Cycles, discharge and changes"
  ],
  [
    "Myths & taboos",
    "💬",
    "Let’s question what we were told"
  ],
  [
    "Body confidence",
    "💛",
    "Every body is different"
  ],
  [
    "Relationships & consent",
    "🤝",
    "Boundaries, trust and communication"
  ],
  [
    "LGBTQ+ & identity",
    "🌈",
    "Every identity belongs"
  ],
  [
    "Health essentials",
    "🧭",
    "The basics, without fear"
  ]
];

const ATLAS = [
  {
    "id": "clitoris",
    "label": "Clitoris",
    "emoji": "🌼",
    "description": "The clitoris has visible and internal parts and is highly sensitive. Anatomy varies naturally. It is not the same structure as the urethra or vaginal opening.",
    "myth": "All sexual pleasure depends on penetration.",
    "fact": "People experience pleasure differently; clitoral anatomy matters for many people.",
    "article": "clitoris"
  },
  {
    "id": "hymen",
    "label": "Hymen",
    "emoji": "🪷",
    "description": "The hymen is tissue around the vaginal opening. Its shape and elasticity vary. It cannot establish someone’s sexual history.",
    "myth": "The hymen forms a sealed cover.",
    "fact": "The hymen normally has an opening and does not prove virginity.",
    "article": "hymen"
  },
  {
    "id": "vulva",
    "label": "Vulva & vagina",
    "emoji": "🌸",
    "description": "The vulva includes the external genitals. The vagina is an internal canal. They are not interchangeable names, and variations in appearance are normal.",
    "myth": "All vulvas look alike.",
    "fact": "Labia, colour and shape differ naturally.",
    "article": "vulva-vagina"
  },
  {
    "id": "uterus",
    "label": "Uterus",
    "emoji": "🩷",
    "description": "The uterus is a muscular organ that changes across the menstrual cycle. Its lining is shed during menstruation when pregnancy has not occurred.",
    "myth": "Periods are “dirty blood”.",
    "fact": "Menstrual blood and tissue are part of a normal biological process.",
    "article": "periods"
  },
  {
    "id": "testes",
    "label": "Testicles",
    "emoji": "🟡",
    "description": "Testicles produce sperm and hormones. Some asymmetry is common. Sudden severe testicular pain needs urgent medical evaluation.",
    "myth": "Both testicles must hang at exactly the same height.",
    "fact": "Mild asymmetry is common.",
    "article": "testicular-health"
  },
  {
    "id": "prostate",
    "label": "Prostate & semen",
    "emoji": "🔬",
    "description": "The prostate contributes fluid to semen. Semen is not spinal fluid, and ordinary ejaculation does not permanently reduce strength.",
    "myth": "Semen is a finite store of life energy.",
    "fact": "Semen components are replenished by the body.",
    "article": "semen-myths"
  },
  {
    "id": "penis",
    "label": "Penis",
    "emoji": "🌿",
    "description": "Penises naturally vary in size and shape. Sleep-related erections are common, and a new painful change deserves medical advice.",
    "myth": "One size is medically “correct”.",
    "fact": "Healthy anatomy spans a wide range.",
    "article": "erection-concerns"
  },
  {
    "id": "breasts",
    "label": "Breasts & chest",
    "emoji": "💗",
    "description": "Breast and chest tissue develop in different ways. Size and symmetry vary; new lumps or changes should be reviewed by a clinician.",
    "myth": "Perfect symmetry is necessary.",
    "fact": "Natural asymmetry is common.",
    "article": "breast-awareness"
  }
];

const SCENARIOS = [
  {
    "title": "Changing your mind",
    "story": "You are spending time with a partner and become uncomfortable. You want to stop, even though you were comfortable earlier.",
    "question": "What is the most respectful principle?",
    "choices": [
      [
        "Consent can be withdrawn at any time",
        true,
        "Correct. You never owe continued intimacy after changing your mind."
      ],
      [
        "You must continue because you agreed earlier",
        false,
        "A previous yes never removes the right to stop."
      ],
      [
        "You must give a detailed explanation",
        false,
        "You can state a boundary without having to justify it."
      ]
    ]
  },
  {
    "title": "A friend is pressured",
    "story": "A friend says their partner is asking for private pictures and threatening to end the relationship if they refuse.",
    "question": "Which response is most supportive?",
    "choices": [
      [
        "Tell them it is their duty to send the pictures",
        false,
        "Pressure or threats are not consent."
      ],
      [
        "Listen, respect their choice and help them find safe support",
        true,
        "Support without judgment and prioritise safety."
      ],
      [
        "Share the story publicly to warn others",
        false,
        "Sharing private details without permission can create more harm."
      ]
    ]
  },
  {
    "title": "Respecting someone’s identity",
    "story": "A classmate shares that they are questioning their sexual orientation and asks you not to tell others.",
    "question": "What is a respectful response?",
    "choices": [
      [
        "Keep their confidence and ask how you can support them",
        true,
        "Respecting someone’s privacy and autonomy matters."
      ],
      [
        "Tell others so they can get advice",
        false,
        "Do not disclose someone’s identity without consent."
      ],
      [
        "Tell them they must pick a label today",
        false,
        "Nobody is required to choose a label on a timeline."
      ]
    ]
  }
];

const UI = {
  "en": {
    "home": "Home",
    "explore": "Explore",
    "myths": "Myth Busters",
    "atlas": "Body Atlas",
    "ask": "Ask MITWA",
    "space": "My Space",
    "heroTitle": "Your Sexual Health Companion",
    "heroSubtitle": "Understand your body, explore the sexual health conversations often left unspoken, and build confidence with clear, evidence-informed answers.",
    "exploreCTA": "Explore your body",
    "askCTA": "Find an answer",
    "search": "Search in English, हिन्दी or Hinglish…",
    "discover": "Explore your curiosity",
    "discoverSub": "No awkwardness. Just clear, connected learning.",
    "popular": "Questions people really ask",
    "popularSub": "Discover something useful in a few minutes.",
    "mythToday": "Today’s myth",
    "mythDesc": "What were we told growing up?",
    "learnMore": "Read the explanation",
    "viewAll": "Browse all topics",
    "quick": "Quick Exit",
    "beta": "Hindi summaries · beta"
  },
  "hi": {
    "home": "होम",
    "explore": "खोजें",
    "myths": "मिथक बनाम तथ्य",
    "atlas": "बॉडी एटलस",
    "ask": "MITWA से पूछें",
    "space": "मेरी जगह",
    "heroTitle": "आपका यौन स्वास्थ्य साथी",
    "heroSubtitle": "अपने शरीर को बेहतर समझें, यौन स्वास्थ्य से जुड़ी उन बातों को जानें जिन पर अक्सर खुलकर चर्चा नहीं होती, और सही जानकारी के साथ आत्मविश्वास बढ़ाएँ।",
    "exploreCTA": "ज्ञानकोश देखें",
    "askCTA": "जवाब खोजें",
    "search": "सवाल, विषय या हिंदी शब्द खोजें…",
    "discover": "अपनी जिज्ञासा जानें",
    "discoverSub": "कोई शर्म नहीं। जानकारी आसान भाषा में।",
    "popular": "आपके असली सवाल",
    "popularSub": "कुछ मिनट में नई बात जानें।",
    "mythToday": "आज का मिथक",
    "mythDesc": "बचपन से क्या सुना?",
    "learnMore": "कारण जानें",
    "viewAll": "सभी विषय",
    "quick": "जल्दी बाहर",
    "beta": "हिंदी सारांश · बीटा"
  }
};

const SOURCES = {
  "wet": [
    "NHM India · Peer educator FAQs",
    "https://nhm.gov.in/images/pdf/programmes/RKSK/PE_Training_Manual/PE-Reference-book_FAQ.pdf#page=20"
  ],
  "mast": [
    "Cleveland Clinic · Masturbation",
    "https://my.clevelandclinic.org/health/articles/24332-masturbation"
  ],
  "erect": [
    "Cleveland Clinic · Morning erections",
    "https://health.clevelandclinic.org/morning-wood"
  ],
  "priapism": [
    "NHS · Painful erections",
    "https://www.nhs.uk/symptoms/priapism-painful-erections/"
  ],
  "porn": [
    "UNICEF · Pornography and young people",
    "https://www.unicef.org/harmful-content-online"
  ],
  "hymen": [
    "WHO · Virginity testing",
    "https://www.who.int/publications/i/item/WHO-RHR-18.15"
  ],
  "first": [
    "NHS · Periods",
    "https://www.nhs.uk/conditions/periods/"
  ],
  "start": [
    "NHS · Starting periods",
    "https://www.nhs.uk/conditions/periods/starting-periods/"
  ],
  "periods": [
    "UNICEF India · Menstrual taboos",
    "https://www.unicef.org/india/stories/breaking-chains-menstrual-taboos"
  ],
  "body": [
    "YoungMinds · Body image",
    "https://www.youngminds.org.uk/young-person/coping-with-life/body-image/"
  ],
  "yes": [
    "Planned Parenthood · Consent",
    "https://www.plannedparenthood.org/learn/teens/sex/all-about-consent/"
  ],
  "rel": [
    "Planned Parenthood · Healthy relationships",
    "https://www.plannedparenthood.org/learn/relationships/healthy-relationships"
  ],
  "orientation": [
    "Planned Parenthood · Sexual orientation",
    "https://www.plannedparenthood.org/learn/sexual-orientation/sexual-orientation"
  ],
  "asex": [
    "Planned Parenthood · Asexuality",
    "https://www.plannedparenthood.org/learn/ask-experts/is-there-a-medical-reason-for-asexuality"
  ],
  "gender": [
    "WHO · Gender and health",
    "https://www.who.int/news-room/questions-and-answers/item/gender-and-health"
  ],
  "online": [
    "UNICEF · Sextortion",
    "https://www.unicef.org/parenting/child-care/digital-parenting/what-is-sextortion"
  ],
  "sti": [
    "WHO · Sexually transmitted infections",
    "https://www.who.int/news-room/fact-sheets/detail/sexually-transmitted-infections-%28Stis%29"
  ],
  "guilt": [
    "Planned Parenthood · Guilt and masturbation",
    "https://www.plannedparenthood.org/blog/is-it-normal-to-feel-guilty-after-you-masturbate"
  ],
  "discharge": [
    "NHS · Vaginal discharge",
    "https://www.nhs.uk/symptoms/vaginal-discharge/"
  ],
  "vaginitis": [
    "NHS · Vaginitis",
    "https://www.nhs.uk/conditions/vaginitis/"
  ],
  "love": [
    "Planned Parenthood · Understanding love",
    "https://www.plannedparenthood.org/blog/how-do-you-know-if-youre-in-love"
  ],
  "vulva": [
    "Cleveland Clinic · Labia and natural variation",
    "https://my.clevelandclinic.org/health/body/labia"
  ],
  "vagina": [
    "Cleveland Clinic · Vaginal anatomy",
    "https://my.clevelandclinic.org/health/body/22469-vagina"
  ],
  "clit": [
    "Cleveland Clinic · Clitoris",
    "https://my.clevelandclinic.org/health/body/22823-clitoris"
  ],
  "pain": [
    "WHO · Endometriosis",
    "https://www.who.int/news-room/fact-sheets/detail/endometriosis"
  ],
  "heavy": [
    "NHS · Heavy periods",
    "https://www.nhs.uk/conditions/heavy-periods/"
  ],
  "breasts": [
    "Breast Cancer Now · Breast development",
    "https://breastcancernow.org/about-breast-cancer/awareness/signs-and-symptoms-of-breast-cancer/how-breasts-develop-during-puberty"
  ],
  "breast": [
    "WHO · Breast cancer",
    "https://www.who.int/news-room/fact-sheets/detail/breast-cancer"
  ],
  "menopause": [
    "WHO · Menopause",
    "https://www.who.int/news-room/fact-sheets/detail/menopause"
  ],
  "pelvic": [
    "NHS · Pelvic organ prolapse",
    "https://www.nhs.uk/conditions/pelvic-organ-prolapse/"
  ],
  "gspot": [
    "Sexual Medicine · Systematic review of the G-spot",
    "https://pubmed.ncbi.nlm.nih.gov/34509752/"
  ],
  "testes": [
    "NHS · Testicular pain",
    "https://www.nhs.uk/symptoms/testicle-pain/"
  ],
  "ed": [
    "NHS · Erection difficulties",
    "https://www.nhs.uk/conditions/erection-problems-erectile-dysfunction/"
  ],
  "ec": [
    "WHO · Emergency contraception",
    "https://www.who.int/news-room/fact-sheets/detail/emergency-contraception"
  ],
  "puberty": [
    "Healthdirect · Puberty in boys",
    "https://www.healthdirect.gov.au/life-stages/teenagers-health/puberty-for-boys"
  ],
  "puberty2": [
    "Healthdirect · Puberty in girls",
    "https://www.healthdirect.gov.au/life-stages/teenagers-health/puberty-for-girls"
  ],
  "safe": [
    "Ministry of Health and Family Welfare · Care for survivors of sexual violence",
    "https://platform.who.int/docs/default-source/mca-documents/policy-documents/guideline/IND-GBV-19-01-GUIDELINE-2014-eng-MLC-for-Survivors-of-sexual-ViOlence.pdf#page=53"
  ],
  "child": [
    "Ministry of Women and Child Development · Child Helpline",
    "https://www.wcd.gov.in/child/child-helpline"
  ],
  "women": [
    "Ministry of Women and Child Development · Women Helpline",
    "https://wcd.gov.in/women/help"
  ],
  "fp": [
    "NHM India · Family planning options",
    "https://nhm.gov.in/images/pdf/programmes/family-planing/schemes/CHO_Family_Planning_Booklet-2022_English.pdf#page=7"
  ],
  "screen": [
    "Ministry of Health and Family Welfare · Cervical screening",
    "https://www.mohfw.gov.in/sites/default/files/Module%20for%20Multi-Purpose%20Workers%20-%20Prevention%2C%20Screening%20and%20Control%20of%20Common%20NCDS.pdf#page=74"
  ],
  "cyber": [
    "National Cyber Crime Reporting Portal",
    "https://cybercrime.gov.in/"
  ],
  "choices": [
    "WHO · Contraception",
    "https://www.who.int/news-room/fact-sheets/detail/family-planning-contraception"
  ],
  "emergency": [
    "Government of India · Emergency Response Support System",
    "https://112.gov.in/"
  ]
};

const CROSS_LIST = {
  "Intimate wellbeing": [
    "discharge"
  ],
  "Contraception & choices": [
    "contraception"
  ],
  "Health essentials": [
    "contraception-options",
    "cervical-care"
  ],
  "Pelvic wellbeing": [
    "period-cramps"
  ],
  "Men's wellbeing": [
    "morning-erections",
    "semen-myths",
    "wet-dreams"
  ]
};
