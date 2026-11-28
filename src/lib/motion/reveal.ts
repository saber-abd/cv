// Apparitions au défilement sans dépendance. Styles : src/styles/motion.css.
export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Révèle [data-reveal] et [data-reveal-group] à leur entrée dans l'écran. */
export function initReveal(root: ParentNode = document): void {
  const items = root.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]');
  const montrer = (el: HTMLElement) => el.classList.add('is-revealed');
  items.forEach((el) => {
    const delai = el.dataset.revealDelay;
    if (delai) el.style.setProperty('--reveal-delay', `${delai}ms`);
    if (el.hasAttribute('data-reveal-group'))
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)));
  });
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    items.forEach(montrer);
    return;
  }
  const io = new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        montrer(e.target as HTMLElement);
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  items.forEach((el) => io.observe(el));
}
