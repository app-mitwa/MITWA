'use strict';

const byId = id => TOPICS.find(t => t.id === id);
const normalize = value => value.normalize('NFC').toLowerCase()
  .replace(/[^\p{L}\p{M}\p{N}+]+/gu, ' ').trim();
const ignore = new Set('a an about are can do does for how i is it my of the to what when why with please मुझे में है क्या हैं क्यों'.split(' '));
const words = s => new Set(s.split(' ').filter(w => w && !ignore.has(w)));
const focusTerms = new Map([["bleeding","heavy-bleeding"],["period pain","period-cramps"],["period cramps","period-cramps"]]);
const index = TOPICS.map(topic => {
  const titles = [topic.title, topic.hi].map(normalize);
  const tags = topic.tags.map(normalize);
  const categories = [topic.category, ...Object.keys(CROSS_LIST).filter(c => CROSS_LIST[c].includes(topic.id))].map(normalize);
  const summary = normalize(topic.short + ' ' + topic.shortHi);
  return {topic, titles, tags, categories, primary: words(titles.join(' ')),
    secondary: words(tags.join(' ')), other: words(categories.join(' ') + ' ' + summary)};
});
function inCategory(topic, category) {
  return category === 'All' || topic.category === category || CROSS_LIST[category]?.includes(topic.id);
}
function searchTopics(input, category = 'All') {
  const query = normalize(input);
  if (!query) return TOPICS.filter(t => inCategory(t, category));
  const tokens = [...words(query)];
  const matches = [];
  for (const row of index) {
    if (!inCategory(row.topic, category)) continue;
    let score = focusTerms.get(query) === row.topic.id ? 1100 : row.titles.includes(query) ? 1000 : row.tags.includes(query) ? 900 :
      row.categories.includes(query) ? 800 : 0;
    if (!score) {
      if (!tokens.length) continue;
      const scores = tokens.map(w => row.primary.has(w) ? 10 : row.secondary.has(w) ? 6 :
        row.other.has(w) ? 3 : w.length >= 4 && [...row.primary, ...row.secondary].some(v => v.startsWith(w)) ? 1 : 0);
      if (scores.includes(0)) continue;
      score = scores.reduce((a,b) => a+b, 0);
    }
    matches.push({score, topic:row.topic});
  }
  return matches.sort((a,b) => b.score-a.score).map(m => m.topic);
}

// A shortcut to support resources, never a decision about risk or diagnosis.
function needsSupport(input) {
  const q = normalize(input);
  return /\b(abuse[dr]?|abusive|assault(ed)?|rape[ds]?|molest(ed|ation)?|unsafe|danger|violence|violent|coerci(on|ve)|forced|threat(en(ed|ing)?)?s?|blackmail(ed)?|sextortion|emergency help|help me|not safe|zabardasti|jabardasti|balatkar|madad|bachao)\b/u.test(q)
    || /हिंसा|उत्पीड़न|बलात्कार|असुरक्षित|खतरा|ख़तरा|मदद|दुर्व्यवहार|जबरदस्ती|ज़बरदस्ती|शोषण|छेड़छाड़|धमकी|बचाओ|सुरक्षित नहीं/.test(q);
}

const indiaCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'
});
function indiaToday(now = new Date()) {
  const parts = Object.fromEntries(indiaCalendar.formatToParts(now).map(p => [p.type,p.value]));
  return [parts.year, parts.month, parts.day].join('-');
}
function validDates(start, end, today = indiaToday()) {
  const valid = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d)) &&
    new Date(d).toISOString().slice(0,10) === d && d <= today;
  return valid(start) && (!end || (valid(end) && end >= start));
}
const expiry = 90 * 86400000;
const pruneCycles = (entries,now = Date.now()) => entries.filter(x => x &&
  Number.isFinite(x.savedAt) && now - x.savedAt < expiry && Array.isArray(x.symptoms));
const keys = {bookmarks:'mitwa_bookmarks_v1', cycles:'mitwa_cycles_v1'};
function readList(key) {
  const items = JSON.parse(localStorage.getItem(keys[key]) ?? '[]');
  if (!Array.isArray(items)) throw new Error('Unexpected local data');
  return items;
}
function persist(key, items) {
  const value = items.length ? JSON.stringify(items) : null;
  if (value === null) localStorage.removeItem(keys[key]);
  else localStorage.setItem(keys[key], value);
  if (localStorage.getItem(keys[key]) !== value) throw new Error('Storage verification failed');
}
