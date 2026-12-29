'use strict';
const SOURCE_WHO='https://www.who.int/news-room/fact-sheets/detail/comprehensive-sexuality-education';
const SOURCE_NHM='https://www.nhm.gov.in/index1.php?lang=1&level=3&lid=421&sublinkid=1247';
const $=s=>document.querySelector(s);
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={route:restoreRoute(),lang:'en',query:'',category:'All',depth:'simple',dailyAnswer:null,quizAnswer:null,mythChoices:{},atlas:'clitoris',scenario:0,scenarioChoice:null,faqQuery:'',font:1,bookmarks:[],cycles:[],warning:"",unavailable:new Set(),quick:false};
const t=()=>UI[state.lang];
const tr=(en,hi)=>state.lang==='hi'&&hi?hi:en;
const btn=(label,action,klass='button',attrs='')=>`<button type="button" class="${klass}" data-action="${action}" ${attrs}>${label}</button>`;
const routeBtn=(label,route,klass='button',extra='')=>`<button type="button" class="${klass}" data-route="${escapeHTML(route)}" ${extra}>${label}</button>`;
const tag=(txt,cls='')=>`<span class="pill ${cls}">${escapeHTML(txt)}</span>`;
const topicsFor = () => searchTopics(state.query,state.category);
const external = ([label,url]) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
const helpButton = () => routeBtn(tr('Get help in India','भारत में मदद लें'),'help','button small outline');
function safetyStrip() {
  return `<div class="support-bar">
    <span>${tr('Immediate danger in India?','भारत में तुरंत खतरा है?')} <a href="tel:112">${tr('Call','कॉल करें')} 112</a></span>
    ${routeBtn(tr('Safety & support','सुरक्षा और मदद'),'help','text-link')}
  </div>`;
}
function safetyCard() {
  return `<aside class="soft-banner safety" role="status">
    <h2>${tr('Do you need help now?', 'क्या आपको अभी मदद चाहिए?')}</h2>
    <p>${tr('If you are in danger or need emergency medical help in India, call','भारत में खतरा हो या तुरंत चिकित्सा की ज़रूरत हो तो कॉल करें')} <a href="tel:112">112</a>.
    ${tr('For a child in distress, call','संकट में किसी बच्चे के लिए कॉल करें')} <a href="tel:1098">1098</a>.</p>
    ${helpButton()}</aside>`;
}
function renderHelp() {
  const services = [
    ['112','Emergency response','आपातकालीन सेवा','For immediate danger or a medical emergency.','तुरंत खतरे या मेडिकल इमरजेंसी में।','emergency'],
    ['1098','Child Helpline','बाल हेल्पलाइन','If you are under 18 and need protection, or you are worried about a child.','अगर आप 18 साल से कम हैं और सुरक्षा चाहिए या आपको किसी बच्चे की चिंता है।','child'],
    ['181','Women Helpline','महिला हेल्पलाइन','For women facing violence or distress, including someone calling on their behalf. Availability can vary by location.','हिंसा या संकट का सामना कर रही महिलाओं के लिए। कोई और भी उनकी ओर से फ़ोन कर सकता है। सेवा क्षेत्र के अनुसार बदल सकती है।','women']
  ];
  return `<section class="page-intro">
  <h1>${tr('Safety and support in India','भारत में सुरक्षा और सहायता')}</h1>
    <p>${tr('If someone has hurt or pressured you, it is not your fault. If possible, move somewhere safe and contact someone you trust. After a sexual assault, seek medical care as soon as you can at a hospital.','अगर किसी ने आपको चोट पहुँचाई है या दबाव डाला है तो यह आपकी गलती नहीं है। हो सके तो सुरक्षित जगह जाएँ और किसी भरोसेमंद व्यक्ति से बात करें। यौन हमले के बाद जल्द से जल्द अस्पताल में चिकित्सा लें।')}</p>
    <p>${tr('MITWA cannot receive reports or send help. Calls may appear in your call history. Use a safe device if possible.','MITWA शिकायत दर्ज नहीं करता और मदद नहीं भेज सकता। कॉल फ़ोन के रिकॉर्ड में दिख सकती है। संभव हो तो सुरक्षित डिवाइस इस्तेमाल करें।')}</p></section>
    <div class="card-list">${services.map(([num,en,hi,desc,descHi,source])=>`<section class="panel">
  <h2>${tr(en,hi)}</h2>
      <a class="button" href="tel:${num}">${tr('Call','कॉल करें')} ${num}</a>
  <p>${tr(desc,descHi)}</p>${external(SOURCES[source])}</section>`).join('')}</div>
    <section class="section panel">
  <h2>${tr('Threats or intimate images online','ऑनलाइन धमकी या निजी तस्वीरें')}</h2>
    <p>${tr('You can report online threats to the police through the national portal. If you are under 18, ask a trusted adult for help.','राष्ट्रीय पोर्टल से पुलिस को ऑनलाइन धमकी की शिकायत कर सकते हैं। अगर आप 18 साल से कम हैं तो किसी भरोसेमंद वयस्क की मदद लें।')}</p>
    ${external(SOURCES.cyber)}<p>${external(SOURCES.online)}</p></section>
    <section class="panel">
  <h2>${tr('Health support','स्वास्थ्य सहायता')}</h2>
    <p>${external(['National Health Mission · Adolescent Friendly Health Clinics', SOURCE_NHM])}</p>
    <p>${external(SOURCES.safe)}</p></section>`;
}
function editorialNote(a) {
  const review = a.review;
  const signed = review && review.reviewer && review.credentials && review.date &&
    review.date <= indiaToday() && review.nextReview > indiaToday();
  return `<section class="muted-panel">
  <h3>Sources and review</h3>
    <p>${signed ? `Reviewed by ${escapeHTML(review.reviewer)}, ${escapeHTML(review.credentials)} on ${escapeHTML(review.date)}. Next review ${escapeHTML(review.nextReview)}.` :
    'Clinical review pending. These references are for further reading. A clinician has yet to verify this article and its Hindi summary.'}</p>
    <ul>${a.sources.map(id=>`<li>${external(SOURCES[id])}</li>`).join('')}</ul>
    <p>International sources may describe services outside India. For local support, use the India help page.</p>
    ${routeBtn('Editorial policy & corrections','trust','text-link')}</section>`;
}
function renderAsk() {
  const q = state.faqQuery.trim();
  const items = q ? searchTopics(q) : ['periods','discharge','female-masturbation','hymen','pelvic-health','breast-awareness','wet-dreams','masturbation','porn-habits','sexual-orientation'].map(byId);
  return `<section class="page-intro"><span class="eyebrow">${t().ask}</span>
    <h1>${tr('What would you like to know?', 'आप क्या जानना चाहते हैं?')}</h1>
    <p>${tr('Search our education library. This is not a live chat or a diagnosis.','जानकारी के लिए लेख खोजें। यह लाइव चैट या बीमारी की जाँच नहीं है।')}</p></section>
    <div class="panel">
  <form id="ask-form" class="question-form">
    <div class="search-wrap"><input id="ask-search" class="search-input" aria-label="${t().ask}" type="search" autocomplete="off" spellcheck="false" spellcheck="false" placeholder="${t().search}" value="${escapeHTML(state.faqQuery)}"></div>
    <button class="button" type="submit">${tr('Find my answer','जवाब खोजें')}</button></form>
    <p>${tr('Search stays on this page. Please leave out names and personal medical details.','खोज इसी पेज पर होती है। नाम और निजी मेडिकल जानकारी न लिखें।')}</p>
    ${needsSupport(q) ? safetyCard() : ''}
    ${q && items.length>1 ? '<p>'+tr('More than one topic matches. Choose the closest question below.','एक से अधिक लेख मिले हैं। नीचे अपना सवाल चुनें।')+'</p>' : ''}
    <h2 tabindex="-1" id="matches" aria-live="polite">${q ? items.length+' '+tr('matches','नतीजे') : tr('Suggested questions','सुझाए गए सवाल')}</h2>
    ${items.length ? `<div class="card-list">${items.map(articleCard).join('')}</div>` :
    `<div class="empty">
  <p>${tr('No matching topic. Try “period cramps”, “STI” or “consent”.','कोई लेख नहीं मिला। “माहवारी”, “सहमति” या “STI” खोजें।')}</p>${helpButton()} ${routeBtn(t().viewAll,'explore','button small')}</div>`}</div>`;
}

