document.getElementById('y').textContent = new Date().getFullYear();

// gallery filter
document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f;
  document.querySelectorAll('#masonry figure').forEach(fig =>
    fig.classList.toggle('hide', f !== 'all' && fig.dataset.c !== f));
}));

// lightbox
const lb = document.getElementById('lb'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('p');
document.querySelectorAll('[data-lb]').forEach(img => img.addEventListener('click', () => {
  lbImg.src = img.src; lbImg.alt = img.alt;
  const fc = img.closest('figure')?.querySelector('figcaption b');
  lbCap.textContent = fc ? fc.textContent : img.alt;
  lb.hidden = false;
}));
const close = () => { lb.hidden = true; lbImg.src = ''; };
lb.addEventListener('click', e => { if (e.target !== lbImg) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.case,.mini-cases article,.timeline li,.skills div,blockquote,.section-head').forEach(el => { el.classList.add('reveal'); io.observe(el); });
