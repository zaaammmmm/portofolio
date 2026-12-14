import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenisRef: Lenis | null = null;
const root = document.documentElement;
const reduced = () =>
  root.classList.contains('reduce-motion') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends HTMLElement = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  ctx.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(sel: string, ctx: ParentNode = document) =>
  Array.from(ctx.querySelectorAll<T>(sel));

/* ------------------------------------------------------------------ */
/* Navbar: sliding active pill (Motion spring)                         */
/* ------------------------------------------------------------------ */
let activeLink: HTMLElement | null = null;
let indicatorReady = false;

export function setNavIndicator(link: HTMLElement | null, instant = false) {
  const el = document.getElementById('nav-indicator');
  if (!el) return;
  activeLink = link;
  if (!link) {
    el.style.opacity = '0';
    return;
  }
  const nav = link.parentElement;
  if (nav && nav.scrollWidth > nav.clientWidth + 2) {
    nav.scrollTo({
      left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2,
      behavior: instant || reduced() ? 'auto' : 'smooth',
    });
  }
  const left = `${link.offsetLeft}px`;
  const width = `${link.offsetWidth}px`;
  el.style.top = `${link.offsetTop}px`;
  el.style.height = `${link.offsetHeight}px`;
  if (instant || !indicatorReady || reduced()) {
    el.style.left = left;
    el.style.width = width;
    el.style.opacity = '1';
    indicatorReady = true;
    return;
  }
  gsap.to(el, { left, width, duration: 0.32, ease: 'power3.out', overwrite: 'auto' });
}

window.addEventListener('resize', () => activeLink && setNavIndicator(activeLink, true), { passive: true });

/* ------------------------------------------------------------------ */
/* Hero: masked word reveal + outlined "o" spin                         */
/* ------------------------------------------------------------------ */
function prepareHero() {
  // Initial Hero entrance uses native Frame-0 CSS keyframes in Slide01Hero.astro;
  // GSAP handles continuous scroll parallax ([data-hero-parallax]) cleanly on children/parents.
  $$('[data-hero-item], [data-hero-word], [data-hero-o]').forEach((el) => el.classList.add('is-revealed'));
  return null;
}

/* ------------------------------------------------------------------ */
/* Page-to-page curtain                                                */
/* ------------------------------------------------------------------ */
let navigating = false;

export function navigateWithCurtain(url: string) {
  if (navigating) return;
  navigating = true;
  if (reduced()) {
    window.location.href = url;
    return;
  }
  const reverse =
    url.indexOf('from=contact') !== -1 ||
    (window.location.pathname.includes('/contact') && !url.includes('/contact'));
  try {
    sessionStorage.setItem('azt-curtain', '1');
    sessionStorage.setItem('azt-curtain-dir', reverse ? 'down' : 'up');
  } catch {
    /* ignore */
  }
  const layers = $$('#page-curtain .pc-layer');
  gsap.fromTo(
    layers,
    { clipPath: reverse ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.75,
      stagger: 0.1,
      ease: 'expo.inOut',
      onComplete: () => {
        window.location.href = url;
      },
    }
  );
}

function curtainReveal() {
  const layers = $$('#page-curtain .pc-layer');
  let dir = 'up';
  try {
    dir = sessionStorage.getItem('azt-curtain-dir') || 'up';
    sessionStorage.removeItem('azt-curtain-dir');
  } catch {
    /* ignore */
  }
  const exitClip = dir === 'down' ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)';
  gsap.set(layers, { clipPath: 'inset(0% 0% 0% 0%)' });
  root.classList.remove('curtain-cover');
  const tl = gsap.timeline({ delay: 0.15 });
  tl.to(layers, {
    clipPath: exitClip,
    duration: 0.95,
    stagger: { each: 0.1, from: 'end' },
    ease: 'expo.inOut',
    onComplete: () => gsap.set(layers, { clipPath: 'inset(100% 0% 0% 0%)' }),
  });
  return tl;
}