function nav(){const items=[['home',t().home,'⌂'],['explore',t().explore,'⌕'],['myths',t().myths,'✦'],['atlas',t().atlas,'◎'],['ask',t().ask,'?'],['space',t().space,'♡']];return items.map(([key,label,sym])=>`<button type="button" class="nav-btn ${state.route===key||state.route.startsWith('article/')&&key==='explore'?'active':''}" data-route="${key}" ${state.route===key?'aria-current="page"':''}>${escapeHTML(label)}</button>`).join('')}

function header(){return `<header class="site-header">
  <div class="header-inner"><a href="#home" class="brand" data-route="home" aria-label="MITWA Home"><span class="brand-mark">M</span><span><span class="brand-title">MITWA</span><span class="brand-sub">India · Sexual health education</span></span></a>
  <nav class="desktop-nav" aria-label="Main navigation">${nav()}</nav>
  <div class="header-actions"><button class="icon-button" data-action="language" title="English / हिंदी सारांश · beta">${state.lang==='en'?'हिंदी':'EN'}</button><button class="icon-button" data-action="font" title="Increase text size" aria-label="Adjust text size">A+</button><button class="icon-button exit-btn" data-action="quickexit" aria-label="Quick exit" title="Hide content quickly; does not erase browser history">↗ ${t().quick}</button></div></div></header>`}

function footer(){return `<footer class="footer">
  <div class="footer-inner">
  <div><strong class="detail-1">MITWA</strong>
  <p>MITWA India · Sexual health education for adolescents and adults.</p>
  <p>Editorial preview. Clinical and Hindi review pending. For learning only. We cannot provide personal medical advice or emergency care.</p></div>
  <div>
  <p>Published by UK Dreamers Limited · <a href="mailto:app.mitwa@gmail.com">app.mitwa@gmail.com</a></p>
  <p>Search runs on this device. Bookmarks and cycle entries can be visible to others using this browser.</p>
  <div><a href="#trust">Privacy, sources & corrections</a><a href="#help">Get help in India</a><a href="${SOURCE_WHO}" target="_blank" rel="noopener noreferrer">WHO: sexuality education</a><a href="${SOURCE_NHM}" target="_blank" rel="noopener noreferrer">India NHM services</a></div></div></div></footer>`}

function bottomNav(){return `<nav class="bottom-nav" aria-label="Mobile navigation">${[['home',t().home,'⌂'],['explore',t().explore,'⌕'],['myths',tr('Myths','मिथक'),'✦'],['atlas',tr('Atlas','एटलस'),'◎'],['ask',tr('Ask','पूछें'),'?'],['space',tr('Saved','सहेजे'),'♡']].map(([key,label,sym])=>`<button type="button" data-route="${key}" class="${state.route===key||state.route.startsWith('article/')&&key==='explore'?'active':''}"><span class="nav-emoji" aria-hidden="true">${sym}</span>${escapeHTML(label)}</button>`).join('')}</nav>`}

function articleCard(a){return `<button class="article-card" data-route="article/${a.id}"><span class="eyebrow-line">${tag(a.category,'lav')}</span>
  <h3>${escapeHTML(tr(a.title,a.hi))}</h3>
  <p>${escapeHTML(tr(a.short,a.shortHi))}</p><span class="bottom">Read & explore <span aria-hidden="true">↗</span></span></button>`}

