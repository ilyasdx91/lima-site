export function initHeader() {
  const header = document.querySelector('.site-header');
  const burger = document.querySelector('.site-header__burger');
  const menu = document.querySelector('.mobile-menu');

  if (header) {
    let lastY = window.scrollY;
    let ticking = false;
    const THRESHOLD = 8;
    const HIDE_AFTER = 120;
    const DELTA = 6;

    const update = () => {
      const y = window.scrollY;
      const menuOpen = menu?.classList.contains('is-open');

      header.classList.toggle('is-scrolled', y > THRESHOLD);

      if (menuOpen || y < HIDE_AFTER) {
        header.classList.remove('is-hidden');
      } else if (y - lastY > DELTA) {
        header.classList.add('is-hidden');
      } else if (lastY - y > DELTA) {
        header.classList.remove('is-hidden');
      }

      lastY = y;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('is-open');
      menu.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        burger.classList.remove('is-open');
        menu.classList.remove('is-open');
        document.body.style.overflow = '';
      })
    );
  }

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const target = a.getAttribute('data-nav');
    if (
      (target === 'index' && (path === '' || path === 'index.html')) ||
      path === `${target}.html`
    ) {
      a.classList.add('is-active');
    }
  });
}
