const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('primary-nav');
const mobileLayout = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  if (open) navigation.classList.add('menu-interactive');
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
  navigation.inert = mobileLayout.matches && !open;
}

toggle.hidden = false;
setMenuOpen(false);
toggle.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  if (!mobileLayout.matches || !event.target.closest('a')) return;
  setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true') return;
  setMenuOpen(false);
  toggle.focus();
});

mobileLayout.addEventListener('change', () => {
  navigation.classList.remove('menu-interactive');
  setMenuOpen(false);
});

function playEntryMotion() {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const isHomeLanding = document.querySelector('.hero') && (!location.hash || location.hash === '#top');
  document.documentElement.classList.add(isHomeLanding ? 'home-entry' : 'page-entry');
}

if (location.protocol !== 'file:' && 'onpagereveal' in window) {
  const entryFrame = window.requestAnimationFrame(playEntryMotion);
  window.addEventListener('pagereveal', (event) => {
    window.cancelAnimationFrame(entryFrame);
    if (event.viewTransition) {
      document.documentElement.classList.remove('home-entry', 'page-entry');
      event.viewTransition.ready.catch(playEntryMotion);
    } else {
      playEntryMotion();
    }
  }, { once: true });
} else {
  playEntryMotion();
}
