import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Try to load SplitText (available in gsap 3.12+)
let SplitText = null;
try {
  // eslint-disable-next-line
  const mod = require('gsap/SplitText');
  SplitText = mod.SplitText;
  gsap.registerPlugin(SplitText);
} catch (e) {
  SplitText = null;
}

const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Manual character split fallback
function splitToChars(element) {
  if (SplitText) {
    try {
      const st = new SplitText(element, { type: 'chars,words' });
      return { chars: st.chars, revert: () => st.revert() };
    } catch (e) { /* fall through */ }
  }
  const text = element.textContent;
  element.innerHTML = [...text]
    .map(ch => `<span class="split-char" style="display:inline-block">${ch === ' ' ? '&nbsp;' : ch}</span>`)
    .join('');
  return { chars: [...element.querySelectorAll('.split-char')], revert: () => { element.textContent = text; } };
}

/* ─── Header ─────────────────────────────────────────────────── */
export function initHeaderAnimation(headerEl) {
  if (!headerEl) return () => {};

  const handleScroll = () => {
    if (window.scrollY > 60) {
      headerEl.classList.add('header--scrolled');
    } else {
      headerEl.classList.remove('header--scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  if (!prefersReduced()) {
    const logo  = headerEl.querySelector('.header__icon');
    const right = headerEl.querySelector('.header__right');
    const children = right ? [...right.children] : [];

    gsap.fromTo(logo,
      { opacity: 0, y: -18 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 }
    );
    gsap.fromTo(children,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1, delay: 0.2 }
    );
  }

  return () => window.removeEventListener('scroll', handleScroll);
}

/* ─── Banner ─────────────────────────────────────────────────── */
export function initBannerAnimation(bannerEl) {
  if (!bannerEl || prefersReduced()) return () => {};

  const infoBox = bannerEl.querySelector('.banner__info');
  const h1      = bannerEl.querySelector('h1');
  const h5      = bannerEl.querySelector('h5');
  const buttons = bannerEl.querySelectorAll('button');

  const tl = gsap.timeline({ delay: 0.2 });

  // Info box entrance
  if (infoBox) {
    tl.fromTo(infoBox,
      { opacity: 0, y: 55 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
    );
  }

  // Headline character reveal
  if (h1) {
    const split = splitToChars(h1);
    tl.fromTo(split.chars,
      { opacity: 0, y: 45, rotateX: -35 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.65, ease: 'back.out(1.4)', stagger: 0.022 },
      '-=0.5'
    );
  }

  if (h5) {
    tl.fromTo(h5,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.2'
    );
  }

  // Magnetic buttons
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.28, y: y * 0.28, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.35)' });
    });
  });

  return () => { tl.kill(); gsap.killTweensOf(buttons); };
}

/* ─── Cards ──────────────────────────────────────────────────── */
export function initCardAnimations(containerEl) {
  if (!containerEl || prefersReduced()) return () => {};

  const sections = containerEl.querySelectorAll('.home__section');
  const triggers = [];

  sections.forEach((section) => {
    const cards = section.querySelectorAll('.card');

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 82%',
      onEnter: () => {
        gsap.fromTo(cards,
          { opacity: 0, y: 65 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.13 }
        );
      },
    });
    triggers.push(st);

    // 3D tilt + image zoom on desktop
    if (window.innerWidth > 812) {
      cards.forEach(card => {
        const img = card.querySelector('img');
        card.style.transformStyle = 'preserve-3d';

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 14, rotateX: -y * 14,
            duration: 0.35, ease: 'power2.out',
            transformPerspective: 1000,
          });
          if (img) gsap.to(img, { scale: 1.08, duration: 0.4, ease: 'power2.out' });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.55, ease: 'elastic.out(1, 0.35)' });
          if (img) gsap.to(img, { scale: 1, duration: 0.4, ease: 'power2.out' });
        });
      });
    }
  });

  // Section title word reveals
  const titles = containerEl.querySelectorAll('.home__sectionTitle');
  titles.forEach(title => {
    const words = title.textContent.split(' ');
    title.innerHTML = words
      .map(w => `<span class="word-wrap" style="display:inline-block;overflow:hidden;margin-right:0.28em">
        <span class="word-inner" style="display:inline-block">${w}</span></span>`)
      .join('');
    const inners = title.querySelectorAll('.word-inner');

    const st = ScrollTrigger.create({
      trigger: title,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(inners,
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1 }
        );
      },
    });
    triggers.push(st);
  });

  return () => triggers.forEach(t => t.kill());
}

/* ─── Search Page ────────────────────────────────────────────── */
export function initSearchPageAnimation(containerEl) {
  if (!containerEl || prefersReduced()) return () => {};

  const triggers = [];

  // Count-up "63 stays"
  const staysEl = containerEl.querySelector('.searchPage__stayCount');
  if (staysEl) {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 63, duration: 1.5, ease: 'power2.out',
      onUpdate() { staysEl.textContent = Math.round(obj.val) + ' stays'; },
      delay: 0.3,
    });
  }

  // Filter buttons stagger
  const buttons = containerEl.querySelectorAll('.searchPage__info .MuiButton-root, .searchPage__info button');
  gsap.fromTo(buttons,
    { opacity: 0, y: -18 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08, delay: 0.15 }
  );

  // Results stagger slide-in
  const results = containerEl.querySelectorAll('.searchResult');
  const st = ScrollTrigger.create({
    trigger: containerEl,
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(results,
        { opacity: 0, x: -65 },
        { opacity: 1, x: 0, duration: 0.65, ease: 'power3.out', stagger: 0.14 }
      );
    },
  });
  triggers.push(st);

  // Heart icon elastic hover
  containerEl.querySelectorAll('.searchResult__heart').forEach(heart => {
    heart.addEventListener('mouseenter', () => {
      gsap.to(heart, { scale: 1.45, duration: 0.28, ease: 'back.out(2)' });
    });
    heart.addEventListener('mouseleave', () => {
      gsap.to(heart, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
  });

  // Image zoom on result hover
  containerEl.querySelectorAll('.searchResult').forEach(result => {
    const img = result.querySelector('.searchResult__imgWrap img');
    if (!img) return;
    result.addEventListener('mouseenter', () => gsap.to(img, { scale: 1.07, duration: 0.4, ease: 'power2.out' }));
    result.addEventListener('mouseleave', () => gsap.to(img, { scale: 1, duration: 0.4, ease: 'power2.out' }));
  });

  return () => triggers.forEach(t => t.kill());
}

/* ─── Footer ─────────────────────────────────────────────────── */
export function initFooterAnimation(footerEl) {
  if (!footerEl || prefersReduced()) return () => {};

  const st = ScrollTrigger.create({
    trigger: footerEl,
    start: 'top 92%',
    onEnter: () => {
      gsap.fromTo(footerEl,
        { opacity: 0, y: 38 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }
      );
    },
  });

  return () => st.kill();
}
