'use strict';

const chapters = [...document.querySelectorAll('.chapter')];
const nav = [...document.querySelectorAll('nav [data-page]')];
const main = document.getElementById('main');
const titles = chapters.map(chapter =>
  nav.find(link => link.dataset.page === chapter.id).lastChild.textContent.trim()
);

function setNeighbor(id, index, forward) {
  const link = document.getElementById(id);
  if (!chapters[index]) {
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.textContent = '';
    return;
  }
  link.removeAttribute('aria-disabled');
  link.href = '#' + chapters[index].id;
  link.textContent = forward ? titles[index] + ' →' : '← ' + titles[index];
}

function showChapter() {
  // Resolve each destination from the page, including sections inside hidden chapters.
  const target = document.getElementById(location.hash.slice(1));
  const chapter = target?.closest('.chapter') || chapters[0];
  const index = chapters.indexOf(chapter);
  for (const item of chapters) item.hidden = item !== chapter;
  for (const link of nav) {
    const active = link.dataset.page === chapter.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  setNeighbor('prev-chapter', index - 1, false);
  setNeighbor('next-chapter', index + 1, true);
  const pad = n => String(n).padStart(2, '0');
  document.getElementById('page-count').textContent = pad(index + 1) + ' / ' + pad(chapters.length);
  document.title = 'Zelda 64: Orange Kid | ' + titles[index];
  document.querySelectorAll('audio, video').forEach(el => el.pause());
  nav.find(link => link.dataset.page === chapter.id)
    .scrollIntoView({block:'nearest', inline:'nearest', behavior:'instant'});

  if (target && target !== chapter && chapter.contains(target)) {
    const details = target.closest('details');
    if (details) details.open = true;
    target.scrollIntoView({block:'start', behavior:'instant'});
  } else {
    window.scrollTo({top:0, behavior:'instant'});
  }
}

// Skip navigation without replacing the chapter's URL or adding a history entry.
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus({preventScroll:true});
  main.scrollIntoView({block:'start', behavior:'instant'});
});
// A second click on a video link should reopen a manually closed player.
document.querySelector('a[href="#tour"]')?.addEventListener('click', () => {
  const tour = document.getElementById('tour');
  if (tour) tour.open = true;
});
window.addEventListener('hashchange', showChapter);
showChapter();

document.querySelectorAll('audio').forEach(audio=>audio.addEventListener('play',()=>document.querySelectorAll('audio').forEach(other=>{if(other!==audio)other.pause();})));
document.getElementById('copy-hash').addEventListener('click',async()=>{const text=document.getElementById('base-hash').textContent;const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText(text);status.textContent='Base ROM MD5 copied.';}catch{status.textContent='Select the MD5 above and copy it manually.';const range=document.createRange();range.selectNodeContents(document.getElementById('base-hash'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}});
