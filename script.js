// Mobile menu toggle
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Scroll reveal animation
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Active navigation highlighting + back-to-top button
const links = [...menu.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const topBtn = document.getElementById('top');
function onScroll() {
  const y = window.scrollY + 120;
  let current = 0;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
  links.forEach((a, i) => a.classList.toggle('active', i === current));
  topBtn.classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Contact form validation (opens email app; real delivery needs a backend/form service)
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const rules = {
    name: v('name') ? '' : 'Please enter your name.',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) ? '' : 'Please enter a valid email.',
    subject: v('subject') ? '' : 'Please enter a subject.',
    message: v('message').length >= 10 ? '' : 'Message must be at least 10 characters.'
  };
  let ok = true;
  for (const k in rules) { document.getElementById('e-' + k).textContent = rules[k]; if (rules[k]) ok = false; }
  if (!ok) return;
  const body = encodeURIComponent(`${v('message')}\n\nFrom: ${v('name')} (${v('email')})`);
  window.location.href = `mailto:Srimanojkumar62@gmail.com?subject=${encodeURIComponent(v('subject'))}&body=${body}`;
  document.getElementById('status').textContent = 'Opening your email app…';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
