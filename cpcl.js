document.documentElement.classList.add('js');

// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.matches('a')) setMenu(false); });

// Show the company name if the logo file is missing
const logo = document.getElementById('logo');
const useFallback = () => {
  logo.hidden = true;
  logo.style.display = 'none';
  document.getElementById('logo-fallback').hidden = false;
};
logo.addEventListener('error', useFallback);
if (logo.complete && logo.naturalWidth === 0) useFallback();

// Application status, based on the published dates (IST)
const status = document.getElementById('status');
const now = Date.now();
if (now > Date.parse(status.dataset.close)) {
  status.textContent = 'Applications for 2025 closed on 20 September 2025.';
} else if (now >= Date.parse(status.dataset.open)) {
  status.textContent = 'Applications are open until 20 September 2025.';
} else {
  status.textContent = 'Applications open on 20 August 2025.';
}