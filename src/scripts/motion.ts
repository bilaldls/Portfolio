import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = 'expo.out';

export function initMotion() {
  const root = document.documentElement;
  // Si le filet de sécurité a déjà affiché le contenu (JS trop lent), on n'anime pas
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('rm');
  (window as any).__motionReady = true;
  headerState();
  if (reduced) return; // états finaux affichés par le CSS (classe .rm)

  // Défilement fluide, synchronisé avec ScrollTrigger
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]').forEach((a) => {
    const id = a.getAttribute('href')!.replace('/', '');
    if (location.pathname !== '/' && a.getAttribute('href')!.startsWith('/#')) return;
    a.addEventListener('click', (e) => {
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: -60, duration: 1.4 });
    });
  });

  document.fonts.ready.then(() => {
    hero();
    reveals();
    counters();
    timeline();
    contactTitle();
    ScrollTrigger.refresh();
  });
  tilt();
}

/* Header transparent sur le hero, opaque ensuite */
function headerState() {
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  if (!header) return;
  if (!hero) { header.classList.add('is-solid'); return; }
  new IntersectionObserver(([e]) => header.classList.toggle('is-solid', !e.isIntersecting), { rootMargin: '-68px 0px 0px 0px' }).observe(hero);
}

/* Moment fort n°1 : titre ligne par ligne, ciel qui apparaît */
function hero() {
  const title = document.querySelector<HTMLElement>('[data-split]');
  if (!title) return;
  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'line' });
  gsap.set(title, { visibility: 'visible' });

  const tl = gsap.timeline({ defaults: { ease: EASE } });
  if (document.querySelector('.sky')) tl.to('.sky', { opacity: 1, duration: 2.4, ease: 'power2.out' }, 0);
  if (document.querySelector('[data-hero-art]')) tl.to('[data-hero-art]', { opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.4);
  tl.from(split.lines, { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.15)
    .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.55);

  // Le texte s'efface doucement en quittant le hero
  gsap.to('.hero-copy', { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* Apparitions par lots, en cascade */
function reveals() {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.09, clearProps: 'transform' }),
  });
}

/* Moment fort n°2 : compteurs */
function counters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = '0';
    gsap.to(obj, {
      v: end, duration: 1.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => { const s = String(Math.round(obj.v)); if (el.textContent !== s) el.textContent = s; },
    });
  });
}

/* Moment fort n°3 : la timeline se dessine au fil du scroll */
function timeline() {
  const tl = document.querySelector('[data-timeline]');
  if (!tl) return;
  gsap.to('.tl-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 65%', scrub: 0.6 } });
  tl.querySelectorAll<HTMLElement>('.tl-item').forEach((item) => {
    ScrollTrigger.create({ trigger: item, start: 'top 65%', onEnter: () => item.classList.add('is-lit'), onLeaveBack: () => item.classList.remove('is-lit') });
    gsap.fromTo(item.querySelectorAll('h3, p'), { opacity: 0.25, x: 12 }, { opacity: 1, x: 0, duration: 0.8, ease: EASE, stagger: 0.06, scrollTrigger: { trigger: item, start: 'top 72%', toggleActions: 'play none none reverse' } });
  });
}

/* Titre de contact mot par mot, piloté par le scroll */
function contactTitle() {
  const h = document.querySelector<HTMLElement>('[data-split-scroll]');
  if (!h) return;
  const split = SplitText.create(h, { type: 'words' });
  gsap.from(split.words, { opacity: 0.12, y: 10, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: h, start: 'top 90%', end: 'top 62%', scrub: true } });
}

/* Profondeur au survol des cartes projet (transform seulement) */
function tilt() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const z = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3.out' });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 7); rx(-py * 7); z(-6);
    });
    card.addEventListener('pointerleave', () => { rx(0); ry(0); z(0); });
  });
}
