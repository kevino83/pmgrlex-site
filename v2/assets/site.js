(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-main-nav]');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
  }

  document.querySelectorAll('[data-dropdown-toggle]').forEach((toggle) => {
    toggle.addEventListener('click', (event) => {
      if (window.matchMedia('(max-width: 991px)').matches) {
        event.preventDefault();
        const parent = toggle.closest('.nav-dropdown');
        const open = !parent.classList.contains('is-open');
        parent.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      }
    });
    toggle.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const parent = toggle.closest('.nav-dropdown');
        parent.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.querySelectorAll('[data-slideshow]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('.slide-image[data-slide]')];
    if (slides.length < 2) return;
    let current = 0;
    let timer;
    slides.forEach((slide, index) => slide.classList.toggle('is-active', index === 0));
    const show = (index) => {
      slides[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
    };
    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        timer = window.setInterval(() => show(current + 1), 6500);
      }
    };
    slider.querySelector('[data-slide-prev]')?.addEventListener('click', () => { show(current - 1); start(); });
    slider.querySelector('[data-slide-next]')?.addEventListener('click', () => { show(current + 1); start(); });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    start();
  });
})();
