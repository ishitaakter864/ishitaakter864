(function () {
  const navbar = document.getElementById('siteNavbar');

  function setNavbarState() {
    if (!navbar) return;
    const scrolled = window.scrollY > 20;
    navbar.classList.toggle('navbar-scrolled', scrolled);
  }

  function wireSmoothAnchors() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('show')) {
          const bsCollapse = window.bootstrap?.Collapse?.getOrCreateInstance(navMenu);
          bsCollapse?.hide();
        }
      });
    });
  }

  function wireRevealOnScroll() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));
  }

  function formatCounterValue(value, format) {
    if (format === 'k') {
      const formatted = (value / 1000).toFixed(1).replace(/\.0$/, '');
      return `${formatted}k`;
    }
    return String(value);
  }

  function animateCounter(el, target, options) {
    const suffix = options?.suffix ?? '';
    const format = options?.format ?? '';
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.floor(eased * target);
      const shown = formatCounterValue(value, format);
      el.textContent = `${shown}${suffix}`;
      if (t < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function wireCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.getAttribute('data-counter');
          const target = Number(raw);
          if (!Number.isFinite(target)) return;

          const suffix = el.getAttribute('data-suffix') || '';
          const format = el.getAttribute('data-format') || '';
          animateCounter(el, target, { suffix, format });
          io.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => io.observe(el));
  }

  function wireYear() {
    const year = document.getElementById('year');
    if (!year) return;
    year.textContent = String(new Date().getFullYear());
  }

  function initTestimonials() {
    const el = document.getElementById('testimonialCarousel');
    if (!el || !window.bootstrap?.Carousel) return;

    window.bootstrap.Carousel.getOrCreateInstance(el, {
      interval: 4500,
      ride: 'carousel',
      pause: 'hover',
      touch: true,
    });
  }

  window.addEventListener('scroll', setNavbarState, { passive: true });
  window.addEventListener('load', () => {
    setNavbarState();
    wireSmoothAnchors();
    wireRevealOnScroll();
    wireCounters();
    wireYear();
    initTestimonials();
  });
})();
