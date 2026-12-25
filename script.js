// Dark mode switch: follows the device setting until the visitor chooses
const root = document.documentElement;
const button = document.querySelector('.theme');
const system = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
const label = () => { button.textContent = isDark() ? 'Light mode' : 'Dark mode'; };
button.hidden = false;
label();
system.addEventListener('change', label);
button.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});

// Mark the section being read in the sidebar
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(a => document.querySelector(a.hash));
function mark() {
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i; });
  if (scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 4) current = links.length - 1;
  links.forEach((a, i) => i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', mark, { passive: true });
addEventListener('resize', mark);
mark();
