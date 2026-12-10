import { expect, test } from '@playwright/test';

const WHATSAPP_HREF = /^https:\/\/wa\.me\/\d{8,15}\?text=.+/;

test.describe('coming soon page', () => {
  test('shows the notice and a WhatsApp booking link', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Our new website is coming soon'
    );
    await expect(page.getByRole('img', { name: /logo/ })).toBeVisible();

    const book = page.getByRole('link', { name: /Book on WhatsApp/ });
    await expect(book).toBeVisible();
    await expect(book).toHaveAttribute('href', WHATSAPP_HREF);
    await expect(book).toHaveAttribute('target', '_blank');
  });

  test('publishes nothing besides the notice and the button', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('header, footer, nav, form')).toHaveCount(0);
    await expect(page.getByRole('link')).toHaveCount(1);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
  });

  test('fits the viewport without horizontal scroll', async ({ page }) => {
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.getByRole('link', { name: /Book on WhatsApp/ })).toBeInViewport();
  });

  test('stays indexable and shares the logo', async ({ page, request }) => {
    await page.goto('/');

    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveCount(1);
    await expect(robots).toHaveAttribute('content', /^index/);

    const ogImage = await page
      .locator('meta[property="og:image"]')
      .getAttribute('content');
    expect(ogImage).toContain('/icon-512.png');

    const image = await request.get(new URL(ogImage!).pathname);
    expect(image.ok()).toBe(true);
    expect(image.headers()['content-type']).toContain('image/png');
  });
});

test.describe('unpublished content', () => {
  test('old pages and files are gone', async ({ request }) => {
    for (const path of [
      '/testimonials',
      '/llms.txt',
      '/og-zeinmotion.jpg',
      '/Richard-Mahecha.webp',
      '/hero.mp4',
      '/video/hero.m3u8',
      '/services/sports-massage.webp',
    ]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(404);
    }
  });

  test('old links get a 404 that still offers WhatsApp', async ({ page }) => {
    const response = await page.goto('/testimonials');

    expect(response?.status()).toBe(404);
    await expect(page.getByText('This page is no longer available')).toBeVisible();
    await expect(page.getByRole('link', { name: /Book on WhatsApp/ })).toHaveAttribute(
      'href',
      WHATSAPP_HREF
    );
    // Next.js adds its own noindex tag; none of the tags may allow indexing.
    const robots = await page
      .locator('meta[name="robots"]')
      .evaluateAll((tags) => tags.map((tag) => tag.getAttribute('content')));
    expect(robots.length).toBeGreaterThan(0);
    for (const content of robots) {
      expect(content).toContain('noindex');
    }
  });

  test('the sitemap lists only the home page', async ({ request }) => {
    const sitemap = await (await request.get('/sitemap.xml')).text();

    expect(sitemap.match(/<loc>/g)).toHaveLength(1);
    expect(sitemap).not.toContain('/testimonials');
    expect(sitemap).not.toContain('/llms.txt');
  });

  test('robots.txt still allows crawling and lists the sitemap', async ({
    request,
  }) => {
    const robots = await (await request.get('/robots.txt')).text();

    expect(robots).not.toMatch(/Disallow: \/\s*$/m);
    expect(robots).toMatch(/Sitemap: .+\/sitemap\.xml/);
  });
});
