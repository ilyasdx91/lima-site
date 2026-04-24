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

  // Ecosystem: reveal + floating chips
  const ecoCore = document.querySelector('.ecosystem__core');
  const ecoChips = document.querySelectorAll('[data-eco-chip]');
  if (ecoCore) {
    gsap.from(ecoCore, {
      scale: 0.85,
      opacity: 0,
      duration: 1.0,
      ease: EASE,
      scrollTrigger: { trigger: ecoCore, start: 'top 85%', once: true },
    });
  }
  if (ecoChips.length) {
    gsap.from(ecoChips, {
      opacity: 0,
      y: 24,
      scale: 0.92,
      duration: 0.7,
      ease: EASE,
      stagger: 0.12,
      scrollTrigger: { trigger: ecoChips[0].closest('.ecosystem'), start: 'top 75%', once: true },
    });

    // Endless gentle floating — у каждого своя фаза и амплитуда
    ecoChips.forEach((chip, i) => {
      gsap.to(chip, {
        y: `+=${6 + (i % 3) * 3}`,
        duration: 3 + (i * 0.25),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.15,
      });
    });
  }

  // Workflow steps: stagger + numbered counter bounce
  const wfSteps = document.querySelectorAll('.wf-step');
  if (wfSteps.length) {
    gsap.from(wfSteps, {
      y: 30,
      opacity: 0,
      scale: 0.94,
      duration: 0.55,
      ease: EASE,
      stagger: 0.09,
      scrollTrigger: { trigger: wfSteps[0].closest('.workflow'), start: 'top 80%', once: true },
    });

    wfSteps.forEach((step) => {
      const num = step.querySelector('.wf-step__num');
      const ico = step.querySelector('.wf-step__ico');
      step.addEventListener('mouseenter', () => {
        if (num) gsap.to(num, { scale: 1.1, duration: 0.3, ease: EASE });
        if (ico) gsap.to(ico, { y: -4, rotate: -4, duration: 0.35, ease: EASE });
      });
      step.addEventListener('mouseleave', () => {
        if (num) gsap.to(num, { scale: 1, duration: 0.35, ease: EASE });
        if (ico) gsap.to(ico, { y: 0, rotate: 0, duration: 0.4, ease: EASE });
      });
    });
  }

  // Compare table: row-by-row reveal
  const compareRows = document.querySelectorAll('.compare__row');
  if (compareRows.length) {
    gsap.from(compareRows, {
      x: -30,
      opacity: 0,
      duration: 0.55,
      ease: EASE,
      stagger: 0.07,
      scrollTrigger: { trigger: '.compare', start: 'top 80%', once: true },
    });

    // Subtle glow pulse on hero row
    const heroRow = document.querySelector('.compare__row--hero');
    if (heroRow) {
      gsap.to(heroRow, {
        boxShadow: '0 0 0 1px rgba(77, 123, 250, 0.5), 0 0 40px rgba(77, 123, 250, 0.2)',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }

  // Pricing plans: lift reveal + featured pulse
  const plans = document.querySelectorAll('.plan');
  if (plans.length) {
    gsap.from(plans, {
      y: 50,
      opacity: 0,
      scale: 0.95,
      duration: 0.7,
      ease: EASE,
      stagger: 0.13,
      scrollTrigger: { trigger: '.pricing', start: 'top 80%', once: true },
    });

    plans.forEach((plan) => {
      const isFeatured = plan.classList.contains('plan--featured');
      plan.addEventListener('mouseenter', () => {
        gsap.to(plan, { y: isFeatured ? -14 : -6, duration: 0.35, ease: EASE });
      });
      plan.addEventListener('mouseleave', () => {
        gsap.to(plan, { y: isFeatured ? -8 : 0, duration: 0.4, ease: EASE });
      });
    });

    // Ribbon shimmer on featured
    const ribbon = document.querySelector('.plan--featured .plan__ribbon');
    if (ribbon) {
      gsap.to(ribbon, {
        backgroundPosition: '200% center',
        duration: 3,
        repeat: -1,
        ease: 'none',
      });
    }
  }

  // Client tiles: tilt on hover + ghost pulse
  const clientTiles = document.querySelectorAll('.client-tile');
  clientTiles.forEach((tile) => {
    const isGhost = tile.classList.contains('client-tile--ghost');
    tile.addEventListener('mouseenter', () => {
      gsap.to(tile, { y: -5, scale: isGhost ? 1.02 : 1.015, duration: 0.35, ease: EASE });
    });
    tile.addEventListener('mouseleave', () => {
      gsap.to(tile, { y: 0, scale: 1, duration: 0.4, ease: EASE });
    });
  });
}
