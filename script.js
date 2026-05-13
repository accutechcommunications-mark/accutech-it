const root = document.documentElement;
const themeToggle = document.querySelector('[data-theme-toggle]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navLinks = document.querySelector('.nav-links');
const portalToggles = document.querySelectorAll('[data-portal-toggle]');
const observer = new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');}})},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
let theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.setAttribute('data-theme', theme);
const themeIcons = {dark:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',light:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path></svg>'};
function paintTheme(){root.setAttribute('data-theme', theme);if(themeToggle){themeToggle.innerHTML = theme === 'dark' ? themeIcons.light : themeIcons.dark;themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');}}
paintTheme();
if(themeToggle){themeToggle.addEventListener('click', ()=>{theme = theme === 'dark' ? 'light' : 'dark';paintTheme();});}
if(menuToggle && navLinks){menuToggle.addEventListener('click', ()=>{const open = navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded', String(open));});}
portalToggles.forEach(toggle=>{toggle.addEventListener('click', ()=>{const parent = toggle.closest('.portal-menu');document.querySelectorAll('.portal-menu').forEach(item=>{if(item !== parent) item.classList.remove('open');});parent.classList.toggle('open');});});
document.addEventListener('click', (event)=>{if(!event.target.closest('.portal-menu')){document.querySelectorAll('.portal-menu').forEach(item=>item.classList.remove('open'));}});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent = new Date().getFullYear());
document.querySelectorAll('form').forEach(form=>{form.addEventListener('submit', (event)=>{event.preventDefault();const notice = form.querySelector('[data-form-status]') || document.createElement('p');notice.dataset.formStatus = 'true';notice.className = 'note';notice.textContent = 'Form captured in the static site. Connect this form to Cloudflare Forms, Workers, or your ticketing/CRM endpoint before production use.';form.appendChild(notice);});});

async function loadClientWorkspace(){
  const app = document.body;
  if(!app.classList.contains('client-app')) return;
  const brandName = document.querySelector('[data-client-name]');
  const brandLogo = document.querySelector('[data-client-logo]');
  const notice = document.querySelector('[data-client-notice]');
  const docs = document.querySelector('[data-client-documents]');
  const faq = document.querySelector('[data-client-faq]');
  try {
    const response = await fetch('/api/client-context', { credentials: 'include' });
    if(!response.ok) throw new Error('Unable to load client context');
    const data = await response.json();
    if(brandName) brandName.textContent = data.organizationName || 'Authorized Client';
    if(brandLogo && data.logoUrl) brandLogo.src = data.logoUrl;
    if(notice) notice.textContent = data.portalNotice || 'Authenticated workspace.';
    if(docs && Array.isArray(data.documents)){
      docs.innerHTML = data.documents.map(doc => `<div class="download-item"><div><strong>${doc.title}</strong><p class="note">${doc.category || 'Document'}</p></div><a class="btn btn-secondary" href="${doc.url}" target="_blank" rel="noopener noreferrer">Open</a></div>`).join('');
    }
    if(faq && Array.isArray(data.faq)){
      faq.innerHTML = data.faq.map(item => `<details class="faq-item"><summary>${item.question}</summary><p>${item.answer}</p></details>`).join('');
    }
  } catch (error) {
    if(notice) notice.textContent = 'Authenticated client content will appear here once the Worker API and Access headers are active.';
  }
}
loadClientWorkspace();
