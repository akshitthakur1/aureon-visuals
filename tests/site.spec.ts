import { expect, test } from '@playwright/test';

const REQUIRED_WIDTHS = [
  { width: 320, height: 640 },
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 414, height: 896 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 820, height: 1180 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
  { width: 844, height: 390 },
  { width: 1024, height: 768 },
];

test.describe('Aureon Visuals Redesign Verification', () => {
  test('renders rebuilt sections, Three.js stages, and all interactive controls with zero console errors', async ({
    page,
  }) => {
    test.setTimeout(60000);
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(String(err));
    });

    // Stub external Google Drive preview requests so test runs stay deterministic offline
    await page.route('https://drive.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<html><body style="background:#070709;color:#f4f4f6">Drive preview stub</body></html>',
      }),
    );

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.waitForTimeout(1900);

    // Zero Google Drive iframes loaded upfront
    await expect(page.locator('iframe')).toHaveCount(0);

    // Three.js Selected Work 3D Orbit and Footer 3D Emblem canvases mounted
    await expect(page.locator('#work canvas')).toHaveCount(1);
    await expect(page.locator('footer canvas')).toHaveCount(1);

    // Verify floating compact pill nav appears on scroll and expands on hover
    await page.locator('#work').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(250);
    const expandBtn = page.getByRole('button', { name: /Expand navigation menu/i });
    await expect(expandBtn).toBeVisible();
    await expandBtn.hover();
    await expect(page.locator('header nav a', { hasText: 'Services' })).toBeVisible();

    // Curated Archive: single-row filters + Flip transitions
    await page
      .locator('#work-archive')
      .evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.waitForTimeout(250);
    const filterTops = await page
      .locator('#work [role="group"] button')
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(new Set(filterTops).size).toBe(1);

    await page.getByRole('button', { name: /Motion Graphics\s*\(2\)/i }).click();
    await expect(page.locator('#work article.portfolio-flip-item')).toHaveCount(2);
    await page.getByRole('button', { name: /All Work\s*\(6\)/i }).click();
    await expect(page.locator('#work article.portfolio-flip-item')).toHaveCount(6);

    // Project viewer open, Drive link check, Next control, Escape close
    await page.getByRole('button', { name: /Play Documentary Style Edit I \(/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Open in Google Drive/i })).toHaveAttribute(
      'href',
      /1bPiIB8db1Z1WQximO2xbVXwlOK-RV5Kr/,
    );
    await dialog.getByRole('button', { name: /Documentary Style Edit II|Next/i }).click();
    await expect(dialog.getByRole('heading', { name: 'Documentary Style Edit II' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Services row expansion
    const motionBtn = page.getByRole('button', { name: /03 \/ 05.*Motion Graphics/i });
    await motionBtn.click();
    await expect(motionBtn).toHaveAttribute('aria-expanded', 'true');

    // Copy email interaction
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: /Copy email address/i }).click();
    await expect(page.getByRole('button', { name: /Email copied to clipboard/i })).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });

  test('has zero horizontal overflow across all 13+ required viewports and mobile menu works', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1800);

    for (const vp of REQUIRED_WIDTHS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });
      expect(overflow, `Horizontal overflow at ${vp.width}x${vp.height}`).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const menuTrigger = page.getByRole('button', { name: /Open navigation menu/i });
    await menuTrigger.click();
    const mobileMenu = page.getByRole('dialog', { name: /Mobile Navigation/i });
    await expect(mobileMenu).toBeVisible();
    await expect(mobileMenu.getByText('aureonvisuals26@gmail.com')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(mobileMenu).toBeHidden();
    await expect(menuTrigger).toBeFocused();
  });

  test('respects prefers-reduced-motion immediately without trapping content', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const opacity = await page.getByRole('heading', { level: 1 }).evaluate((el) => {
      return Number(getComputedStyle(el).opacity);
    });
    expect(opacity).toBeGreaterThan(0.95);
  });
});
