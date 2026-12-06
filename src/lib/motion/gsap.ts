// Point d'entrée GSAP. Navigateur uniquement : à importer depuis un <script> de fichier .astro.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Flip);
// La barre d'adresse mobile change la hauteur de fenêtre : sans ce réglage, les épinglages sautent.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Conditions pour gsap.matchMedia() : épinglage sur bureau seulement, rien si mouvement réduit. */
export const MQ = {
  desktop: '(min-width: 992px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 991.98px) and (prefers-reduced-motion: no-preference)',
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const;

let relie = false;

/** À appeler une fois par page après la création des ScrollTrigger : relie Lenis et recalcule après polices et images. */
export function wireScroll(): void {
  if (relie) return;
  relie = true;
  const lier = () => window.lenis?.on('scroll', ScrollTrigger.update);
  lier();
  window.addEventListener('lenis:ready', lier, { once: true });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  if (document.readyState !== 'complete') window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

/** Texte révélé ligne par ligne (masque) à son entrée dans l'écran. Rien en mouvement réduit. */
export function splitLines(el: Element, vars: gsap.TweenVars = {}): SplitText | null {
  if (window.matchMedia(MQ.reduced).matches) return null;
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    // Le texte reste dans la page, lisible tel quel : pas d'aria-label ajouté sur l'élément.
    aria: 'none',
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 110,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.08,
        scrollTrigger: { trigger: self.elements[0], start: 'top 88%', once: true },
        ...vars,
      }),
  });
}

export { gsap, ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin, Flip };
