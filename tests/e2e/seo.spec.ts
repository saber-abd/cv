import { test, expect } from '@playwright/test';

for (const lang of ['fr', 'en', 'it']) {
  test(`image de partage ${lang} servie`, async ({ page, request }) => {
    await page.goto(`${lang}/`);
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toContain(`/cv/og/${lang}.png`);
    const res = await request.get(new URL(og!).pathname.replace(/^\/cv\//, ''));
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image/png');
  });
}

test('sitemap et robots.txt', async ({ request }) => {
  const robots = await request.get('robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('https://saber-abd.github.io/cv/sitemap-index.xml');
  const sm = await request.get('sitemap-0.xml');
  expect(sm.status()).toBe(200);
  const xml = await sm.text();
  expect(xml).toContain('https://saber-abd.github.io/cv/it/progetti/java-rmi/');
  expect(xml).toContain('hreflang="en-GB"');
});