function renderHome(){const selected=['periods','discharge','breast-awareness','vulva-vagina','pelvic-health','female-masturbation','wet-dreams','masturbation','erection-concerns','sexual-orientation'];const myth=byId('periods');return `<section class="hero">
  <div class="hero-copy"><span class="eyebrow">${tr('MITWA INDIA · SEXUAL HEALTH EDUCATION','MITWA भारत · यौन स्वास्थ्य शिक्षा')}</span>
  <h1>${t().heroTitle}</h1>
  <p>${t().heroSubtitle}</p>
  <div class="hero-actions">${routeBtn('📖 '+t().exploreCTA,'explore','button light')}${routeBtn('✦ '+t().askCTA,'ask','button coral')}</div></div>
  <div class="hero-art" aria-hidden="true">
  <div class="orb"></div>
  <div class="orb two"></div>
  <div class="art-card one"><span class="art-icon">💡</span><br><strong>Why do periods hurt?</strong>
  <p>Periods, hormones and body confidence—explained.</p></div>
  <div class="art-card two"><span class="art-icon">🌈</span><br><strong>Every body belongs.</strong>
  <p>Real knowledge. No assumptions.</p></div><span class="star s1">✳</span><span class="star s2">✳</span></div></section>

<div class="note-strip">🔒 <span>${tr('No account needed. Search stays on this page. Editorial preview · clinical review pending.','खाता ज़रूरी नहीं है। खोज इसी पेज पर होती है। चिकित्सकीय समीक्षा बाकी है।')}</span></div>

<form id="home-search-form">
  <div class="search-wrap"><span aria-hidden="true">⌕</span><input class="search-input" id="home-search" type="search" spellcheck="false" placeholder="${t().search}" value="${escapeHTML(state.query)}" autocomplete="off" aria-label="Search MITWA topics" /><button class="button small" type="submit">Search ↗</button></div></form>
  <p class="small-muted detail-2">Try: periods · vaginal discharge · breast health · body confidence · nightfall · consent · LGBTQ+</p>

<section class="section">
  <div class="section-head">
  <div><span class="eyebrow">01 / START HERE</span>
  <h2>${t().discover}</h2>
  <p>${t().discoverSub} Women’s health leads this featured collection, while men’s health and LGBTQ+ learning stay easy to find.</p></div>${routeBtn(t().viewAll+' →','explore','text-link')}</div>
  <div class="topic-grid">${HOME_CATEGORIES.map(([name,emoji,desc])=>`<button type="button" class="topic-card" data-category="${escapeHTML(name)}"><span class="topic-icon">${emoji}</span><strong>${escapeHTML(name)}</strong><span>${escapeHTML(desc)} →</span></button>`).join('')}</div></section>

<section class="section">
  <div class="two-col">
  <div class="feature-panel"><span class="eyebrow">✦ ${t().mythToday}</span>
  <h3>“Period blood is dirty.”</h3>
  <p>Let’s challenge this old myth.</p>
  <div class="button-row">${btn('MYTH','myth-daily','button small outline','data-choice="myth"')}${btn('FACT','myth-daily','button small outline','data-choice="fact"')}</div>${state.dailyAnswer?`<div class="myth-feedback"><strong>${state.dailyAnswer==='myth'?'Correct!':'A common misconception.'}</strong> ${escapeHTML(myth.fact)}<br><br>${routeBtn('Learn why ↗','article/periods','button small')}</div>`:''}</div>
  <div class="feature-panel lav"><span class="eyebrow">FOR REAL LIFE</span>
  <h3>Relationships are more than romance.</h3>
  <p>Navigate boundaries, communication, digital pressure and consent through real-life situations.</p>${routeBtn('Try a scenario →','scenarios','button')}</div></div></section>

<section class="section">
  <div class="section-head">
  <div><span class="eyebrow">02 / YOUR REAL QUESTIONS</span>
  <h2>Questions people really ask — across every body</h2>
  <p>${t().popularSub}</p></div>${routeBtn('View more →','explore','text-link')}</div>
  <div class="card-list">${selected.map(id=>articleCard(byId(id))).join('')}</div></section>

<section class="section">
  <div class="two-col">
  <div class="feature-panel lav"><span class="eyebrow">EVERY IDENTITY COUNTS</span>
  <h3>Every identity. Every body. Every question.</h3>
  <p>Whether you are exploring your identity or simply want to understand others better, you belong here.</p>
  <div><button type="button" class="button" data-category="LGBTQ+ &amp; identity">Explore LGBTQ+ learning →</button></div></div>
  <div class="feature-panel"><span class="eyebrow">INTERACTIVE ANATOMY</span>
  <h3>Know your body. Not just the myths.</h3>
  <p>Meet the parts nobody explained properly, with easy explanations and common myths debunked.</p>
  <div>${routeBtn('Explore the body atlas →','atlas','button')}</div></div></div></section>`}

function renderExplore(){const items=topicsFor();return `<section class="page-intro"><span class="eyebrow">${tr('THE INTERACTIVE ENCYCLOPEDIA','ज्ञानकोश')}</span>
  <h1>${tr('Knowledge begins with curiosity.','अपना सवाल खोजें।')}</h1>
  <p>Explore women’s health first, then discover men’s health, LGBTQ+ wellbeing, consent and shared questions. Everyone can explore every topic.</p></section>
  <div class="search-wrap"><span aria-hidden="true">⌕</span><input id="explore-search" spellcheck="false" class="search-input" type="search" value="${escapeHTML(state.query)}" autocomplete="off" placeholder="${t().search}" aria-label="Search topics"/>${state.query?btn('✕ Clear','clear-search','button small outline'):''}</div>${needsSupport(state.query)?safetyCard():''}<div class="filters"><button type="button" class="filter ${state.category==='All'?'active':''}" data-category="All">All (${TOPICS.length})</button>${CATEGORIES.map(x=>`<button type="button" class="filter ${state.category===x[0]?'active':''}" data-category="${escapeHTML(x[0])}">${x[1]} ${escapeHTML(x[0])}</button>`).join('')}</div>
  <p class="small-muted" aria-live="polite">${items.length} topics found ${state.query?`for “${escapeHTML(state.query)}”`:''}</p>${items.length?`<div class="card-list">${items.map(articleCard).join('')}</div>`:`<div class="empty"><strong>No matching topic.</strong>
  <p>Try “wet dreams”, “periods”, “consent”, “hand practice” or a broader phrase.</p>${btn('Show all topics','reset-filters','button small')}</div>`}`}

