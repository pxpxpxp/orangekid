// Run the guide script against the actual chapter, link and media inventory.
const fs = require('node:fs');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const nodes = JSON.parse(execFileSync('python3', ['check_site.py','--dom'], {encoding:'utf8'}));
const isChapter = el => el.attrs.class?.split(' ').includes('chapter');
const chapters = nodes.filter(isChapter);
const nav = nodes.filter(n => n.attrs['data-page']);
const media = nodes.filter(n => ['audio','video'].includes(n.tag));
const audio = media.filter(n => n.tag === 'audio');
const byId = id => nodes.find(n => n.attrs.id === id);
const skip = nodes.find(n => n.attrs.class === 'skip');
const location = {hash:''}, events = {};
let copied;
for (const n of nodes) {
  n.id = n.attrs.id;
  n.dataset = {page:n.attrs['data-page']};
  n.lastChild = {textContent:n.text};
  n.textContent = n.text;
  n.href = n.attrs.href;
  n.hidden = 'hidden' in n.attrs;
  n.events = {};
  n.addEventListener = (k, f) => n.events[k] = f;
  n.setAttribute = (k,v) => n.attrs[k] = v;
  n.removeAttribute = k => {delete n.attrs[k]; if (k === 'href') delete n.href;};
  n.classList = {toggle:(k,v) => n.active = v};
  n.scrollIntoView = () => n.scrolled = true;
  n.focus = () => n.focused = true;
  n.pause = () => n.paused = true;
  n.contains = child => {
    for (let cur = child; cur; cur = nodes[cur.parent]) if (cur === n) return true;
    return false;
  };
  n.closest = selector => {
    for (let cur = n; cur; cur = nodes[cur.parent]) {
      if (selector === '.chapter' ? isChapter(cur) : cur.tag === selector) return cur;
    }
    return null;
  };
}
const document = {
  querySelectorAll: q => ({'.chapter':chapters, 'nav [data-page]':nav, audio, 'audio, video':media})[q],
  querySelector: q => q === '.skip' ? skip : q === 'a[href="#tour"]' ? nodes.find(n => n.href === '#tour') : null,
  getElementById: byId
};
vm.runInNewContext(fs.readFileSync('docs/app.js','utf8'), {
  document, location,
  window:{addEventListener:(k,f) => events[k]=f, scrollTo(){}},
  navigator:{clipboard:{writeText:async text => copied=text}}
});
const active = () => chapters.filter(c => !c.hidden).map(c => c.id);
const go = hash => {location.hash = hash; events.hashchange();};
assert.deepEqual(active(), ['vision']);
for (const [i, chapter] of chapters.entries()) {
  go('#'+chapter.id);
  assert.deepEqual(active(), [chapter.id]);
  assert.deepEqual(nav.filter(a => a.attrs['aria-current'] === 'page'), [nav[i]]);
  assert.equal(byId('page-count').textContent, String(i+1).padStart(2,'0')+' / 10');
  assert.ok(document.title.endsWith(' | '+nav[i].text.trim()));
  for (const [id,j] of [['prev-chapter',i-1],['next-chapter',i+1]]) {
    const a=byId(id);
    assert.equal(a.href, chapters[j] ? '#'+chapters[j].id : undefined);
    if (chapters[j]) assert.ok(a.textContent.includes(nav[j].text.trim()));
    else assert.equal(a.attrs['aria-disabled'],'true');
  }
  let prevented=false;
  skip.events.click({preventDefault:()=>prevented=true});
  assert.ok(prevented && byId('main').focused);
  assert.equal(location.hash,'#'+chapter.id);
  assert.deepEqual(active(), [chapter.id]);
}
const jumps = {showcase:'vision', tour:'vision', changes:'vision', sound:'play',
  r9:'download', fat:'download', standard:'download', widescreen:'download', lcd:'download', pvm:'download',
  v12:'download', install:'download'};
for (const [label, url] of [
  ['Compare with stock','#showcase'], ['Watch the one-minute PVM comparison','#tour'],
  ['rupee pickup sound','#sound'], ['opening sequence','#play'], ['dialogue lettering','#text'],
  ['test R9','#r9'], ['LCD v1.2','#lcd'], ['PVM v1.2','#pvm'], ['Apply one patch','#install'],
  ['Orange Kid for 4:3','#standard'], ['Fat Orange Kid R9B for 16:9','#widescreen']
]) {
  assert.equal(nodes.find(n => n.tag === 'a' && n.text.trim() === label)?.href, url, label);
}
for (const [dest, parent] of Object.entries(jumps)) {
  go('#about');
  go('#'+dest);
  assert.deepEqual(active(), [parent], dest);
  assert.ok(byId(dest).scrolled, dest);
}
assert.ok(byId('widescreen').contains(byId('fat')));
assert.ok(!byId('standard').contains(byId('fat')));
assert.ok(byId('tour').open);
go('#tour');
byId('tour').open = false;
nodes.find(n => n.href === '#tour').events.click();
assert.ok(byId('tour').open);
for (const stale of ['#gamma','#unknown']) {
  go('#about');
  go(stale);
  assert.deepEqual(active(),['vision']);
}
for (const el of media) el.paused = false;
go('#play');
assert.ok(media.every(el=>el.paused));
audio[1].paused=false;
audio[0].events.play();
assert.ok(audio[1].paused);
byId('copy-hash').events.click().then(()=>{
  assert.equal(copied,'5bd1fe107bf8106b2ab6650abecd54d6');
  console.log('PASS  chapter navigation, section links, video, skip, stale bookmarks, media and MD5 copy');
});
