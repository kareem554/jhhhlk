// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
navToggle && navToggle.addEventListener('click',()=>{
  const isVisible = siteNav.style.display === 'flex';
  siteNav.style.display = isVisible ? 'none' : 'flex';
});

// Set current year in footer
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Simple contact form handler
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.elements['name'].value.trim();
    alert(`شكراً ${name || ''}، تم استلام رسالتك!`);
    form.reset();
  });
}