function renderArticle(id){const a=byId(id);if(!a)return renderExplore();const saved=state.bookmarks.includes(a.id);const quizChoice=state.quizAnswer?.id===a.id?state.quizAnswer.choice:null;return `<div class="page-intro"><button class="text-link" data-route="explore">← Back to encyclopedia</button></div>
  <div class="article-layout">
  <article class="panel article-detail">
  <div class="tag-line">${tag(a.category,'lav')}${tag('Education · India','coral')}</div>
  <h1>${escapeHTML(tr(a.title,a.hi))}</h1>
  <p class="small-muted">${tr('Educational preview · clinical review pending','शैक्षिक प्रारूप · चिकित्सकीय समीक्षा बाकी है')}</p>
  <div class="button-row">${btn(saved?'♥ Saved':'♡ Save for later','bookmark','button small outline',`data-id="${a.id}"`)}</div>
  <h3>Quick answer</h3>
  <div class="segmented" role="group" aria-label="Explanation depth"><button type="button" data-depth="simple" class="${state.depth==='simple'?'active':''}">⚡ Simple</button><button type="button" data-depth="deep" class="${state.depth==='deep'?'active':''}">🔬 In depth</button></div>
  <div lang="${state.depth==='deep'?'en':state.lang}" class="answer-box" aria-live="polite">
  <p>${escapeHTML(state.depth==='simple'?tr(a.short,a.shortHi):a.deep)}</p></div>
  <h3>Myth vs reality</h3>
  <div class="myth-article">
  <p><strong>❌ Myth:</strong> ${escapeHTML(a.myth)}</p>
  <p class="detail-3"><strong>✓ Fact:</strong> ${escapeHTML(a.fact)}</p></div>
  <h3>Check your understanding</h3>
  <p>${escapeHTML(a.quiz.q)}</p>${a.quiz.options.map((option,i)=>`<button type="button" class="quiz-option ${quizChoice===i?'selected':''}" data-quiz="${i}" data-id="${a.id}" aria-pressed="${quizChoice===i}"><span>${'ABC'[i]}.</span>${escapeHTML(option)}</button>`).join('')}${quizChoice!==null?`<div class="feedback ${quizChoice===a.quiz.correct?'':'warn'}" role="status"><strong>${quizChoice===a.quiz.correct?'That’s right!':'Good question—here’s the explanation.'}</strong>
  <p class="detail-4">${escapeHTML(a.quiz.why)}</p></div>`:''}<h3>When to seek support</h3>
  <p>If you are experiencing pain, persistent distress, significant changes, or a situation that feels unsafe, consider speaking with a qualified health professional or an appropriate support service.</p>${helpButton()}${editorialNote(a)}</article>
  <aside>
  <div class="sidebar-card"><span class="eyebrow">KEEP EXPLORING</span>
  <h3>Related questions</h3>${a.related.map(id=>byId(id)).filter(Boolean).map(r=>`<button class="related-item" data-route="article/${r.id}">↗ ${escapeHTML(tr(r.title,r.hi))}</button>`).join('')}</div></aside></div>`}

function renderMyths(){let ids=['periods','hymen','discharge','female-masturbation','body-diversity','breast-development','masturbation','wet-dreams','semen-myths','sexual-orientation'];return `<section class="page-intro"><span class="eyebrow">MYTH BUSTERS</span>
  <h1>Things we were told. Let's check.</h1>
  <p>Tap Myth or Fact. Discover what evidence says about common rumours, cultural taboos and body misconceptions.</p></section>
  <div class="card-list">${ids.map(id=>{const a=byId(id),choice=state.mythChoices[id];return `<div class="panel"><span class="eyebrow">❓ MYTH CHECK</span>
  <h3 class="detail-5">“${escapeHTML(a.myth)}”</h3>
  <div class="button-row">${btn('Myth','myth-choice','button small outline',`data-id="${id}" data-choice="myth"`)}${btn('Fact','myth-choice','button small outline',`data-id="${id}" data-choice="fact"`)}</div>${choice?`<div class="feedback ${choice==='myth'?'':'warn'}"><strong>${choice==='myth'?'Correct: this is a myth.':'This one is a myth.'}</strong>
  <p>${escapeHTML(a.fact)}</p>${routeBtn('Read explanation ↗','article/'+id,'button small')}</div>`:''}</div>`}).join('')}</div>`}

