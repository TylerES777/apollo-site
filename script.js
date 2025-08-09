// Mobile nav
const menu = document.getElementById('menu');
const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
function setTheme(mode) {
  if (mode === 'light') root.classList.add('light');
  else root.classList.remove('light');
  localStorage.setItem('apollo-theme', mode);
}
const saved = localStorage.getItem('apollo-theme') || 'dark';
setTheme(saved);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.classList.contains('light') ? 'dark' : 'light';
    setTheme(next);
  });
}

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mock waitlist submission
const form = document.getElementById('waitlist');
const msg = document.getElementById('formMsg');
if (form) {
  form.addEventListener('submit', () => {
    const email = document.getElementById('email').value.trim();
    if (!email) return;
    msg.textContent = 'Thanks — you’re on the list.';
    form.reset();
    // Placeholder: you can swap this with a real endpoint later.
  });
}
