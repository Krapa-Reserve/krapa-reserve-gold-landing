const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.header-nav');
const backdrop = document.querySelector('.menu-backdrop');
const covered = [...document.querySelectorAll('main, footer, .skip, .header .logo')];
const narrow = matchMedia('(max-width: 760px)');
const dialog = document.querySelector('#review-dialog');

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
  'Learn about backing': ['Owner review · Backing detail', 'Backed by physical gold.'],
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

document.querySelector('#signup')?.addEventListener('submit', event => {
  event.preventDefault();
  const trigger = event.submitter ?? document.querySelector('#email');
  event.currentTarget.reset();
  openReview('Stay informed', trigger);
});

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
  if (hash === '#home') scrollTo({ top: 0, behavior: 'instant' });
  else target.scrollIntoView({ block: 'start' });
  (target.querySelector('h2[tabindex], a.logo') ?? target).focus({ preventScroll: true });
});


const chapters = [
 {title:'Real Asset',description:'Precious metals with origins in Africa’s leading gold-producing regions.',alt:'A hand holding gold granules above a tray',icon:'M8.5 10 10 5h4l1.5 5h-7ZM3 17l1.5-5h4L10 17H3Zm11 0 1.5-5h4l1.5 5h-7Z'},
 {title:'Lasting Value',description:'Treasured beyond its use as money, gold holds value across generations.',alt:'The front-facing Asante Golden Stool, Sika Dwa Kofi',icon:'M12 12c-2-3-3.6-5-6-5a5 5 0 1 0 0 10c2.4 0 4-2 6-5s3.6-5 6-5a5 5 0 1 1 0 10c-2.4 0-4-2-6-5Z'},
 {title:'Widely Accepted',description:'Recognised globally, connecting people and markets across borders.',alt:'A large angled cast gold bar on black cloth, surrounded by other bullion bars',icon:'m12 4 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5'}
];
const story = document.querySelector('.editorial-story');
const track = document.querySelector('.story-scroll');
let image = document.querySelector('#chapter-image');
const title = document.querySelector('#chapter-title');
const description = document.querySelector('#chapter-description');
const icon = document.querySelector('#chapter-icon');
const controls = document.querySelector('.chapter-controls');
const dots = [...controls.querySelectorAll('button')];

// Gold Coast Refinery photograph. Publication permission is pending.
function chapterPhoto(index) {
  return index === 2 ? '/krapa/refinery-bullion.jpeg' : '/krapa/story-' + index + '-desktop.webp';
}

const preparedPhotos = chapters.map((chapter, index) => {
  const photo = new Image();
  photo.src = chapterPhoto(index);
  photo.alt = chapter.alt;
  const ready = photo.decode().then(() => photo);
  ready.catch(() => {});
  return ready;
});
let active = -1;
let requestedChapter = -1;
let chapterRequest = 0;
function show(index) {
  if (index === requestedChapter) return;
  requestedChapter = index;
  const request = ++chapterRequest;
  if (index === active) return;
  preparedPhotos[index].then(photo => {
    if (request !== chapterRequest) return;
    requestAnimationFrame(() => {
      if (request !== chapterRequest) return;
      const chapter = chapters[index];
      photo.id = 'chapter-image';
      image.replaceWith(photo);
      image = photo;
      story.dataset.chapter = index;
      image.alt = chapter.alt;
      title.textContent = chapter.title;
      description.textContent = chapter.description;
      icon.setAttribute('d', chapter.icon);
      dots.forEach((button, i) => {
        if (i === index) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
      active = index;
      alignChapterDots();
    });
  }).catch(error => {
    if (request === chapterRequest) console.warn('Gold Story photograph could not be prepared', chapterPhoto(index), error);
  });
}
const header = document.querySelector('.header');
function headerHeight() {
  return header.getBoundingClientRect().height;
}
function screenHeight() {
  if (narrow.matches) {
    return Math.max(1, parseFloat(getComputedStyle(story).minHeight));
  }
  return Math.max(1, innerHeight - headerHeight());
}
function update() {
  const top = track.getBoundingClientRect().top - headerHeight();
  const travel = track.offsetHeight - story.offsetHeight;
  const progress = travel > 0 ? Math.max(0, Math.min(1, -top / travel)) : 0;
  show(Math.min(2, Math.floor(progress * chapters.length)));
}
let geometryKey = '';
function size() {
  const intro = story.querySelector('.intro');
  const key = [innerWidth, headerHeight(), intro.scrollHeight, getComputedStyle(document.documentElement).fontSize].join('|');
  if (narrow.matches && key === geometryKey) return;
  geometryKey = key;
  document.documentElement.style.setProperty('--header-height', headerHeight() + 'px');
  story.style.removeProperty('--scene-height');
  const needed = Math.max(screenHeight(), story.scrollHeight);
  story.style.setProperty('--scene-height', needed + 'px');
  track.style.height = (needed + screenHeight() * 2) + 'px';
  update();
}
function move(next) {
  const progress = [0.08, 0.5, 0.9][next];
  const top = track.getBoundingClientRect().top + scrollY - headerHeight();
  const travel = track.offsetHeight - story.offsetHeight;
  scrollTo({top: top + travel * progress, behavior: 'instant'});
  update();
}
for (const button of dots) {
  button.addEventListener('click', () => move(Number(button.dataset.chapterTarget)));
}
controls.addEventListener('keydown', event => {
  const current = dots.indexOf(event.target);
  const direction = { ArrowUp: -1, ArrowDown: 1 }[event.key];
  if (current < 0 || direction === undefined) return;
  event.preventDefault();
  const next = (current + direction + dots.length) % dots.length;
  dots[next].focus({ preventScroll: true });
  move(next);
});

function alignChapterDots() {
  const heading = title.getBoundingClientRect();
  const body = description.getBoundingClientRect();
  const line = parseFloat(getComputedStyle(description).lineHeight);
  const first = heading.top + heading.height / 2;
  const last = body.bottom - line / 2;
  const middle = (first + last) / 2;
  const trackBox = controls.getBoundingClientRect();
  const previousShift = parseFloat(controls.style.getPropertyValue('--track-shift')) || 0;
  const shift = previousShift + middle - (trackBox.top + trackBox.height / 2);
  controls.style.setProperty('--track-shift', shift + 'px');
  dots.forEach((dot, index) => {
    const centre = first + index * (last - first) / 2;
    dot.style.setProperty('--dot-y', (centre - dot.getBoundingClientRect().top) + 'px');
  });
}

const captionResize = new ResizeObserver(alignChapterDots);
captionResize.observe(title);
captionResize.observe(description);
addEventListener('scroll', update, {passive: true});
addEventListener('resize', size);
const storyResize = new ResizeObserver(size);
storyResize.observe(header);
storyResize.observe(story.querySelector('.intro'));
document.fonts.ready.then(size);
addEventListener('load', size, { once: true });
size();