function renderAtlas(){const a=ATLAS.find(x=>x.id===state.atlas)||ATLAS[0];return `<section class="page-intro"><span class="eyebrow">INTERACTIVE BODY ATLAS</span>
  <h1>Know your body.</h1>
  <p>Tap a labelled concept to learn how it works and what the myths get wrong. This simple diagram is illustrative, not a clinical anatomical drawing.</p></section>
  <div class="atlas-layout">
  <div class="atlas-diagram"><svg viewBox="0 0 340 360" role="img" aria-label="Illustrative body atlas with interactive labels; corresponding buttons are also available beneath the diagram"><defs><linearGradient id="body-grad" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cde7dc"/><stop offset="1" stop-color="#a6ceca"/></linearGradient></defs><ellipse cx="170" cy="85" rx="52" ry="57" fill="url(#body-grad)" stroke="#6aa89d" stroke-width="2"/><rect x="148" y="136" width="44" height="26" fill="url(#body-grad)"/>
  <path d="M116 155 Q88 159 75 209 L58 304 Q52 322 67 326 Q80 331 87 314 L111 230 L113 345 L226 345 L229 230 L253 314 Q260 330 274 326 Q288 322 283 304 L265 209 Q252 156 221 155 Z" fill="url(#body-grad)" stroke="#6aa89d" stroke-width="2"/><g fill="none" stroke="#5ba29a" stroke-width="2">
  <path d="M145 180 Q170 206 195 180"/>
  <path d="M145 260 Q170 290 195 260"/></g><g font-size="11" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle"><g data-atlas="breasts" role="button" tabindex="0" aria-label="Explore breasts and chest"><rect x="10" y="151" rx="11" width="100" height="31" fill="white" stroke="#b6d6c8"/><text x="60" y="171" fill="#0e6c74">Chest</text></g><g data-atlas="uterus" role="button" tabindex="0" aria-label="Explore uterus"><rect x="226" y="230" rx="11" width="101" height="31" fill="white" stroke="#b6d6c8"/><text x="276" y="250" fill="#0e6c74">Uterus</text></g><g data-atlas="prostate" role="button" tabindex="0" aria-label="Explore prostate"><rect x="10" y="269" rx="11" width="95" height="31" fill="white" stroke="#b6d6c8"/><text x="57" y="288" fill="#0e6c74">Prostate</text></g><g data-atlas="clitoris" role="button" tabindex="0" aria-label="Explore clitoris"><rect x="226" y="294" rx="11" width="101" height="31" fill="white" stroke="#b6d6c8"/><text x="276" y="313" fill="#0e6c74">Clitoris</text></g></g></svg>
  <p class="atlas-visual-capt">Schematic learning map • not to anatomical scale • select the labelled regions or choose below</p>
  <div class="anatomy-list">${ATLAS.map(x=>`<button type="button" class="${state.atlas===x.id?'active':''}" data-atlas="${x.id}">${x.emoji} ${x.label}</button>`).join('')}</div></div>
  <div class="panel"><span class="pill mint">Selected concept</span>
  <h2 class="detail-6">${a.emoji} ${escapeHTML(a.label)}</h2>
  <p>${escapeHTML(a.description)}</p>
  <div class="myth-article"><strong>Common myth</strong>
  <p>${escapeHTML(a.myth)}</p><strong>What we know</strong>
  <p class="detail-7">${escapeHTML(a.fact)}</p></div>
  <div class="soft-banner"><strong>Remember</strong>
  <p class="detail-4">A diagram cannot assess your body or symptoms. For sudden severe pain, injury or concerning changes, seek appropriate professional care.</p></div>${routeBtn(tr(byId(a.article).title,byId(a.article).hi)+' ↗','article/'+a.article,'button')}</div></div>`}

function renderScenarios(){const s=SCENARIOS[state.scenario],choice=state.scenarioChoice;return `<section class="page-intro"><span class="eyebrow">REAL-LIFE LEARNING</span>
  <h1>What would you do?</h1>
  <p>Practice respectful choices and healthy boundaries through relatable scenarios. There is no pressure and no personal information required.</p>${helpButton()}</section>
  <div class="panel"  class="detail-8">
  <div class="eyebrow-line">${tag(`Scenario ${state.scenario+1} of ${SCENARIOS.length}`,'lav')}</div>
  <h2 class="detail-9">${escapeHTML(s.title)}</h2>
  <div class="soft-banner">${escapeHTML(s.story)}</div>
  <h3>${escapeHTML(s.question)}</h3>${s.choices.map(([label,correct,feedback],i)=>`<button type="button" data-scenario-answer="${i}" class="scenario-option ${choice===i?'selected':''}" aria-pressed="${choice===i}"><span>${i+1}.</span> ${escapeHTML(label)}</button>`).join('')}${choice!==null?`<div role="status" class="feedback ${s.choices[choice][1]?'':'warn'}"><strong>${s.choices[choice][1]?'A respectful choice.':'Let’s unpack this.'}</strong>
  <p class="detail-10">${escapeHTML(s.choices[choice][2])}</p></div>`:''}<div class="detail-11">${btn('← Previous','prev-scenario','button outline',''+(state.scenario===0?'disabled':''))}${btn(state.scenario===SCENARIOS.length-1?'Start again ↺':'Next scenario →','next-scenario','button')}</div></div>`}

function renderCycle(){return `<section class="page-intro"><span class="eyebrow">MY SPACE / OPTIONAL TRACKER</span>
  <h1>Optional cycle log.</h1>
  <p>Track dates for personal reflection if useful to you. Your entries are stored in this browser, not uploaded. This is not a medical or fertility prediction tool.</p></section>
  <div class="two-col">
  <div class="panel">
  <h2>Log a period</h2>
  <p class="small-muted">Dates follow India Standard Time. Entries expire 90 days after you save them, regardless of the period date. Removal is attempted when you next open the app, view your log or save an entry. Browser storage is not encrypted and can be accessible to someone using the same browser profile.</p>
  <form id="cycle-form">
  <div class="form-grid">
  <div class="field"><label for="cycle-start">Start date *</label><input id="cycle-start" name="start" required type="date" max="${indiaToday()}"/></div>
  <div class="field"><label for="cycle-end">End date</label><input id="cycle-end" name="end" type="date" max="${indiaToday()}"/></div>
  <div class="field"><label for="cycle-flow">Flow (optional)</label><select id="cycle-flow" name="flow"><option value="Not recorded">Not recorded</option><option>Light</option><option>Medium</option><option>Heavy</option></select></div>
  <div class="field"><span>Symptoms (optional)</span>
  <div class="check-row">${['Cramps','Headache','Bloating','Mood changes'].map(x=>`<label><input type="checkbox" name="symptom" value="${escapeHTML(x)}"/> ${escapeHTML(x)}</label>`).join('')}</div></div></div>
  <div class="detail-12"><button class="button" type="submit">Save to this browser</button></div>
  <p id="cycle-status" role="status" class="small-muted detail-2"></p></form></div>
  <div class="panel">
  <div class="section-head detail-13">
  <div>
  <h3>Saved entries</h3>
  <p>${state.unavailable.has('cycles')?'Count unavailable':state.cycles.length+' entries'} • 90 days from saving</p></div>${state.cycles.length?btn('Delete all','clear-cycles','button small outline'):''}</div>${state.cycles.length?state.cycles.map(x=>`<div class="period-entry">
  <div><strong>${escapeHTML(x.start)}</strong> ${x.end?'– '+escapeHTML(x.end):''}<br><span class="small-muted">${escapeHTML(x.flow)}${x.symptoms.length?' · '+escapeHTML(x.symptoms.join(', ')):''}</span></div><button class="icon-button" data-remove-cycle="${escapeHTML(x.id)}" aria-label="Delete entry from ${escapeHTML(x.start)}">Delete</button></div>`).join(''):`<div class="empty">${state.unavailable.has('cycles')?'Saved entries unavailable.':'No entries saved.'} You do not need to use this feature to learn on MITWA.</div>`}<div class="soft-banner"><strong>Important</strong>
  <p class="detail-3">This log does not predict fertile days, diagnose disorders or replace contraception. For severe pain or unusually heavy bleeding, seek qualified healthcare advice.</p></div></div></div>`}

