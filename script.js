// Basic interactive behaviours: mobile menu, filter, year, minimal accessibility

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', function(){
    const open = mobileNav.getAttribute('aria-hidden') === 'false';
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('open');
  });

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceItems = document.querySelectorAll('.service-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      serviceItems.forEach(it => {
        if (filter === 'all') {
          it.style.display = '';
        } else {
          it.style.display = it.classList.contains(filter) ? '' : 'none';
        }
      });
      // smooth scroll to grid on mobile after selecting filter
      document.getElementById('serviceGrid').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Enhance keyboard accessibility: close mobile nav with ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const mobileNav = document.getElementById('mobileNav');
      if (mobileNav && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden','true');
      }
    }
  });
});