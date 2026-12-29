// Apply the India fixes after the existing MyMitwa generators have finished.
// Fail before promotion if the expected production templates have changed.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { Script } from 'node:vm';

const read = path => readFileSync('dist/'+path,'utf8');
const save = (path,text) => writeFileSync('dist/'+path,text);
function edit(text,from,to) {
  const next = text.replace(from,()=>to);
  if (next === text) throw Error('Expected template was not found: '+String(from).slice(0,68));
  return next;
}
const version='india-20261229b';
const urgent = /\b(rape|raped|sexual assault|assault(ed)?|abuse[dr]?|abusive|danger|unsafe|not safe|forced sex|sextortion|blackmail(ed)?|zabardasti|jabardasti|balatkar|madad|bachao)\b|यौन हिंसा|बलात्कार|ज़बरदस्ती|जबरदस्ती|असुरक्षित|दुर्व्यवहार|मदद|शोषण|सुरक्षित नहीं|धमकी|छेड़छाड़/i;
const focus = {
  'period pain':'period-cramps','period cramps':'period-cramps','why do periods hurt':'period-cramps',
  'bleeding':'heavy-bleeding','heavy bleeding':'heavy-bleeding','consent':'consent',
  'sti':'sti-basics','std':'sti-basics','सहमति':'consent','lgbtq':'sexual-orientation',
  'सफेद पानी':'discharge','सफ़ेद पानी':'discharge','माहवारी का दर्द':'period-cramps'
};
const catalog=JSON.parse(read('finder/catalog.json'));
const indiaSummaries = {
  "period-cramps": "हल्की ऐंठन हो सकती है। तेज़ या बढ़ता दर्द जो रोज़मर्रा के काम रोक दे, उसकी जाँच कराएँ।",
  "clitoris": "क्लिटोरिस का एक हिस्सा बाहर दिखता है और बाकी अंदर होता है। यह यौन संवेदना में भूमिका निभाता है।",
  "body-diversity": "लैबिया के आकार, रंग और दोनों तरफ़ की बनावट में अंतर सामान्य है।",
  "vulva-vagina": "वल्वा बाहरी जननांग हैं। योनि शरीर के अंदर की नली है।",
  "heavy-bleeding": "अगर खून पहले से ज़्यादा आ रहा है, बार-बार ऐसा होता है या दिनचर्या पर असर पड़ता है तो डॉक्टर से मिलें।",
  "breast-awareness": "नई गाँठ, त्वचा में बदलाव या निप्पल से स्राव हो तो डॉक्टर से जल्द जाँच कराएँ।",
  "pelvic-health": "ये मांसपेशियाँ पेल्विस के अंगों को सहारा देती हैं और पेशाब व मल पर नियंत्रण में मदद करती हैं।",
  "menopause": "पीरियड्स स्थायी रूप से बंद हो जाते हैं। नींद, गर्मी लगना, मूड और योनि में सूखेपन जैसे बदलाव हो सकते हैं।",
  "vaginal-irritation": "लगातार खुजली, दर्द, बदली गंध या असामान्य स्राव के कई कारण हो सकते हैं। जाँच कराएँ।",
  "breast-development": "हाँ। ख़ासकर किशोरावस्था में स्तनों का आकार और विकास अलग हो सकता है।",
  "testicular-health": "आकार में थोड़ा अंतर सामान्य हो सकता है। अचानक तेज़ दर्द हो तो तुरंत आपातकालीन चिकित्सा लें।",
  "cervical-care": "जिनका सर्विक्स है, उनमें कुछ ट्रांस और नॉन-बाइनरी लोगों को भी जाँच की ज़रूरत हो सकती है। क्लिनिक से समय पूछें।",
  "female-masturbation": "हाँ। हस्तमैथुन करना या न करना दोनों सामान्य हैं।",
  "contraception-options": "तरीके अलग-अलग तरह से काम करते हैं। अपनी सेहत और पसंद के अनुसार विकल्पों पर डॉक्टर से बात करें।",
  "gspot-myths": "नहीं। संवेदनशीलता अलग-अलग होती है। सभी के लिए एक ही जगह या अनुभव ज़रूरी नहीं है।",
  "erection-concerns": "तनाव, नींद और स्वास्थ्य का असर पड़ सकता है। लगातार बदलाव या दर्द हो तो डॉक्टर से मिलें।"
};
const atlas = {
  breasts:'breast-awareness',uterus:'periods',vulva:'vulva-vagina',clitoris:'clitoris',
  hymen:'hymen',ovaries:'pcos',tubes:'pregnancy-test',cervix:'cervical-care',
  endometrium:'heavy-bleeding',testes:'testicular-health',penis:'erection-concerns',
  prostate:'semen-myths',scrotum:'testicular-health',epididymis:'sperm-count',
  'vas-deferens':'sperm-count','seminal-vesicles':'semen-myths',
  kidneys:'recurrent-uti',ureters:'recurrent-uti',bladder:'recurrent-uti',urethra:'recurrent-uti'
};
for (const id of [...Object.values(atlas), ...Object.values(focus),'sexual-assault-support']) {
  if (!catalog.some(row=>row.id===id)) throw Error('Missing guide '+id);
}
const atlasGuides=Object.fromEntries(Object.entries(atlas).map(([part,id])=>{
  const row=catalog.find(item=>item.id===id);
  return [part,{id,title:row.title,hi:row.hi,translated:row.hasHindi}];
}));
function atlasLink(part) {
  const guide=indiaGuides[part];
  if(!guide)return routeBtn(t().explore,'explore','button');
  const hi=state.lang==='hi' && guide.translated;
  return '<a class="button" href="'+(hi?'/hi':'')+'/answers/'+guide.id+'/">'+escapeHTML(hi&&guide.hi||guide.title)+' →</a>';
}
function topicsFor(){
  const cross = {'Intimate wellbeing':['discharge'],'Contraception & choices':['contraception'],
    'Health essentials':['contraception-options','cervical-care'],'Pelvic wellbeing':['period-cramps'],
    "Men's wellbeing":['morning-erections','semen-myths','wet-dreams']};
  const cards=TOPICS.filter(a=>state.category==='All'||a.category===state.category||cross[state.category]?.includes(a.id));
  const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().replace(/\b(vibrator|dildo|plug|sleeve)s\b/g,'$1');
  const q=norm(state.query);
  if(!q)return cards;
  const preferred=Object.hasOwn(indiaFocus,q)?indiaFocus[q]:null;
  const tokens=q.split(' ').filter(w=>!['the','what','why','is','do','are','how','my','i','में','क्यों','है','क्या','हैं'].includes(w));
  const scored=cards.map(a=>{
    const fields=[a.title,a.hi,...a.tags].filter(Boolean).map(norm);
    const title=new Set(fields.slice(0,2).join(' ').split(' '));
    const words=new Set([...fields,norm([a.category,a.short,a.shortHi].join(' '))].join(' ').split(' '));
    const score=a.id===preferred?1000:fields.includes(q)?900:tokens.length&&tokens.every(w=>words.has(w)
      || (w.length>=4&&[...words].some(x=>x.startsWith(w))))?1+tokens.filter(w=>title.has(w)).length:0;
    return {a,score};
  });
  return scored.filter(x=>x.score).sort((a,b)=>b.score-a.score).map(x=>x.a);
}
function confirmSave(key,value) {
  try{
    const encoded=JSON.stringify(value);
    localStorage.setItem(key,encoded);
    return localStorage.getItem(key)===encoded;
  }catch{return false}
}
function storageFailure(){
  alert(tr('Change not confirmed. Earlier records may remain on this device. Check your browser’s site data settings.',
    'बदलाव की पुष्टि नहीं हुई। पुरानी जानकारी इस डिवाइस पर रह सकती है। ब्राउज़र की साइट डेटा सेटिंग जाँचें।'));
}
function updateList(key,items){
  const storageKey=key==='cycles'?'mitwa_cycles_v1':'mitwa_bookmarks_v1';
  if(!setSaved(storageKey,items)){storageFailure();return}
  state[key]=items;
  render();
}
function clearDevice(){
  if(!confirm(tr('Clear local activity, including saved topics, symptoms and cycles? Your account, submitted votes and browser history will remain.',
    'इस ब्राउज़र से सहेजे गए लेख, लक्षण और माहवारी की तारीखें मिटाएँ? खाते, दिए गए वोट और ब्राउज़र हिस्ट्री पर असर नहीं पड़ेगा।')))return;
  try {
    const keys=new Set(['mitwa_cycles_v1','mitwa_progress','mitwa_daily','mitwa_diary','mitwa_path',
      'mitwa_exit','mitwa_engaged','mitwa_language','mitwa_bookmarks_v1','mitwa-first-answer-visit-v1',
      'mitwa-measure','home-install.sheet-seen.v2','mitwa-privacy-mode']);
    for(const key of Object.keys(localStorage))if(key.startsWith('mitwa-answer-vote-'))keys.add(key);
    for(const key of keys)localStorage.removeItem(key);
    sessionStorage.removeItem('mm-cover');
    if([...keys].some(key=>localStorage.getItem(key)!==null)||sessionStorage.getItem('mm-cover')!==null)throw Error();
  }catch{storageFailure();return}
  Object.assign(state,{query:'',faqQuery:'',lang:'en',font:1,cycles:[],bookmarks:[],mythChoices:{},
    scenarioChoice:null,dailyAnswer:null,quizAnswer:null});
  selectedDay=dateKey();
  render();
}
function neutralExit(){
  state.quick=true;
  state.faqQuery=state.query='';
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  document.title='Notes';
  document.documentElement.lang='en';
  try{history.replaceState(null,'','/')}catch{location.replace('about:blank');return}
  document.body.innerHTML='<main class="quick-screen" style="background:white;color:#222"><div><h1>Notes</h1><textarea aria-label="Notes" autocomplete="off" rows="9" placeholder="Write a note…"></textarea></div></main>';
  document.querySelector('textarea').focus();
  if(exitChoice()==='breast')location.replace('https://breast2cervix.vercel.app/');
}
function installIndiaControls(){
  document.addEventListener('click',event=>{
    if(!event.target.closest('.skip-link'))return;
    event.preventDefault();
    document.getElementById('app-main')?.focus();
  },true);
  document.addEventListener('focusin',event=>{
    if(event.target.matches('#cycle-start,#cycle-end'))event.target.max=dateKey();
  });
}
const insert=[
  'const indiaGuides='+JSON.stringify(atlasGuides).replaceAll('<','\\u003c')+';',
  'const indiaFocus='+JSON.stringify(focus)+';',
  atlasLink,storageFailure,updateList,clearDevice,neutralExit,installIndiaControls,
  'installIndiaControls();'
].join('\n');
const strip=`<aside class="mm-india-help"><span>\${tr('Immediate danger in India?','भारत में तुरंत खतरा है?')} <a href="tel:112">\${tr('Call','कॉल करें')} 112</a></span><a href="/trust/emergency/">\${tr('Safety & support','सुरक्षा और सहायता')} →</a></aside>`;
const css=`<style id="india-20261229b">
.mm-india-help{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:4px 18px;background:#f4eafb;color:#37235c;padding:8px 12px;font-size:.9rem}
.mm-india-help a{color:#482679;font-weight:700;text-decoration:underline}
#app-main{scroll-margin-top:96px}
@media(min-width:741px) and (max-width:1080px){
.site-header .header-inner{flex-wrap:wrap;gap:9px}
.site-header .desktop-nav{display:flex;order:3;width:100%;justify-content:space-between;flex-wrap:wrap}
.site-header .desktop-nav .nav-btn{padding:7px;font-size:.85rem}
#app-main{scroll-margin-top:155px}
}
@media(max-width:740px){.mm-india-help{gap:3px 10px;font-size:.8rem}}
</style>`;
function patchApp(html){
  html=edit(html,'</head>',css+'</head>');
  html=edit(html,/function topicsFor\(\)\{[\s\S]*?\n\}/,insert+'\n'+String(topicsFor));
  html=edit(html,/const setSaved=.*?\n/,'const setSaved='+String(confirmSave)+';\n');
  html=edit(html,/if\(action==='quickexit'\)[\s\S]*?if\(action==='clear-search'\)/,`
    if(action==='quickexit')return neutralExit();
    if(action==='bookmark')return updateList('bookmarks',state.bookmarks.includes(id)?state.bookmarks.filter(x=>x!==id):[id,...state.bookmarks]);
    if(action==='clear-bookmarks'){if(confirm('Remove all saved bookmarks?'))updateList('bookmarks',[]);return}
    if(action==='clear-cycles'){if(confirm('Delete all locally saved menstrual cycle entries?'))updateList('cycles',[]);return}
    if(action==='clear-all')return clearDevice();
    if(action==='clear-search')`);
  html=edit(html,"state.cycles=state.cycles.filter(c=>c.id!==target.dataset.removeCycle);setSaved('mitwa_cycles_v1',state.cycles);render();","updateList('cycles',state.cycles.filter(c=>c.id!==target.dataset.removeCycle));");
  html=edit(html,'function render(){openSearchSection();','function render(){if(state.quick)return;openSearchSection();');
  html=edit(html,/if\(state.quick\)\{\$\('#app'\).innerHTML=[^\n]*?;return\}\$\('#app'\).innerHTML=/,"$('#app').innerHTML=");
  html=edit(html,'${header()}${HomeInstall.banner(state.lang)}','${header()}'+strip+'${HomeInstall.banner(state.lang)}');
  html=edit(html,"routeBtn('Explore related health topics →','explore','button')","atlasLink(a.id)");
  html=edit(html,'Entries are checked for deletion when you reopen or use this app, once they are 90 days old.','Dates use India Standard Time. Removal is checked when you reopen the app or save a period, 90 days after saving each entry.');
  html=edit(html,'Hindi summary translations are a demonstration, not a fully translated app.','English and Hindi guides are available. Some tools are in English.');
  html=edit(html,'<a href="/trust/">Trust &amp; Safety Centre</a>', '<a href="/trust/">Trust &amp; Safety Centre</a><a href="/trust/editorial/">${tr("Editorial review","संपादकीय समीक्षा")}</a>');
  html=html.replaceAll(' Do not reuse UK invitation ages or systems.','');
  html=html.replaceAll("a.hindi&&state.lang==='hi'?'/hi':''","state.lang==='hi'&&a.hi?'/hi':''");
  html=html.replaceAll('escapeHTML(x.title)} ↗','escapeHTML(tr(x.title,x.hi))} ↗');
  html=html.replaceAll('Hide content quickly; does not erase browser history','Hide this screen. Earlier pages remain in history.');
  html=html.replaceAll("${exitOptions()}", "${exitOptions()}<p class=\"small-muted\">${tr('Quick Exit hides this screen. Your site address, browser history and saved data may remain. Reload to reopen.','क्विक एग्ज़िट स्क्रीन छिपाता है। साइट का पता, हिस्ट्री और सेव की गई जानकारी रह सकती है। पेज फिर खोलने के लिए रीलोड करें।')}</p>");
  html=html.replaceAll("Neutral page (blank)","Neutral Notes screen").replaceAll("खाली पेज","नोट्स स्क्रीन");
  // Reuse the live Hindi answers instead of adding a second editorial version.
  html=html.replace(/"id":"([a-z0-9-]+)","clinicalDate":"[^"]+"[^{}]*?"shortHi":""/g,(part,id)=>{
    const item=catalog.find(entry=>entry.id===id);
    const summary=indiaSummaries[id];
    if(!item?.hasHindi||!item.hi||!summary)throw Error('Hindi content missing '+id);
    return part.replace('"hi":""',()=>'"hi":'+JSON.stringify(item.hi)).replace('"shortHi":""',()=>'"shortHi":'+JSON.stringify(summary));
  });
  if (html.includes('"shortHi":""')) throw Error('Incomplete Hindi summary');
  html=html.replace(/,\s*"driveSource"\s*:\s*"(?:[^"\\]|\\.)*"/g,'');
  html=html.replaceAll('src="/install/journey.js?v=my1"','src="/install/journey.js?v='+version+'"');
  html=html.replaceAll('/finder/search.js?v=india4','/finder/search.js?v='+version).replaceAll('src="/install/features.js"','src="/install/features.js?v='+version+'"');
  html=html.replaceAll("if(route==='explore'&&state.category!=='All'){}", "if(route.startsWith('category/')){state.query=''}else if(route==='explore'&&state.category!=='All'){}");
  for(const [,js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(js);
  return html;
}
function walk(dir=''){
  for(const file of readdirSync('dist/'+dir,{withFileTypes:true})){
    if(file.isDirectory()){walk(dir+file.name+'/');continue}
    if(file.name!=='index.html')continue;
    const path=dir+file.name, html=read(path);
    if(html.includes('function renderAtlas()')){save(path,patchApp(html));console.log('Updated interactive app',path)}
  }
}
walk();
if(!read('index.html').includes('function neutralExit()')) throw Error('App patch did not run');
let feature=edit(read('install/features.js'),'function dateKey(date=new Date()){',`function dateKey(date){
  if(!date) return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());`);
new Script(feature);
save('install/features.js',feature);
let search=edit(read('finder/search.js'),'const intents=[',`const intents=[
 ['sexual-assault-support',${urgent}],
 ['period-cramps',/period|mahina|माहवारी|पीरियड/,/hurt|pain|dard|cramp|दर्द/],
 ['heavy-bleeding',/^bleeding$|^heavy bleeding$/],
 ['sexual-orientation',/^lgbtq|^queer$/],
 ['consent',/^consent$|^सहमति$/],`);
search=edit(search,'if(!raw)return;',`if(!raw)return;
   const urgent=${urgent}.test(raw.normalize('NFKC'));
   if(urgent){
     const box=document.createElement('li');
     box.innerHTML='<a href="/trust/emergency/">Emergency help in India · भारत में मदद</a> <a href="tel:112">112</a> · <a href="tel:1098">Child Helpline 1098</a>';
     output.append(box);
   }`);
search=edit(search,'output.replaceChildren(...ranked.map','output.append(...ranked.map');
new Script(search);
save('finder/search.js',search);
const journey='install/journey.js';
save(journey,read(journey).replaceAll('Neutral page (blank)','Neutral Notes screen').replaceAll('खाली पेज','नोट्स स्क्रीन'));
const support='trust/emergency/index.html';
save(support,edit(read(support),'<p>Outside India,',`<h2 lang="hi">भारत में मदद</h2><p lang="hi">तुरंत खतरा या मेडिकल इमरजेंसी हो तो <a href="tel:112">112</a> पर कॉल करें। संकट में बच्चे के लिए <a href="tel:1098">1098</a> पर फ़ोन करें।</p>
 <h2>Women Helpline · महिला हेल्पलाइन</h2><p><a class="action" href="tel:181">Call 181</a> for women facing violence or distress. Availability varies by location. <a href="https://wcd.gov.in/women/help" rel="noreferrer">Official details</a></p>
 <h2>Online threats · ऑनलाइन धमकी</h2><p><a href="https://cybercrime.gov.in/" rel="noreferrer">National Cyber Crime Reporting Portal</a></p>
 <p>Calls and websites may appear in your history. Use a safe device if possible.</p>
 <p>Outside India,`));
