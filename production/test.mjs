import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read = p=>readFileSync('dist/'+p,'utf8');
const html=read('index.html'), catalog=JSON.parse(read('finder/catalog.json'));
const src=read('finder/search.js');
const rank=vm.runInNewContext(src.slice(0,src.indexOf(' let catalog;'))+'return rank;})()');
for(const [q,id] of Object.entries({'assault':'sexual-assault-support','I feel unsafe':'sexual-assault-support','abuse':'sexual-assault-support','STI':'sti-basics','consent':'consent','Why do periods hurt?':'period-cramps','period cramps':'period-cramps','पीरियड में दर्द':'period-cramps','LGBTQ+':'sexual-orientation','bleeding':'heavy-bleeding','bleeding after sex':'bleeding-after-sex','सहमति':'consent'})){
 const a=rank(catalog,q);
 console.log(q,a[0]?.entry.id);
 assert.equal(a[0]?.entry.id,id);
}
const code=html.slice(html.indexOf('const TOPICS=['),html.indexOf('const $=s=>document.querySelector'));
let ctx=vm.createContext({console});
vm.runInContext(code+'\nthis.topics=TOPICS;',ctx);
console.log('Topics',ctx.topics.length,'Hindi coverage',ctx.topics.filter(x=>x.hi&&x.shortHi).length);
assert.equal(ctx.topics.filter(x=>!x.hi||!x.shortHi).length,0);
const code2=html.slice(html.indexOf('const indiaGuides='),html.indexOf('function nav(mobile'));
ctx.document={addEventListener(){}};
ctx.state={category:'All'};
vm.runInContext(code2,ctx);
for(const q of ['consent','STI','Why do periods hurt?','period cramps','bleeding','LGBTQ+','माहवारी का दर्द','सहमति']){
 ctx.state.query=q;
 console.log('Explore',q,ctx.topicsFor().map(x=>x.id).join(','));
 assert.ok(ctx.topicsFor().length);
}
ctx.state.query='';ctx.state.category='Intimate wellbeing';
assert.ok(ctx.topicsFor().some(x=>x.id==='discharge'));
ctx.setSaved=()=>false;
let error=false;ctx.alert=()=>{error=true};ctx.tr=x=>x;ctx.state.cycles=[{id:'1'}];ctx.updateList('cycles',[]);
assert.ok(error);assert.equal(ctx.state.cycles.length,1);
const dateKey=vm.runInNewContext(read('install/features.js').split('function savedProgress')[0]+';dateKey',{Date:class extends Date{constructor(){super('2026-12-29T18:40:00Z')}}});
assert.equal(dateKey(),'2026-12-30');
console.log('Passed storage failure and IST checks');
