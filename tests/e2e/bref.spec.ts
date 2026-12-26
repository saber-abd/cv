import { test, expect } from '@playwright/test';

for (const chemin of ['fr/en-bref/', 'en/at-a-glance/', 'it/in-breve/']) {
  test(`${chemin} tient sur une feuille A4, même en thème sombre`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('cv-theme', 'dark'));
    await page.goto(chemin);
    await page.waitForLoadState('networkidle');
    const pdf = (await page.pdf({ preferCSSPageSize: true, printBackground: true })).toString('latin1');
    expect(pdf.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(1);
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('header.entete')).toBeHidden();
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(255, 255, 255)');
  });
}

test('l’adresse e-mail est absente du HTML et apparaît à l’impression', async ({ page, request }) => {
  expect(await (await request.get('fr/en-bref/')).text()).not.toContain('abbadi.saber03');
  await page.goto('fr/en-bref/');
  await page.evaluate(() => dispatchEvent(new Event('beforeprint')));
  await expect(page.locator('.coordonnees')).toContainText('abbadi.saber03@gmail.com');
});
