(() => {
  // HEADER: hide on scroll down, show on scroll up, show after stop
  const header = document.querySelector('header');
  if (header) header.classList.add('visible');

  let lastY = window.pageYOffset || 0;
  let stopTimer = null;
  const STOP_DELAY = 200; // ms
  const MIN_HIDE_SCROLL = 60; // px

  window.addEventListener('scroll', () => {
    const y = window.pageYOffset || 0;

    if (y > lastY && y > MIN_HIDE_SCROLL) {
      header.classList.remove('visible'); header.classList.add('hidden');
    } else if (y < lastY) {
      header.classList.remove('hidden'); header.classList.add('visible');
    }
    lastY = Math.max(0, y);

    if (stopTimer) clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      header.classList.remove('hidden'); header.classList.add('visible');
    }, STOP_DELAY);
  }, { passive: true });

  // REVEAL: per-section using IntersectionObserver
  const selector = '#contents > section, section.programs, section.news';
  const nodes = document.querySelectorAll(selector);
  if (nodes.length) {
    nodes.forEach(n => n.classList.add('reveal'));
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          obs.unobserve(e.target); 
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(n => io.observe(n));
  }

  // MOBILE NAV TOGGLE
  const menuToggle = document.querySelector("#menu-toggle");
  const navMenu = document.querySelector("nav ul");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("show");
    });
  }
})();


