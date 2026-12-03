const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.header-nav');
const backdrop = document.querySelector('.menu-backdrop');
const covered = [...document.querySelectorAll('main, footer, .skip, .header .logo')];
const narrow = matchMedia('(max-width: 760px)');
const dialog = document.querySelector('#review-dialog');
const story = document.querySelector('#gold-story');
let returnFocus;

function setMenu(open, focusToggle = false) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
  nav.classList.toggle('is-open', open);
  backdrop.hidden = !open;
  for (const element of covered) element.inert = open;
  if (focusToggle) menu.focus({ preventScroll: true });
}

menu.addEventListener('click', () => {
  const open = nav.classList.contains('is-open');
  setMenu(!open, open);
});
backdrop.addEventListener('click', () => setMenu(false, true));
document.addEventListener('keydown', event => {
  if (!nav.classList.contains('is-open')) return;
  if (event.key === 'Escape') setMenu(false, true);
  if (event.key !== 'Tab') return;
  const last = nav.querySelector('[data-review=Registration]');
  if (event.shiftKey && document.activeElement === menu) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    menu.focus();
  }
});

function adjustForWidth() {
  const focusedInMenu = nav.classList.contains('is-open') && document.activeElement === menu;
  setMenu(false);
  if (focusedInMenu && !narrow.matches) nav.querySelector('button').focus({ preventScroll: true });
  for (const group of document.querySelectorAll('.footer-group')) group.open = !narrow.matches;
}
narrow.addEventListener('change', adjustForWidth);
adjustForWidth();

const reviewStates = {
  'Registration': ['Owner review', 'This is the registration entry point for Krapa Reserve Gold. The final registration destination is pending.'],
  'Log in': ['Owner review', 'This is the sign-in entry point for an existing Krapa Reserve Gold account. The final sign-in destination is pending.'],
  'Learn about backing': ['Owner review · Backing detail', 'The physical gold is held securely by a licensed institutional custodian.'],
  'Stay informed': ['Owner review · Signup pending', 'The signup service and consent wording are pending. No subscription was created.'],
};

function openReview(state, origin) {
  const previous = nav.contains(origin) && narrow.matches ? menu : origin;
  setMenu(false);
  const [status, message] = reviewStates[state] ?? [
    'Owner review · Destination pending',
    state === 'FAQ' ? 'The dedicated FAQ page is deferred. Its published destination is pending.' : `The approved destination for ${state} is pending.`,
  ];
  returnFocus = previous;
  document.querySelector('#review-status').textContent = status;
  document.querySelector('#review-title').textContent = state;
  document.querySelector('#review-description').textContent = message;
  document.querySelector('#backing-evidence').hidden = state !== 'Learn about backing';
  dialog.showModal();
}

for (const button of document.querySelectorAll('[data-review]')) {
  button.addEventListener('click', () => openReview(button.dataset.review, button));
}
dialog.addEventListener('close', () => returnFocus?.focus({ preventScroll: true }));

document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  const trigger = event.submitter ?? document.querySelector('#email');
  event.currentTarget.reset();
  openReview('Stay informed', trigger);
});

const storyButtons = [...document.querySelectorAll('[data-story]')];
function selectStory(button) {
  story.dataset.active = button.dataset.story;
  for (const item of storyButtons) item.setAttribute('aria-pressed', String(item === button));
}
for (const [index, button] of storyButtons.entries()) {
  button.addEventListener('click', () => selectStory(button));
  button.addEventListener('keydown', event => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: storyButtons.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = storyButtons[(next + storyButtons.length) % storyButtons.length];
    target.focus({ preventScroll: true });
    selectStory(target);
  });
}

document.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const hash = link.getAttribute('href');
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  event.preventDefault();
  setMenu(false);
  if (location.hash !== hash) history.pushState(null, '', hash);
  target.scrollIntoView({ block: 'start' });
  (target.querySelector('h2[tabindex], a.logo') ?? target).focus({ preventScroll: true });
});