function initPageTransitions() {
  (window as unknown as { __aztNavigate?: (url: string) => void }).__aztNavigate = navigateWithCurtain;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    e.preventDefault();
    navigateWithCurtain(url.pathname + url.search + url.hash);
  });

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    navigating = false;
    gsap.set($$('#page-curtain .pc-layer'), { clipPath: 'inset(100% 0% 0% 0%)' });
  });
}

function subpageIn() {
  const main = $('main');
  if (!main) return null;
  let targets = Array.from(main.children) as HTMLElement[];
  if (targets.length === 1) targets = Array.from(targets[0].children) as HTMLElement[];
  return gsap.from(targets, {
    opacity: 0,
    y: 48,
    scale: 0.985,
    duration: 1,
    stagger: 0.12,
    ease: 'expo.out',
    clearProps: 'opacity,transform',
    paused: true,
  });
}

/* ------------------------------------------------------------------ */
/* Sections: keep backgrounds full-bleed; subtly scale content only     */
/* ------------------------------------------------------------------ */
function initSectionTransitions() {
  const sections = gsap.utils.toArray<HTMLElement>('main section.band-section');
  const mm = gsap.matchMedia();

  // Animate only inner content subtly, never clip/shrink section backgrounds
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    sections.forEach((sec, i) => {
      if (i === 0 || sec.id === 'proyek-unggulan') return;
      const inner = $('.band-inner', sec);
      if (!inner) return;
      gsap.fromTo(
        inner,
        { scale: 0.965, y: 20 },
        {
          scale: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top 92%',
            end: 'top 35%',
            scrub: 0.5,
          },
        }
      );
    });
  });
}

