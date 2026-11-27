const menu = document.getElementById('menu');
const links = document.getElementById('links');
const mobileLayout = window.matchMedia('(max-width: 750px)');

function setMenuOpen(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => {
  setMenuOpen(!links.classList.contains('open'));
});

links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenuOpen(false);
    menu.focus();
  }
});

mobileLayout.addEventListener('change', () => setMenuOpen(false));

document.getElementById('year').textContent = new Date().getFullYear();
