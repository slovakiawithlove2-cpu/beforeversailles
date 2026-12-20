// Before Versailles · small enhancements (the site works without JS)

// Header turns solid after scrolling
const header = document.querySelector('.site-header');
const toTop = document.querySelector('.to-top');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40 || document.body.classList.contains('page-plain'));
  if (toTop) toTop.classList.toggle('show', window.scrollY > 80);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  header.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  header.classList.remove('menu-open');
  document.body.style.overflow = '';
}));

// Hero slideshow
const slides = document.querySelectorAll('.hero .slide');
const slideNo = document.getElementById('slide-no');
let current = 0;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (slides.length > 1 && !reduce) {
  setInterval(() => {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    // restart the slow zoom on the incoming slide
    const s = slides[current];
    s.style.animation = 'none'; void s.offsetWidth; s.style.animation = '';
    s.classList.add('is-active');
    if (slideNo) slideNo.textContent = String(current + 1).padStart(2, '0');
  }, 7000);
}

// Storyboard reel arrows
const reel = document.querySelector('.reel');
document.querySelectorAll('.reel-controls .round').forEach(btn => {
  btn.addEventListener('click', () => {
    const step = reel.querySelector('.frame').offsetWidth + 24;
    reel.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
  });
});

// Lightbox
const box = document.getElementById('lightbox');
if (box) {
const boxImg = box.querySelector('img');
const boxCap = box.querySelector('.lightbox-caption');
document.querySelectorAll('.frame-img').forEach(btn => {
  btn.addEventListener('click', () => {
    boxImg.src = btn.dataset.full;
    boxImg.alt = btn.querySelector('img').alt;
    boxCap.textContent = btn.closest('figure').querySelector('figcaption span:last-child').textContent;
    box.showModal();
  });
});
box.querySelector('.lightbox-close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });
}

// Reveal on scroll
const els = document.querySelectorAll('.display, .lead, .statement, .question, .chapter-body > p, .cols p, .frame, .credit-row, .glass, .portrait, .journey li, .lyrics p, .player, .contact-big');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}


// Fit the footer title to the full width of the screen
const footerWord = document.querySelector('.footer-word');
const fitFooter = () => {
  if (!footerWord) return;
  footerWord.style.fontSize = '100px';
  footerWord.style.display = 'inline-block';
  footerWord.style.width = 'auto';
  const w = footerWord.getBoundingClientRect().width;
  footerWord.style.display = '';
  footerWord.style.width = '';
  footerWord.style.fontSize = (100 * document.documentElement.clientWidth / w * 0.98) + 'px';
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFooter);
window.addEventListener('load', fitFooter);
window.addEventListener('resize', fitFooter);

// Back-to-top arrow and the BV logo: scroll smoothly to the very top
// (the #top anchor is the fixed header, which browsers treat as "already in view")
document.querySelectorAll('a[href="#top"]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  history.replaceState(null, '', location.pathname);
}));

// "Contact us" form for the scenes: opens the visitor's email app with the message filled in
const cf = document.getElementById('contact-form');
if (cf) {
  const form = cf.querySelector('form');
  const err = cf.querySelector('.cf-error');
  document.querySelectorAll('[data-open-form]').forEach(b => b.addEventListener('click', () => { err.hidden = true; cf.showModal(); }));
  cf.querySelector('[data-close-form]').addEventListener('click', () => cf.close());
  cf.addEventListener('click', e => { if (e.target === cf) cf.close(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.hidden = false; return; }
    const body = `${msg}\n\nName: ${name}\nEmail: ${email}`;
    window.location.href = 'mailto:hello@beforeversailles.com?subject=' + encodeURIComponent('Before Versailles: scenes enquiry') + '&body=' + encodeURIComponent(body);
    cf.close();
  });
}