function renderSpace(){return `<section class="page-intro"><span class="eyebrow">MY SPACE</span>
  <h1>Your learning. Your choice.</h1>
  <p>Bookmark useful topics and choose what this browser remembers. There is no account.</p></section>
  <div class="two-col">
  <div class="panel">
  <h2>♡ Saved topics</h2>${state.bookmarks.length?`<div class="detail-14">${state.bookmarks.map(byId).filter(Boolean).map(x=>`<button class="related-item" data-route="article/${x.id}">${escapeHTML(tr(x.title,x.hi))} ↗</button>`).join('')}</div>${btn('Clear bookmarks','clear-bookmarks','button small outline')}`:`<div class="empty">${state.unavailable.has('bookmarks')?'Saved topics unavailable.':'Nothing bookmarked yet.'} Open an article and tap “Save for later”.</div>`}</div>
  <div class="panel">
  <h2>Privacy controls</h2>
  <div class="settings-row">
  <div><strong>Text size</strong>
  <p>Make the app easier to read.</p></div>${btn('A+ / A−','font','button small outline')}</div>
  <div class="settings-row">
  <div><strong>Language</strong>
  <p>Hindi titles and summaries are in beta. Full articles and quizzes are in English.</p></div>${btn(state.lang==='en'?'हिंदी':'English','language','button small outline')}</div>
  <div class="settings-row">
  <div><strong>Cycle records</strong>
  <p>${state.unavailable.has('cycles')?'Unknown number of':state.cycles.length} optional entries saved to this browser.</p></div>${routeBtn('Open log','tracker','button small outline')}</div>
  <div class="settings-row">
  <div><strong>Clear all saved MITWA data</strong>
  <p>Remove bookmarks and cycle records from this browser. This does not erase your browsing history.</p></div>${btn('Clear data','clear-all','button small outline')}</div>${routeBtn('How privacy works →','trust','button outline')}</div></div>`}

function renderTrust(){return `<section class="page-intro"><span class="eyebrow">TRANSPARENCY BY DESIGN</span>
  <h1>Privacy & trust.</h1>
  <p>MITWA India offers sexual health education for adolescents and adults. It is not an emergency or medical consultation service.</p></section>
  <div class="two-col">
  <div class="panel">
  <h3>What this version does</h3>
  <p>Search and Q&A matching run entirely in your browser with the education library. Bookmarks and optional menstrual logs use <code>localStorage</code> in the current browser profile. Cycle entries expire 90 days from the time you save them. Removal is attempted on the next app opening, log view or save. Bookmarks remain until you remove them. Use My Space to clear data.</p>
  <h3>What “Quick Exit” means</h3>
  <p>Quick Exit shows a neutral Notes screen and replaces the current page title and topic fragment. The site address may still be visible. Reload to reopen. The notes are temporary. It does not erase browser history, previous pages, saved data, calls, downloads, system screenshots, or network logs.</p>
  <h3>What it cannot guarantee</h3>
  <p>Following links, calling or emailing leaves MITWA and may leave records on your device. No account is required, but a web hosting provider may still process technical connection information. Local storage is not encrypted and can be seen by someone who has access to your browser profile.</p></div>
  <div class="panel">
  <h3>Publishing and corrections</h3>
  <p>Publisher and operator: UK Dreamers Limited (company 14886706). Clinical and editorial lead: Dr Aman Sharma. This role does not mean the drafts have been approved.</p>
  <p>To flag an error, email <a href="mailto:app.mitwa@gmail.com?subject=MITWA%20correction">app.mitwa@gmail.com</a> with the article title, the sentence in question and a source if available. Leave out personal health information. The editorial lead checks the source, updates or withdraws affected content and records any new review date. This inbox is not an emergency service.</p>
  <h3>Health information status</h3>
  <p>This is general educational information, not personal diagnosis, therapy or emergency support. Article content is a draft and is <strong>not yet clinician-reviewed</strong>. References are listed on each article. Clinical and language review and safeguarding tests are pending.</p>
  ${window.__MITWA_CONFIG__ ? '<h3>Reviewed India updates</h3><p>Request published summaries from Sanity. This shares connection information, never your search or log.</p><button type="button" class="button small" data-action="updates">Check for updates</button><div id="updates" role="status"></div>' : ''}<h3>Trusted starting points</h3>
  <p><a href="${SOURCE_WHO}" target="_blank" rel="noopener noreferrer">WHO comprehensive sexuality education ↗</a></p>
  <p><a href="${SOURCE_NHM}" target="_blank" rel="noopener noreferrer">National Health Mission adolescent-friendly services ↗</a></p>
  <h3>Who is welcome?</h3>
  <p>People of diverse genders, orientations, body types, abilities, religions and backgrounds. Nobody needs to identify themselves to learn.</p></div></div>`}

