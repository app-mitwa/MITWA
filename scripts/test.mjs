import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const file = name => readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
const listeners = {}, storage = new Map();
const on = (type,fn) => {listeners[type]=fn};
const node = {innerHTML:'',focus(){this.focused=true},scrollIntoView(){}};
const skip = {}, location = {hash:'', pathname:'/index.html'};
const ctx = vm.createContext({
  document:{querySelector:q=>q==='.skip-link'?skip:node,addEventListener:on,documentElement:{style:{setProperty(){}}}},
  location,history:{replaceState(a,b,path){assert.equal(path,location.pathname);location.hash=''}},
  window:{addEventListener:on,scrollTo(){}},confirm:()=>true,
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
});
const run = script => vm.runInContext(script,ctx,{timeout:2000});
for (const name of ['content.js','core.js','app.js']) run(file(name));
const topics=run('TOPICS');
assert.equal(new Set(topics.map(t=>t.id)).size,37);
for(const t of topics){
  assert.ok(t.hi && t.shortHi && t.sources.length,t.id);
  for (const id of t.sources) assert.equal(new URL(run('SOURCES')[id][1]).protocol,'https:');
  assert.ok(t.related.every(id=>topics.some(other=>other.id===id)));
  for (const q of [t.title,t.hi]) assert.equal(run('searchTopics')(q)[0]?.id,t.id,q);
  const html = run('renderArticle')(t.id);
  assert.match(html,/Sources and review/);
  assert.doesNotMatch(html,/\.docx|undefined|UK invitation|UK-specific|style="/i);
}
const results = run('searchTopics');
for (const [q,id] of Object.entries({
  consent:'consent',STI:'sti-basics','period cramps':'period-cramps','Why do periods hurt?':'period-cramps',
  'nightfall':'wet-dreams','period pain':'period-cramps','सहमति':'consent','सफेद पानी':'discharge','माहवारी का दर्द':'period-cramps',
  'periods mein dard':'period-cramps','heavy bleeding':'heavy-bleeding','bleeding':'heavy-bleeding'
})) assert.equal(results(q)[0]?.id,id,q);
assert.ok(results('bleeding').length>1);
assert.equal(results('LGBTQ+').length,3);
assert.ok(results('','Intimate wellbeing').some(a=>a.id==='discharge'));
for(const query of ['assault','abuse','I feel unsafe','मदद','बलात्कार','blackmail','zabardasti','not safe']) {
  run('state.faqQuery='+JSON.stringify(query));
  assert.match(run('renderAsk()'),/tel:1098/);
}
for (const route of ['home','explore','myths','atlas','scenarios','ask','help','tracker','space','trust','article/consent']) {
  for(const lang of ['en','hi']) {
    run('state.lang="'+lang+'"; visit("'+route+'")');
    assert.doesNotMatch(node.innerHTML,/undefined|style="/);
    assert.match(node.innerHTML,/tel:112/);
    if(route==='help')assert.match(node.innerHTML,/tel:181/);
  }
}
for(const a of run('ATLAS')){
  assert.ok(topics.some(t=>t.id===a.article));
  run('state.atlas="'+a.id+'"');
  assert.ok(run('renderAtlas()').includes('article/'+a.article));
}
assert.ok(run('bottomNav()').includes('data-route="atlas"'));
assert.match(file('styles.css'),/min-width:741px[\s\S]*?\.desktop-nav\{display:flex/);
node.focused=false;
listeners.click({target:{closest:s=>s==='.skip-link'},preventDefault(){}});
assert.ok(node.focused);
assert.equal(run('state.route'),'article/consent');
assert.equal(run('indiaToday')(new Date('2026-11-04T18:30:00Z')),'2026-11-05');
assert.equal(run('indiaToday')(new Date('2026-11-04T18:29:59Z')),'2026-11-04');
assert.ok(!run('validDates')('2026-11-05','2026-11-04','2026-11-06'));
assert.ok(!run('validDates')('2026-11-05','','2026-11-04'));
assert.equal(run('pruneCycles([{savedAt:0,symptoms:[]}],90*86400000).length'),0);
assert.equal(run('pruneCycles([{savedAt:0,symptoms:[]}],90*86400000-1).length'),1);
run("changeSaved('bookmarks',['consent']);changeSaved('cycles',[{savedAt:Date.now(),symptoms:[]}])");
const remove=ctx.localStorage.removeItem;
ctx.localStorage.removeItem=()=>{};
run("clearSaved(['bookmarks','cycles'])");
assert.match(run('state.warning'),/not confirmed/);
assert.equal(run('state.cycles.length'),1);
assert.equal(run('state.bookmarks.length'),1);
ctx.localStorage.removeItem=remove;
run("clearSaved(['bookmarks','cycles'])");
assert.equal(storage.size,0);
ctx.localStorage.setItem=()=>{throw Error('blocked')};
assert.equal(run("changeSaved('bookmarks',['consent'])"),false);
assert.equal(run("state.bookmarks.length"),0);
run('hidePage()');
assert.equal(ctx.document.title,'Notes');
assert.equal(location.hash,'');
assert.doesNotMatch(node.innerHTML,/MITWA|consent/i);
assert.ok(skip.hidden);
console.log('Passed India preview checks for 37 topics, bilingual search, support, route rendering, expiry and storage failures.');
