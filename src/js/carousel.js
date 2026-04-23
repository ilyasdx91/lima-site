export function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('[data-carousel-track]');
    const viewport = track?.parentElement;
    const prev = root.querySelector('[data-carousel-prev]');
    const next = root.querySelector('[data-carousel-next]');
    const dotsWrap = root.querySelector('[data-carousel-dots]');
    if (!track || !viewport) return;

    const cards = Array.from(track.children);
    let index = 0;

    const getVisible = () => {
      const w = window.innerWidth;
      if (w < 768) return 1;
      if (w < 1024) return 2;
      return 3;
    };

    const update = () => {
      const visible = getVisible();
      const total = cards.length;
      const maxIndex = Math.max(0, total - visible);
      if (index > maxIndex) index = maxIndex;

      const firstCard = cards[0];
      if (!firstCard) return;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap || '0') || 0;
      const step = cardWidth + gap;

      track.style.transform = `translateX(${-index * step}px)`;

      if (prev) prev.classList.toggle('is-disabled', index === 0);
      if (next) next.classList.toggle('is-disabled', index >= maxIndex);

      if (dotsWrap) {
        const pageCount = maxIndex + 1;
        dotsWrap.innerHTML = '';
        for (let i = 0; i < pageCount; i++) {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Слайд ${i + 1}`);
          if (i === index) b.classList.add('is-active');
          b.addEventListener('click', () => {
            index = i;
            update();
          });
          dotsWrap.appendChild(b);
        }
      }
    };

    prev?.addEventListener('click', () => {
      index = Math.max(0, index - 1);
      update();
    });
    next?.addEventListener('click', () => {
      index = Math.min(cards.length - getVisible(), index + 1);
      update();
    });

    // Drag / swipe
    let startX = 0;
    let dragging = false;
    let moved = 0;

    const onDown = (e) => {
      dragging = true;
      startX = (e.touches ? e.touches[0].clientX : e.clientX);
      moved = 0;
      track.style.transition = 'none';
      track.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!dragging) return;
      const x = (e.touches ? e.touches[0].clientX : e.clientX);
      moved = x - startX;
      const firstCard = cards[0];
      if (!firstCard) return;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap || '0') || 0;
      const step = cardWidth + gap;
      track.style.transform = `translateX(${-index * step + moved}px)`;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      track.style.transition = '';
      track.style.cursor = '';
      const THRESH = 80;
      const visible = getVisible();
      const maxIndex = Math.max(0, cards.length - visible);
      if (moved < -THRESH) index = Math.min(maxIndex, index + 1);
      else if (moved > THRESH) index = Math.max(0, index - 1);
      update();
    };

    track.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    track.addEventListener('touchstart', onDown, { passive: true });
    track.addEventListener('touchmove', onMove, { passive: true });
    track.addEventListener('touchend', onUp);

    // Keyboard
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prev?.click();
      if (e.key === 'ArrowRight') next?.click();
    });
    root.setAttribute('tabindex', '0');

    // Resize
    let resizeTick = false;
    window.addEventListener(
      'resize',
      () => {
        if (!resizeTick) {
          requestAnimationFrame(() => {
            update();
            resizeTick = false;
          });
          resizeTick = true;
        }
      },
      { passive: true }
    );

    update();
  });
}
