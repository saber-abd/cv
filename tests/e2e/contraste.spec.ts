import { test, expect } from '@playwright/test';

// Contraste minimal WCAG AA : 4,5 pour le texte courant, 3 pour le grand texte (24 px, ou 18,66 px gras).
for (const theme of ['light', 'dark']) {
  test(`textes lisibles, thème ${theme}`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('cv-theme', t), theme);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const chemin of ['fr/', 'fr/projets/', 'fr/projets/java-rmi/', 'fr/projets/infra-securisee/', 'fr/projets/plateforme-reservation/', 'fr/en-bref/', 'fr/nexistepas/']) {
      await page.goto(chemin);
      const faibles = await page.evaluate(() => {
        const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
        const rgba = (c: string) => {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillStyle = c;
          ctx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
          return [r, g, b, a / 255];
        };
        const lum = (c: number[]) => {
          const [r, g, b] = c.slice(0, 3).map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const sur = (h: number[], b: number[]) => [0, 1, 2].map((i) => h[i] * h[3] + b[i] * (1 - h[3])).concat(1);
        const fond = (e: Element): number[] => {
          const couches: number[][] = [];
          for (let n: Element | null = e; n; n = n.parentElement) {
            const c = rgba(getComputedStyle(n).backgroundColor);
            if (c[3]) couches.push(c);
            if (c[3] === 1) break;
          }
          return couches.reverse().reduce((b, h) => sur(h, b), [255, 255, 255, 1]);
        };
        return [...document.querySelectorAll('body *')].flatMap((e) => {
          const texte = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent!.trim()).join('');
          const r = e.getBoundingClientRect();
          if (!texte || e.closest('svg, script, style, .sr-only, .evitement') || r.width < 2 || r.height < 2 || !(e as HTMLElement).checkVisibility()) return [];
          const s = getComputedStyle(e);
          const b = fond(e);
          const [x, y] = [lum(sur(rgba(s.color), b)), lum(b)].sort((p, q) => q - p);
          const ratio = (x + 0.05) / (y + 0.05);
          const taille = parseFloat(s.fontSize);
          const grand = taille >= 24 || (taille >= 18.66 && Number(s.fontWeight) >= 700);
          return ratio < (grand ? 3 : 4.5) ? [`${ratio.toFixed(2)} « ${texte.slice(0, 40)} »`] : [];
        });
      });
      expect(faibles, chemin).toEqual([]);
    }
  });
}
