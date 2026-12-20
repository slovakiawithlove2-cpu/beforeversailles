// Before Versailles · small enhancements (site works without JS)

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Lightbox for storyboard scenes
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
const boxCap = box.querySelector('.lightbox-caption');
document.querySelectorAll('.scene-img').forEach(btn => {
  btn.addEventListener('click', () => {
    const img = btn.querySelector('img');
    boxImg.src = btn.dataset.full;
    boxImg.alt = img.alt;
    boxCap.textContent = btn.closest('figure').querySelector('figcaption').textContent;
    box.showModal();
  });
});
box.querySelector('.lightbox-close').addEventListener('click', () => box.close());
box.addEventListener('click', e => { if (e.target === box) box.close(); });

// Gentle reveal on scroll
const els = document.querySelectorAll('.section h2, .section p, .scene, .card, .way, .lyrics, figure, blockquote');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
