import { test, expect } from '@playwright/test';

test('l’adresse e-mail n’est pas en clair dans le HTML et s’affiche au clic', async ({ page, request }) => {
  const html = await (await request.get('fr/')).text();
  expect(html).not.toContain('abbadi.saber03@gmail.com');
  await page.goto('fr/');
  await page.getByRole('button', { name: 'Afficher l’adresse e-mail' }).click();
  await expect(page.locator('#contact')).toContainText('abbadi.saber03@gmail.com');
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveCount(1);
});

for (const [lang, fichier] of [['fr', 'FR'], ['en', 'EN'], ['it', 'EN']]) {
  test(`le CV PDF de la version ${lang}`, async ({ page }) => {
    await page.goto(`${lang}/`);
    const href = await page.locator('#contact a.lien-cv').getAttribute('href');
    expect(href).toMatch(new RegExp(`pdf/CV_Saber_ABBADI_${fichier}\.pdf$`));
  });
}

test('compétences : deux listes, aucune barre ni pourcentage', async ({ page }) => {
  await page.goto('fr/');
  const section = page.locator('#competences');
  await expect(section.locator('ul')).toHaveCount(2);
  expect(await section.innerText()).not.toMatch(/%/);
  await expect(section.locator('progress, [role="progressbar"], meter')).toHaveCount(0);
});

test('la palette s’ouvre avec Ctrl+K, se ferme avec Échap et navigue au clavier', async ({ page }) => {
  await page.goto('fr/');
  await page.keyboard.press('Control+k');
  const palette = page.locator('dialog.palette');
  await expect(palette).toBeVisible();
  await page.keyboard.type('compét');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(palette).toBeHidden();
  await expect(page).toHaveURL(/#competences$/);
  await page.keyboard.press('Control+k');
  await expect(palette).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(palette).toBeHidden();
});

test('le terminal de la palette répond à sudo', async ({ page }) => {
  await page.goto('fr/');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('>sudo embauche saber');
  await page.keyboard.press('Enter');
  await expect(page.locator('dialog.palette')).toContainText('Bien tenté. Écrivez-moi plutôt.');
});
