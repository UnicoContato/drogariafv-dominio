const header = document.querySelector('#header');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
let previousScroll = window.scrollY;
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  navigation.classList.toggle('open', open);
  if (open) header.classList.remove('is-hidden');
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
window.addEventListener('resize', () => { if (window.innerWidth > 760) setMenu(false); });
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  header.classList.toggle('scrolled', current > 30);
  if (Math.abs(current - previousScroll) > 5) {
    header.classList.toggle('is-hidden', current > previousScroll && current > 180 && !navigation.classList.contains('open') && !header.contains(document.activeElement));
    previousScroll = current;
  }
}, {passive:true});
header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('awaiting');
      observer.unobserve(entry.target);
    }
  }), {threshold:0.08});
  document.querySelectorAll('.reveal').forEach(element => {
    element.classList.add('awaiting');
    observer.observe(element);
  });
}
function openDialog(dialog, trigger) {
  dialog.returnFocus = trigger;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    dialog.returnFocus?.focus({preventScroll:true});
  });
});
document.querySelector('[data-open-privacy]').addEventListener('click', event => openDialog(document.querySelector('#privacy'), event.currentTarget));
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  const dialog = document.querySelector('#lightbox');
  dialog.querySelector('img').src = button.dataset.image;
  dialog.querySelector('img').alt = button.querySelector('img').alt;
  dialog.querySelector('p').textContent = button.dataset.caption;
  openDialog(dialog, button);
}));
document.querySelector('#year').textContent = new Date().getFullYear();
