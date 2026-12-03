// Shared handle to the Lenis smooth-scroll instance so modals can pause it and links can glide to anchors.
let instance = null;
export const setLenis = (l) => { instance = l; };
export const getLenis = () => instance;

export function lockScroll(lock) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('is-locked', lock);
  if (instance) (lock ? instance.stop() : instance.start());
}

export function scrollToTop(immediate = true) {
  if (typeof window === 'undefined') return;
  // `force` so it also works while Lenis is stopped (e.g. the mobile menu was open during navigation).
  if (instance) { instance.start(); instance.scrollTo(0, { immediate, force: true }); }
  window.scrollTo(0, 0);
}

export function scrollToId(id, offset = -110) {
  const el = typeof document !== 'undefined' && document.getElementById(id);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset, duration: 1.2 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
