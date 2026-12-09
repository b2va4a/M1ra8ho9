// Age gate (18+) — shown on the homepage until confirmed
const gate = document.getElementById('age-gate');
if (gate) {
  const KEY = 'ageConfirmed18';
  let confirmed = false;
  try { confirmed = localStorage.getItem(KEY) === 'yes'; } catch (e) {}
  if (!confirmed) {
    gate.hidden = false;
    document.body.classList.add('age-locked');
    document.getElementById('age-yes').focus();
  }
  const closeGate = () => {
    gate.hidden = true;
    document.body.classList.remove('age-locked');
  };
  document.getElementById('age-yes').addEventListener('click', () => {
    try { localStorage.setItem(KEY, 'yes'); } catch (e) {}
    closeGate();
  });
  // Close (×) or Esc dismisses for this visit only; the pop-up shows again on the next page load
  document.getElementById('age-close').addEventListener('click', closeGate);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !gate.hidden) closeGate(); });
  document.getElementById('age-no').addEventListener('click', () => {
    document.getElementById('age-denied').hidden = false;
    document.querySelector('.age-actions').hidden = true;
  });
  // Keep keyboard focus inside the dialog while it is open
  gate.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const items = [...gate.querySelectorAll('button:not([hidden]), a')].filter(el => el.offsetParent);
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
}

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form (front-end only — connect to your backend or form service)
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    if (!form.checkValidity()) { form.reportValidity(); return; }
    msg.textContent = 'Thank you! We’ll get back to you within 24 hours.';
    form.reset();
  });
}

// Footer year
document.querySelectorAll('.year').forEach(el => (el.textContent = new Date().getFullYear()));