/* ------------------------------------------------------------------ */
/* Featured projects: pinned horizontal showcase (desktop)             */
/* ------------------------------------------------------------------ */
function initHorizontalShowcase() {
  const section = document.getElementById('proyek-unggulan');
  const track = section ? $('[data-stagger]', section) : null;
  if (!section || !track) return;

  gsap
    .matchMedia()
    .add('(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)', () => {
      // Cards become a single row, so measure the section height in that layout
      track.classList.add('is-hscroll');
      if (section.offsetHeight > window.innerHeight + 40) {
        track.classList.remove('is-hscroll');
        return;
      }
      $$('img', track).forEach((img) => (img.loading = 'eager'));

      const bar = document.createElement('div');
      bar.setAttribute('aria-hidden', 'true');
      bar.className =
        'pointer-events-none absolute z-20 left-1/2 -translate-x-1/2 bottom-8 w-56 h-1 rounded-full bg-white/20 overflow-hidden';
      bar.innerHTML = '<div class="h-full w-full origin-left rounded-full bg-[#E9C42D]" style="transform:scaleX(0)"></div>';
      section.appendChild(bar);
      const fill = bar.firstElementChild as HTMLElement;

      const dist = () => {
        const x = Number(gsap.getProperty(track, 'x')) || 0;
        const left = track.getBoundingClientRect().left - x;
        return Math.max(0, track.scrollWidth - (window.innerWidth - left - 48));
      };

      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${dist() * 1.15 + window.innerHeight * 0.2}`,
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            fill.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      // Keyboard users: focusing an off-screen card scrolls the pin to it
      track.addEventListener('focusin', (e) => {
        const card = Array.from(track.children).find((c) => c.contains(e.target as Node)) as HTMLElement | undefined;
        const st = tween.scrollTrigger;
        const total = dist();
        if (!card || !st || !total) return;
        const offset = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
        const progress = Math.min(1, Math.max(0, (offset - 24) / total));
        const y = st.start + progress * (st.end - st.start);
        if (lenisRef) lenisRef.scrollTo(y, { duration: 0.9 });
        else window.scrollTo({ top: y });
      });

      Array.from(track.children).forEach((card) => {
        const img = $('img', card as HTMLElement);
        if (!img) return;
        gsap.fromTo(
          img,
          { xPercent: -7, scale: 1.18 },
          {
            xPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left 95%',
              end: 'right 5%',
              scrub: true,
            },
          }
        );
      });

      return () => {
        track.classList.remove('is-hscroll');
        bar.remove();
      };
    });
}

/* ------------------------------------------------------------------ */
/* Headings: masked line reveal                                         */
/* ------------------------------------------------------------------ */
function initHeadings() {
  document.fonts.ready.then(() => {
    $$('main h2').forEach((h) => {
      if (h.closest('#portal')) return;
      SplitText.create(h, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          if (h.dataset.done) return;
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.12,
            onComplete: () => {
              h.dataset.done = '1';
            },
            scrollTrigger: { trigger: h, start: 'top 90%', once: true },
          });
        },
      });
    });
    ScrollTrigger.refresh();
  });
}

/* ------------------------------------------------------------------ */
/* Dialogs: Motion spring in/out, project modal grows from its card    */
/* ------------------------------------------------------------------ */
let lastProjectTrigger: HTMLElement | null = null;

function playDialogIn(dlg: HTMLDialogElement) {
  if (reduced()) return;
  dlg.style.cssText = '';
  const trigger = dlg.id === 'project-modal' ? lastProjectTrigger : null;
  lastProjectTrigger = null;

  if (trigger && trigger.isConnected) {
    const from = trigger.getBoundingClientRect();
    const to = dlg.getBoundingClientRect();
    if (from.width > 0 && from.bottom > 0 && from.top < window.innerHeight) {
      const s = Math.min(1, Math.max(0.3, from.width / to.width));
      gsap.fromTo(
        dlg,
        {
          x: from.left + from.width / 2 - (to.left + to.width / 2),
          y: from.top + from.height / 2 - (to.top + to.height / 2),
          scale: s,
          opacity: 0,
        },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.36, ease: 'power3.out', clearProps: 'x,y,scale' }
      );
      const items = $$('#pm-highlights li, #pm-tech > *, #pm-meta-row > *', dlg);
      if (items.length) {
        gsap.fromTo(items, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.03, delay: 0.14, ease: 'power2.out' });
      }
      return;
    }
  }
  gsap.fromTo(dlg, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out', clearProps: 'y,scale' });
}

function initDialogs() {
  document.addEventListener(
    'click',
    (e) => {
      lastProjectTrigger = ((e.target as Element | null)?.closest?.('[data-open-project]') as HTMLElement) || null;
    },
    true
  );

  $$<HTMLDialogElement>('dialog').forEach((dlg) => {
    const nativeShow = dlg.showModal.bind(dlg);
    const nativeClose = dlg.close.bind(dlg);
    let closing = false;
    let token = 0;

    dlg.showModal = () => {
      token++;
      closing = false;
      lenisRef?.stop();
      nativeShow();
      playDialogIn(dlg);
    };

    dlg.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) lenisRef?.start();
    });

    dlg.close = (returnValue?: string) => {
      if (!dlg.open || closing) return;
      if ($$<HTMLDialogElement>('dialog[open]').every((d) => d === dlg)) lenisRef?.start();
      if (reduced()) {
        nativeClose(returnValue);
        return;
      }
      closing = true;
      const mine = ++token;
      gsap.to(dlg, {
        opacity: 0,
        y: 14,
        scale: 0.97,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          if (mine !== token) return;
          dlg.style.cssText = '';
          closing = false;
          nativeClose(returnValue);
        },
      });
    };

    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      dlg.close();
    });

    if (!finePointer() && dlg.classList.contains('deck-dialog')) {
      addSheetHandle(dlg, () => {
        if (closing) return;
        closing = true;
        const mine = ++token;
        gsap.to(dlg, {
          y: window.innerHeight,
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => {
            if (mine !== token) return;
            dlg.style.cssText = '';
            closing = false;
            nativeClose();
          },
        });
      });
    }
  });
}

/* ------------------------------------------------------------------ */
/* Pointer micro-interactions: magnetic buttons, card tilt, cursor     */
/* ------------------------------------------------------------------ */
function initMagnetic() {
  const selector = [
    'a[href="#tentang"][aria-label]',
    '[data-open-archive]',
    '[data-cmd-trigger]',
    'header a[href="/resume"]',
    '#portal a[href="/contact"]',
    '#copy-email-btn',
  ].join(',');
  $$(selector).forEach((el) => {
    let cx = 0;
    let cy = 0;
    el.addEventListener('pointerenter', () => {
      const r = el.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
    });
    el.addEventListener('pointermove', (e) => {
      gsap.to(el, { x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: 'back.out(1.7)', overwrite: 'auto' });
    });
  });
}

function initTilt() {
  $$('.slide-card-interactive').forEach((card) => {
    gsap.set(card, { transformPerspective: 900 });
    card.style.transition = 'box-shadow 180ms var(--ease-out)';
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
      ry(((e.clientX - r.left) / r.width - 0.5) * 8);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
    });
    card.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
    });
    card.addEventListener('pointerdown', () => gsap.to(card, { scale: 0.985, duration: 0.15, overwrite: 'auto' }));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) =>
      card.addEventListener(t, () => gsap.to(card, { scale: 1, duration: 0.3, ease: 'power3.out', overwrite: 'auto' }))
    );
  });
}

function initCursor() {
  const dot = document.createElement('div');
  dot.setAttribute('aria-hidden', 'true');
  dot.className = 'no-print fixed top-0 left-0 z-[120] pointer-events-none rounded-full bg-white mix-blend-difference grid place-items-center';
  Object.assign(dot.style, { width: '14px', height: '14px', opacity: '0' });
  document.body.appendChild(dot);
  gsap.set(dot, { xPercent: -50, yPercent: -50 });
  const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
  window.addEventListener(
    'pointermove',
    (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      if (dot.style.opacity === '0') gsap.to(dot, { opacity: 1, duration: 0.3 });
    },
    { passive: true }
  );
  // default = small solid dot, interactive = hollow ring (keeps text readable)
  dot.style.borderStyle = 'solid';
  dot.style.borderColor = '#FFFFFF';
  dot.style.borderWidth = '0px';
  const setState = (size: number, kind: 'dot' | 'ring') => {
    gsap.to(dot, {
      width: size,
      height: size,
      backgroundColor: kind === 'ring' ? 'rgba(255,255,255,0)' : '#FFFFFF',
      borderWidth: kind === 'ring' ? 1.5 : 0,
      duration: 0.4,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };
  document.addEventListener('pointerover', (e) => {
    const t = e.target as Element;
    if (t.closest('a, button, input, [role="button"], [data-open-project]')) setState(44, 'ring');
    else setState(14, 'dot');
  });
  document.documentElement.addEventListener('mouseleave', () => gsap.to(dot, { opacity: 0, duration: 0.2 }));
}

/* ------------------------------------------------------------------ */
/* Nav text-roll (Motion hover), reading focus, count-up, back-to-top   */
/* ------------------------------------------------------------------ */
function initNavRoll() {
  $$('[data-nav-link]').forEach((link) => {
    const text = link.textContent?.trim();
    if (!text) return;
    link.textContent = '';
    const wrap = document.createElement('span');
    wrap.className = 'relative inline-block overflow-hidden align-bottom';
    const a = document.createElement('span');
    a.className = 'block';
    a.textContent = text;
    const b = document.createElement('span');
    b.className = 'absolute left-0 top-full block';
    b.setAttribute('aria-hidden', 'true');
    b.textContent = text;
    wrap.append(a, b);
    link.appendChild(wrap);
    link.addEventListener('mouseenter', () => {
      gsap.to([a, b], { y: '-100%', duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
    });
    link.addEventListener('mouseleave', () => {
      gsap.to([a, b], { y: '0%', duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
    });
  });
}

function initReadingFocus() {
  document.fonts.ready.then(() => {
    $$('#tentang p:not([class])').forEach((p) => {
      SplitText.create(p, {
        type: 'words',
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: p, start: 'top 85%', end: 'bottom 55%', scrub: true },
            }
          );
        },
      });
    });
    ScrollTrigger.refresh();
  });
}

function initCountUp() {
  $$('[data-count]').forEach((el) => {
    const to = Number(el.dataset.count);
    if (!Number.isFinite(to)) return;
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 98%',
      once: true,
      onEnter: () => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      },
    });
  });
}

function initBackToTop() {
  if (!document.getElementById('cover')) return;
  const C = 131.95;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Kembali ke atas');
  btn.className =
    'no-print fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 sm:bottom-7 sm:right-7 z-40 size-12 grid place-items-center rounded-full bg-[#FBF9F1]/90 backdrop-blur-md border border-slate-900/12 shadow-[0_14px_34px_-8px_rgba(15,23,42,0.28)] text-[#0F172A] pointer-events-none focus-visible:outline-2 focus-visible:outline-[#1E6FA8]';
  btn.innerHTML =
    `<svg class="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="rgba(15,23,42,.12)" stroke-width="2"/><circle data-ring cx="24" cy="24" r="21" fill="none" stroke="#E9C42D" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>` +
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btn);
  const ring = btn.querySelector<SVGCircleElement>('[data-ring]')!;
  gsap.set(btn, { scale: 0.4, opacity: 0 });
  let shown = false;
  ScrollTrigger.create({
    trigger: document.body,
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      ring.style.strokeDashoffset = String(C * (1 - self.progress));
      const show = self.scroll() > window.innerHeight * 0.7;
      if (show === shown) return;
      shown = show;
      btn.style.pointerEvents = show ? 'auto' : 'none';
      gsap.to(btn, { scale: show ? 1 : 0.4, opacity: show ? 1 : 0, duration: 0.5, ease: show ? 'back.out(2)' : 'power3.in', overwrite: 'auto' });
    },
  });
  btn.addEventListener('click', () => {
    if (lenisRef) lenisRef.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ------------------------------------------------------------------ */
/* Mobile: swipe carousel, touch press feedback, sheet dismiss          */
/* ------------------------------------------------------------------ */
function initMobileCarousel() {
  const section = document.getElementById('proyek-unggulan');
  const track = section ? $('[data-stagger]', section) : null;
  if (!section || !track) return;

  gsap.matchMedia().add('(max-width: 1023px)', () => {
    track.classList.add('is-snap');
    $$('img', track).forEach((img) => (img.loading = 'eager'));
    const cards = Array.from(track.children) as HTMLElement[];

    const dots = document.createElement('div');
    dots.className = 'mt-3 flex items-center justify-center gap-2';
    const items = cards.map((card, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Proyek ${i + 1}`);
      dot.className = 'h-1.5 w-1.5 rounded-full bg-white/35';
      dot.addEventListener('click', () =>
        track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
      );
      dots.appendChild(dot);
      return dot;
    });
    track.after(dots);

    let active = -1;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      cards.forEach((card, i) => {
        const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
        gsap.set(card, { scale: 1 - Math.min(d / card.offsetWidth, 1) * 0.06 });
      });
      if (best === active) return;
      active = best;
      items.forEach((dot, i) => {
        const on = i === best;
        dot.style.backgroundColor = on ? '#E9C42D' : 'rgba(255,255,255,0.35)';
        gsap.to(dot, { width: on ? 22 : 6, duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => {
      track.removeEventListener('scroll', onScroll);
      track.classList.remove('is-snap');
      dots.remove();
      gsap.set(cards, { clearProps: 'scale' });
    };
  });
}

function initTouchPress() {
  $$('.slide-card-interactive').forEach((card) => {
    card.addEventListener('pointerdown', () => gsap.to(card, { scale: 0.975, duration: 0.15, overwrite: 'auto' }));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) =>
      card.addEventListener(t, () => gsap.to(card, { scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' }))
    );
  });
}

function addSheetHandle(dlg: HTMLDialogElement, dismiss: () => void) {
  const handle = document.createElement('div');
  handle.setAttribute('aria-hidden', 'true');
  handle.className = 'absolute left-1/2 top-0 z-10 h-9 w-28 -translate-x-1/2 touch-none';
  handle.innerHTML = '<span class="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-slate-400/60"></span>';
  dlg.prepend(handle);
  let startY = 0;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;
  handle.addEventListener('pointerdown', (e) => {
    startY = lastY = e.clientY;
    lastT = e.timeStamp;
    velocity = 0;
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    const dy = Math.max(0, e.clientY - startY);
    velocity = (e.clientY - lastY) / Math.max(1, e.timeStamp - lastT);
    lastY = e.clientY;
    lastT = e.timeStamp;
    gsap.set(dlg, { y: dy });
  });
  const release = (e: PointerEvent) => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    handle.releasePointerCapture(e.pointerId);
    const dy = e.clientY - startY;
    if (dy > 110 || velocity > 0.6) dismiss();
    else gsap.to(dlg, { y: 0, duration: 0.3, ease: 'power3.out' });
  };
  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);
}

function initTouchExtras() {
  const trigger = $('[data-cmd-trigger]');
  if (trigger && !trigger.querySelector('svg')) {
    trigger.textContent = '';
    trigger.innerHTML =
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  }
}

function initMouseParallax() {
  if (reduced() || !finePointer()) return;

  type MouseLayer = {
    mx: number;
    my: number;
    mr: number;
    xTo: gsap.QuickToFunc;
    yTo: gsap.QuickToFunc;
    rTo: gsap.QuickToFunc | null;
  };
  type SectionGroup = {
    visible: boolean;
    layers: MouseLayer[];
    reset: () => void;
  };

  const groups = new Map<Element, SectionGroup>();
  $$('main section').forEach((sec) => {
    const els = $$('[data-hero-mouse]', sec);
    if (!els.length) return;
    const layers: MouseLayer[] = els.map((el) => {
      const mx = Number(el.dataset.heroMouse || '0');
      const my = Number(el.dataset.heroMouseY || '0');
      const mr = Number(el.dataset.heroMouseRot || '0');
      if (mr) gsap.set(el, { transformOrigin: 'center bottom' });
      return {
        mx,
        my,
        mr,
        xTo: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
        yTo: gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' }),
        rTo: mr ? gsap.quickTo(el, 'rotation', { duration: 0.85, ease: 'power3.out' }) : null,
      };
    });
    const reset = () => {
      layers.forEach((l) => {
        l.xTo(0);
        l.yTo(0);
        l.rTo?.(0);
      });
    };
    groups.set(sec, { visible: sec.id === 'cover', layers, reset });
  });
  if (!groups.size) return;

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const g = groups.get(entry.target);
          if (!g) return;
          g.visible = entry.isIntersecting;
          if (!g.visible) g.reset();
        });
      },
      { threshold: 0.05 }
    );
    groups.forEach((_g, sec) => io.observe(sec));
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (reduced() || (e.pointerType && e.pointerType !== 'mouse')) return;
      const nx = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2));
      groups.forEach((g) => {
        if (!g.visible) return;
        g.layers.forEach((l) => {
          l.xTo(nx * l.mx);
          l.yTo(ny * l.my);
          l.rTo?.(nx * l.mr);
        });
      });
    },
    { passive: true }
  );

  document.documentElement.addEventListener('mouseleave', () => groups.forEach((g) => g.reset()));
}

/* ------------------------------------------------------------------ */
/* Entry point                                                          */
/* ------------------------------------------------------------------ */
const idle = (fn: () => void) =>
  'requestIdleCallback' in window ? window.requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 300);

export function initCinematic(lenis: Lenis | null) {
  lenisRef = lenis;
  const isIndex = !!document.getElementById('cover');
  const hero = isIndex ? prepareHero() : null;
  const sub = isIndex ? null : subpageIn();

  // Critical path: navigation, dialogs, and mobile carousel
  initPageTransitions();
  initDialogs();
  if (isIndex) {
    initMobileCarousel();
    initHorizontalShowcase();
    initSectionTransitions();
  }

  if (root.classList.contains('curtain-cover')) {
    const t = curtainReveal();
    t.add(() => {
      hero?.play();
      sub?.play();
    }, '-=0.5');
  } else {
    hero?.play();
    sub?.play();
  }

  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  // Decorative polish runs when the main thread is idle (keeps first paint and TBT low)
  idle(() => {
    if (!finePointer()) {
      initTouchPress();
      initTouchExtras();
    } else {
      if (isIndex) initMouseParallax();
      initNavRoll();
      initMagnetic();
      initTilt();
      initCursor();
    }
    initHeadings();
    initCountUp();
    initBackToTop();
    if (isIndex) initReadingFocus();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
}
