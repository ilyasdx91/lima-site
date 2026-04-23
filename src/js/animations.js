import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'power3.out';

export function initAnimations() {
  // HERO
  document.querySelectorAll('[data-hero-reveal]').forEach((hero) => {
    const tl = gsap.timeline({ defaults: { ease: EASE } });
    const eyebrow = hero.querySelector('[data-hero-eyebrow]');
    const title = hero.querySelector('[data-hero-title]');
    const lede = hero.querySelector('[data-hero-lede]');
    const actions = hero.querySelector('[data-hero-actions]');
    const trust = hero.querySelector('[data-hero-trust]');
    const visual = hero.querySelector('[data-hero-visual]');

    if (eyebrow) tl.from(eyebrow, { y: 20, opacity: 0, duration: 0.55 });
    if (title) tl.from(title, { y: 30, opacity: 0, duration: 0.7 }, '-=0.3');
    if (lede) tl.from(lede, { y: 24, opacity: 0, duration: 0.55 }, '-=0.4');
    if (actions) tl.from(actions.children, { y: 16, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.3');
    if (trust) tl.from(trust.children, { y: 14, opacity: 0, duration: 0.45, stagger: 0.08 }, '-=0.3');
    if (visual) tl.from(visual, { y: 32, opacity: 0, scale: 0.97, duration: 1.0 }, '-=0.8');

    // Parallax on hero visual
    if (visual) {
      gsap.to(visual, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }
  });

  // Standard reveals
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: EASE,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });

  document.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
    gsap.to(group.children, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: EASE,
      stagger: 0.08,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    });
  });

  // Counters
  document.querySelectorAll('[data-counter]').forEach((el) => {
    const to = parseFloat(el.dataset.counter);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const obj = { v: 0 };

    gsap.to(obj, {
      v: to,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        el.textContent = `${prefix}${obj.v.toFixed(decimals)}${suffix}`;
      },
    });
  });

  // Section heads: gradient text shimmer on scroll-in
  document.querySelectorAll('.section__head h2, .usecases__head h2').forEach((h) => {
    gsap.from(h, {
      backgroundPosition: '200% center',
      duration: 1.2,
      ease: EASE,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });

  // Usecases carousel cards — staggered reveal + tilt on hover
  const cards = document.querySelectorAll('.uc-card');
  if (cards.length) {
    gsap.from(cards, {
      y: 40,
      opacity: 0,
      scale: 0.96,
      duration: 0.7,
      ease: EASE,
      stagger: 0.08,
      scrollTrigger: {
        trigger: cards[0].closest('.usecases'),
        start: 'top 80%',
        once: true,
      },
    });

    cards.forEach((card) => {
      const mock = card.querySelector('.uc-card__mock');
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, {
          rotationX: -y * 4,
          rotationY: x * 5,
          transformPerspective: 900,
          transformOrigin: 'center',
          duration: 0.4,
          ease: 'power2.out',
        });
        if (mock) {
          gsap.to(mock, { x: x * 10, y: y * 8, duration: 0.5, ease: 'power2.out' });
        }
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'power3.out' });
        if (mock) gsap.to(mock, { x: 0, y: 0, duration: 0.6, ease: 'power3.out' });
      });
    });
  }

  // Product cards hover lift
  document.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -6, scale: 1.015, duration: 0.35, ease: EASE });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, scale: 1, duration: 0.4, ease: EASE });
    });
  });

  // Module chip subtle lift on hover
  document.querySelectorAll('.module-chip, .module-big, .case-card, .role-card, .solution-card, .contact-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      gsap.to(el, { y: -3, duration: 0.3, ease: EASE });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { y: 0, duration: 0.35, ease: EASE });
    });
  });
}
