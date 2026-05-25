/* ============================================================
   SOLTECH ELECTRICAL — Responsive Mobile Drawer Router
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
      });
    });
  }

  // Enforce precise active highlight profiles based on pathway targets
  const activePage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(item => {
    if (item.getAttribute('href').includes(activePage)) {
      item.style.color = '#f5c518';
    }
  });
});