function main() {
  if (state.route.startsWith('article/')) return renderArticle(state.route.slice(8));
  const views = new Map([
    ['home',renderHome], ['explore',renderExplore], ['myths',renderMyths],
    ['atlas',renderAtlas], ['scenarios',renderScenarios], ['ask',renderAsk],
    ['tracker',renderCycle], ['space',renderSpace], ['trust',renderTrust], ['help',renderHelp]
  ]);
  return (views.get(state.route) || renderHome)();
}

function readDevice() {
  state.warning = '';
  for (const key of Object.keys(keys)) {
    try {
      const saved = readList(key);
      const items = key === 'cycles' ? pruneCycles(saved) : saved.filter(id=>byId(id));
      state[key] = items;
      state.unavailable.delete(key);
      if (saved.length !== items.length) persist(key, items);
    } catch {
      state.unavailable.add(key);
      state.warning = 'Browser storage could not be checked. Earlier data may still be on this device.';
    }
  }
}
function changeSaved(key, next) {
  try {
    if (state.unavailable.has(key) && next.length) throw new Error('Read failed');
    persist(key, next);
    state[key] = next;
    state.unavailable.delete(key);
    state.warning = '';
    return true;
  } catch {
    state.warning = 'Change not confirmed. Previously saved data may still be in this browser. Check site storage before leaving a shared device.';
    return false;
  }
}
function clearSaved(list) {
  if (!confirm('Delete the selected MITWA data from this browser?')) return;
  let success = list.map(key=>changeSaved(key, [])).every(Boolean);
  if (list.length === 2) {
    try {
      localStorage.removeItem('mitwa-privacy-mode');
      if (localStorage.getItem('mitwa-privacy-mode') !== null) success = false;
    } catch { success = false; }
  }
  if (!success) state.warning = 'Deletion not confirmed. Data may remain. Check this browser’s site data settings.';
  else state.warning = 'Deletion verified in this browser.';
  if (list.length === 2) state.query = state.faqQuery = '';
  render();
}
function restoreRoute() {
  try { return decodeURIComponent(location.hash.slice(1)) || 'home'; }
  catch { return 'home'; }
}
function hidePage() {
  state.quick = true;
  state.query = state.faqQuery = '';
  state.route = 'home';
  state.category = 'All';
  state.quizAnswer = state.scenarioChoice = state.dailyAnswer = null;
  state.mythChoices = {};
  document.title = 'Notes';
  document.documentElement.lang = 'en';
  document.querySelector('.skip-link').hidden = true;
  $('#app').innerHTML = '<main class="quick-screen"><div><h1>Notes</h1><textarea aria-label="Notes" placeholder="Write a note…" autocomplete="off"></textarea></div></main>';
  try { history.replaceState(null,'',location.pathname); }
  catch { location.replace('#'); }
  window.scrollTo(0,0);
  $('#app textarea').focus();
}
function render() {
  if (state.quick) return;
  const focusId = document.activeElement?.id;
  const sel = document.activeElement?.selectionStart;
  document.documentElement.style.setProperty('--size',state.font);
  document.documentElement.lang = state.lang === 'hi' ? 'hi' : 'en-IN';
  if (state.route === 'tracker' || state.route === 'space') {
    const current = pruneCycles(state.cycles);
    if (current.length !== state.cycles.length) changeSaved('cycles',current);
  }
  const warning = state.warning ? `<div class="soft-banner" role="alert">${escapeHTML(state.warning)}</div>` : '';
  $('#app').innerHTML = `${header()}${safetyStrip()}<main id="app-main" class="container" tabindex="-1">
    ${warning}${state.lang==='hi' ? '<p class="language-note">हिंदी सारांश · बीटा — सभी लेखों के शीर्षक और छोटे जवाब हिंदी में हैं। विस्तृत लेख और क्विज़ अंग्रेज़ी में हैं। अनुवाद की समीक्षा बाकी है।</p>' : ''}
    ${main()}</main>${footer()}${bottomNav()}`;
  if (focusId) {
    const el = document.getElementById(focusId);
    el?.focus({preventScroll:true});
    if (sel != null && el?.type==='search') el.setSelectionRange(sel,sel);
  }
}
function visit(route, push = true, category = 'All', keepQuery = false) {
  if (state.quick) return;
  state.route = route;
  state.depth = 'simple';
  state.quizAnswer = state.scenarioChoice = state.dailyAnswer = null;
  state.warning = state.unavailable.size ? 'Storage unavailable. Earlier data may remain in this browser.' : '';
  state.category = category;
  if (!keepQuery) state.query = '';
  if (route !== 'ask') state.faqQuery = '';
  if (route === 'tracker' || route === 'space') readDevice();
  const hash = '#' + encodeURI(route);
  if (push && location.hash !== hash) location.hash = hash;
  render();
  $('#app-main').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
}
function onAction(el) {
  const {action,id,choice} = el.dataset;
  switch (action) {
    case 'updates': return loadApprovedContent();
    case 'language': state.lang = state.lang === 'en' ? 'hi' : 'en'; break;
    case 'font': state.font = state.font >= 1.18 ? 1 : Math.round((state.font+.09)*100)/100; break;
    case 'quickexit': return hidePage();
    case 'bookmark':
      changeSaved('bookmarks',state.bookmarks.includes(id) ? state.bookmarks.filter(x=>x!==id) : [id,...state.bookmarks]);
      break;
    case 'clear-bookmarks': return clearSaved(['bookmarks']);
    case 'clear-cycles': return clearSaved(['cycles']);
    case 'clear-all': return clearSaved(['bookmarks','cycles']);
    case 'reset-filters': state.category = 'All'; state.query = ''; break;
    case 'clear-search': state.query = ''; break;
    case 'myth-daily': state.dailyAnswer = choice; break;
    case 'myth-choice': state.mythChoices[id] = choice; break;
    case 'prev-scenario': state.scenario = Math.max(0,state.scenario-1); state.scenarioChoice = null; break;
    case 'next-scenario': state.scenario = (state.scenario+1)%SCENARIOS.length; state.scenarioChoice = null; break;
    default: return;
  }
  render();
  if (state.warning) $('[role="alert"]')?.scrollIntoView({block:'center'});
}
document.addEventListener('click', e=>{
  if (state.quick) return;
  if (e.target.closest('.skip-link')) {
    e.preventDefault();
    $('#app-main').focus();
    return;
  }
  const el=e.target.closest('[data-route],[data-category],[data-depth],[data-quiz],[data-atlas],[data-scenario-answer],[data-remove-cycle],[data-action]');
  if (!el) return;
  e.preventDefault();
  const d=el.dataset;
  if (d.route) return visit(d.route);
  if (d.category) {
    if (state.route !== 'explore') return visit('explore',true,d.category);
    state.category=d.category;
    state.query='';
  }
  else if (d.action) return onAction(el);
  else if (d.depth) state.depth=d.depth;
  else if (d.quiz != null) state.quizAnswer={id:d.id,choice:Number(d.quiz)};
  else if (d.atlas) state.atlas=d.atlas;
  else if (d.scenarioAnswer != null) state.scenarioChoice=Number(d.scenarioAnswer);
  else if (d.removeCycle) changeSaved('cycles',state.cycles.filter(c=>c.id!==d.removeCycle));
  render();
  if (state.warning) $('[role="alert"]')?.scrollIntoView({block:'center'});
});
document.addEventListener('keydown',e=>{
  if (state.quick) return;
  if ((e.key==='Enter'||e.key===' ') && e.target.matches('svg [data-atlas]')) {
    e.preventDefault();
    state.atlas=e.target.dataset.atlas;
    render();
  }
  if (e.key==='/' && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    visit('explore');
    $('#explore-search')?.focus();
  }
});
document.addEventListener('input',e=>{
  const {id,value}=e.target;
  if (id==='home-search') state.query=value;
  if (id==='explore-search') state.query=value;
  if (id==='ask-search') state.faqQuery=value;
  if (!e.isComposing && (id==='explore-search'||id==='ask-search')) render();
});
document.addEventListener('compositionend',e=>{
  if (['explore-search','ask-search'].includes(e.target.id)) {
    if (e.target.id==='ask-search') state.faqQuery=e.target.value;
    else state.query=e.target.value;
    render();
  }
});
document.addEventListener('submit',event=>{
  event.preventDefault();
  if (state.quick) return;
  if (event.target.id==='home-search-form') {
    state.query=$('#home-search').value;
    return visit(needsSupport(state.query) ? 'help' : 'explore',true,'All',true);
  }
  if (event.target.id==='ask-form') {
    state.faqQuery=$('#ask-search').value;
    if (needsSupport(state.faqQuery)) return visit('help');
    const results=searchTopics(state.faqQuery);
    if (results.length===1) return visit('article/'+results[0].id);
    render();
    $('#matches').focus();
    return;
  }
  if (event.target.id!=='cycle-form') return;
  const form=new FormData(event.target);
  const start=form.get('start'), end=form.get('end');
  if (!validDates(start,end)) {
    $('#cycle-status').textContent='Check the dates. End must be on or after start and neither date can be in the future in India.';
    return;
  }
  const entry={id:Date.now()+'-'+Math.random().toString(36).slice(2,8),start,end,
    flow:form.get('flow')||'Not recorded',symptoms:form.getAll('symptom'),savedAt:Date.now()};
  if (!changeSaved('cycles',pruneCycles([entry,...state.cycles]))) {
    $('#cycle-status').textContent=state.warning;
    return;
  }
  render();
});
window.addEventListener('hashchange',()=>{
  if (state.quick) return;
  const route=restoreRoute();
  if (route!==state.route) visit(route,false);
});
window.addEventListener('pageshow',e=>{
  if (e.persisted && !state.quick) { readDevice(); render(); }
});
window.addEventListener('storage',e=>{
  if (!state.quick && (!e.key || Object.values(keys).includes(e.key))) { readDevice(); render(); }
});
document.addEventListener('focusin',e=>{
  if (e.target.type==='date') e.target.max=indiaToday();
});
readDevice();
render();

