'use strict';

const find = selector => document.querySelector(selector);
const toggle = find('#toggle-scene');
const shot = find('#scene');
const lcd = {src: shot.getAttribute('src'), alt: shot.alt};
const pvm = {src: 'assets/kokiri-pvm-v1.2.webp', alt: 'Link in Kokiri Forest with the gameplay overlay hidden'};
toggle.hidden = false;
toggle.addEventListener('click', () => {
  const hidden = toggle.classList.toggle('off');
  Object.assign(shot, hidden ? pvm : lcd);
  find('#scene-label').textContent = hidden ? 'PVM v1.2 · 240p' : 'LCD v1.2 · 480i';
  find('#toggle-label').textContent = hidden ? 'HUD off' : 'HUD on';
  toggle.setAttribute('aria-checked', String(!hidden));
});

// Open a linked section before positioning it under the sticky header.
function reveal() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  const panel = target.closest('details');
  if (panel) panel.open = true;
  // Keep the display ratio visible when a link points to a particular build.
  if (target.id === 'r10') find('.wide-shot').open = true;
  const destination = target.closest('.choices article') || target;
  destination.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange', reveal);
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) reveal();
});
if (location.hash) reveal();

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => find(link.hash));
function markSection() {
  const line = find('header').offsetHeight + 55;
  let active = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top < line) active = index;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections.length - 1;
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
markSection();

const players = [...document.querySelectorAll('audio,video')];
players.forEach(player => player.addEventListener('play', () => {
  players.forEach(other => { if (other !== player) other.pause(); });
}));
document.querySelectorAll('details').forEach(panel => panel.addEventListener('toggle', () => {
  if (!panel.open) panel.querySelectorAll('audio,video').forEach(player => player.pause());
  markSection();
}));

const copy = find('#copy-hash');
copy.hidden = false;
copy.addEventListener('click', async () => {
  const hash = find('#base-hash');
  const status = find('#copy-status');
  try {
    await navigator.clipboard.writeText(hash.textContent);
    status.textContent = 'MD5 copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(hash);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Select Copy on your device.';
  }
});
