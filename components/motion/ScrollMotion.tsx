'use client';

import { useEffect } from 'react';

/** Gives the browser a turn between two pieces of work */
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

const LIVE = '(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 540px)';

/**
 * Drives every scroll-linked scene of the page it is placed on. The sections themselves stay
 * server-rendered: this component only looks for these markers.
 *   .scene-hero      opening scene: the logo opens onto a real system
 *   [data-scrub]     sets --p from 0 to 1 while the element crosses the screen (see globals.css)
 *   [data-stack]     panel that steps back when the next one slides over it
 *   [data-parallax]  image that moves slightly slower than the page
 *   .spot            light that follows the pointer
 * GSAP is loaded after the page is interactive, so it never delays the first paint.
 * and set up in small steps, so a slow phone can still react to a tap in between.
 */
export default function ScrollMotion() {
  useEffect(() => {
    let revert = () => {};
    let cancelled = false;

    const start = async () => {
      try {
        const { gsap } = await import('gsap');
        await breathe();
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        await breathe();
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();
        mm.add(LIVE, () => {
          const cleanHero = hero(gsap);

          gsap.utils.toArray<HTMLElement>('[data-scrub]').forEach((el) => {
            gsap.fromTo(el, { '--p': 0 }, {
              '--p': 1,
              ease: 'none',
              scrollTrigger: { trigger: el, start: el.dataset.start ?? 'top 75%', end: el.dataset.end ?? 'bottom 65%', scrub: 0.5 },
            });
          });

          gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
            gsap.fromTo(el, { yPercent: 6 }, {
              yPercent: -6,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            });
          });
          return cleanHero;
        });

        mm.add(`${LIVE} and (min-width: 1024px)`, () => {
          const panels = gsap.utils.toArray<HTMLElement>('[data-stack]');
          panels.slice(0, -1).forEach((panel, i) => {
            gsap.to(panel.firstElementChild, {
              scale: 0.93,
              ease: 'none',
              scrollTrigger: { trigger: panels[i + 1], start: 'top bottom', end: 'top 110px', scrub: true },
            });
          });
        });
        revert = () => mm.revert();
      } catch {
        // Library unreachable: fall back to the static layout instead of leaving scenes half-open
        document.documentElement.classList.add('no-fx');
      }
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(start, { timeout: 700 })
      : window.setTimeout(start, 200);

    const onMove = (e: PointerEvent) => {
      const spot = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (!spot) return;
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle as number);
      document.removeEventListener('pointermove', onMove);
      revert();
    };
  }, []);

  return null;
}

function hero(gsap: typeof import('gsap').gsap) {
  const scene = document.querySelector<HTMLElement>('.scene-hero');
  if (!scene) return;
  const q = gsap.utils.selector(scene);
  const [light] = q('.stage-light') as HTMLElement[];
  const [anchor] = q('.hero-anchor') as HTMLElement[];
  const [stage] = q('.stage') as HTMLElement[];

  // The opening starts exactly at the centre of the emblem
  const centre = () => {
    const a = anchor.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    return { x: a.left - s.left + a.width / 2, y: a.top - s.top + a.height / 2 };
  };
  const place = () => {
    const c = centre();
    light.style.setProperty('--cx', `${c.x}px`);
    light.style.setProperty('--cy', `${c.y}px`);
  };
  place();
  const reach = () => {
    const c = centre();
    return Math.max(c.x, stage.clientWidth - c.x) + Math.max(c.y, stage.clientHeight - c.y);
  };

  // Once assembled (or as soon as we scroll), 40 tiles become one image: much lighter to zoom
  const [emblem] = q('.emblem') as HTMLElement[];
  const settle = () => emblem.classList.add('is-whole');
  q('.emblem-solid')[0]?.addEventListener('animationend', settle, { once: true });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: place,
      onUpdate: (self) => { if (self.progress > 0.1) settle(); },
    },
  });
  // 1. The scattered notes are pulled into the emblem
  tl.to(q('.scrap'), {
    x: (_, el: HTMLElement) => anchor.offsetWidth / 2 - el.offsetLeft - el.offsetWidth / 2,
    y: (_, el: HTMLElement) => anchor.offsetHeight / 2 - el.offsetTop - el.offsetHeight / 2,
    scale: 0,
    rotation: (i: number) => (i % 2 ? 80 : -80),
    duration: 0.26,
    stagger: 0.03,
    ease: 'power2.in',
  }, 0.02)
    .to(q('.hero-text'), { y: -70, autoAlpha: 0, duration: 0.24 }, 0.17)
    // 2. We go through the emblem, and the light comes in
    .to(q('.hero-emblem'), { scale: 7, duration: 0.45, ease: 'power2.in' }, 0.26)
    .to(q('.hero-emblem'), { autoAlpha: 0, duration: 0.16 }, 0.5)
    .fromTo(light, { '--d': '0px' }, { '--d': () => `${reach()}px`, duration: 0.5, ease: 'power2.in' }, 0.3)
    // 3. The system settles in place
    .from(q('.reveal-title'), { y: 50, autoAlpha: 0, duration: 0.18 }, 0.68)
    .from(q('.reveal-screen'), { scale: 1.3, y: 60, duration: 0.5, ease: 'power1.out' }, 0.4)
    .from(q('.reveal-phone'), { yPercent: 45, autoAlpha: 0, duration: 0.24, ease: 'power2.out' }, 0.7)
    .to({}, { duration: 0.06 });

  // The emblem and the notes lean slightly towards the pointer
  if (!matchMedia('(hover: hover)').matches) return;
  const layers = (q('[data-depth]') as HTMLElement[]).map((el) => ({
    depth: Number(el.dataset.depth),
    x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
    y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
  }));
  const onMove = (e: PointerEvent) => {
    const dx = e.clientX / innerWidth - 0.5;
    const dy = e.clientY / innerHeight - 0.5;
    layers.forEach((l) => { l.x(dx * l.depth); l.y(dy * l.depth); });
  };
  scene.addEventListener('pointermove', onMove, { passive: true });
  return () => scene.removeEventListener('pointermove', onMove);
}