// Keep CMS material separate from the bundled drafts. No user inputs in requests.
async function loadApprovedContent() {
  const output = $('#updates');
  if (!output) return;
  output.textContent = 'Checking for reviewed updates…';
  try {
    const {sanityProjectId:project,sanityDataset:dataset,sanityApiVersion:version} = window.__MITWA_CONFIG__;
    if (!/^[a-z0-9]+$/.test(project) || !/^[a-z0-9_-]+$/.test(dataset) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(version)) throw new Error('Invalid config');
    const query = `*[_type=="clinicalContent" && jurisdiction=="India" &&
      language in ["en-IN","hi-IN"] && status=="published" && approval.status=="approved" &&
      defined(approval.approvedBy) && defined(approval.reviewerCredentials) &&
      approval.reviewDate <= $today && approval.nextReviewDate > $today &&
      count(sources)>0] | order(publishedAt desc)[0...3]{title,summary,approval,sources}`;
    const params = new URLSearchParams({query,'$today':JSON.stringify(indiaToday())});
    const response = await fetch(`https://${project}.api.sanity.io/v${version}/data/query/${dataset}?${params}`,
      {credentials:'omit',referrerPolicy:'no-referrer'});
    if (!response.ok) throw new Error('Network error');
    const {result} = await response.json();
    output.innerHTML = result.map(item=>{
      const links = item.sources.filter(s=>s.title && /^https:\/\//.test(s.url))
        .map(s=>external([s.title,s.url]));
      if (!links.length || !item.approval.approvedBy || !item.approval.reviewerCredentials) return '';
      return `<article><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.summary)}</p>
        <p>Reviewed by ${escapeHTML(item.approval.approvedBy)}, ${escapeHTML(item.approval.reviewerCredentials)}
        · ${escapeHTML(item.approval.reviewDate)}</p>${links.join('<br>')}</article>`;
    }).join('') || 'No current reviewed India updates.';
  } catch { output.textContent = 'Could not check for updates. Try again later.'; }
}
