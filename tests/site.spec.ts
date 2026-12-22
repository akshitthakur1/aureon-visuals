import { expect, test } from '@playwright/test';

const DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/12z71H2TzdYrDctWqV7w_JXoGr7SEAAaN';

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
  test('renders authentic WebP video thumbnails, exact aspect ratios, hover previews, Drive CTAs, and interactive controls', async ({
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

    await page.route('https://drive.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<html><body style="background:#070709;color:#f4f4f6">Drive preview stub</body></html>',
      }),
    );

    // Stub YouTube IFrame API in automated offline tests to verify music sync behavior
    await page.route('https://www.youtube.com/iframe_api', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: `
          window.YT = {
            PlayerState: { ENDED: 0, PLAYING: 1, PAUSED: 2 },
            Player: function(_el, opts) {
              var api = {
                playVideo: function() {},
                pauseVideo: function() {},
                setVolume: function() {},
                seekTo: function() {},
                destroy: function() {}
              };
              setTimeout(function() {
                if (opts && opts.events && opts.events.onReady) {
                  opts.events.onReady({ target: api });
                }
              }, 20);
              return api;
            }
          };
          if (window.onYouTubeIframeAPIReady) window.onYouTubeIframeAPIReady();
        `,
      }),
    );

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.waitForTimeout(1900);

    // Zero country references or raw Drive URLs in visible text
    const bodyText = await page.evaluate(() => document.body.innerText);
    expect(bodyText).not.toMatch(/\bIndia\b|\bIndian\b|Based in/i);
    expect(bodyText).not.toContain('drive.google.com/drive/folders');

    // Google Drive portfolio CTAs open in new tab securely
    const driveLinks = page.locator(`a[href="${DRIVE_FOLDER_URL}"]`);
    const linkCount = await driveLinks.count();
    expect(linkCount).toBeGreaterThanOrEqual(5);
    for (let i = 0; i < linkCount; i++) {
      await expect(driveLinks.nth(i)).toHaveAttribute('target', '_blank');
      await expect(driveLinks.nth(i)).toHaveAttribute('rel', /noopener/);
    }

    // Zero Google Drive iframes loaded upfront
    await expect(page.locator('iframe')).toHaveCount(0);

    // Verify new logo loads and maintains exact 308:296 aspect ratio across desktop Navbar and Footer
    const logoRatios = await page.locator('img[src="/logos/aureon-logo.png"]').evaluateAll((els) =>
      els
        .map((node) => {
          const img = node as HTMLImageElement;
          const rect = img.getBoundingClientRect();
          return {
            complete: img.complete,
            nw: img.naturalWidth,
            nh: img.naturalHeight,
            w: rect.width,
            h: rect.height,
          };
        })
        .filter((item) => item.w > 0 && item.h > 0),
    );
    expect(logoRatios.length).toBeGreaterThanOrEqual(2);
    for (const logo of logoRatios) {
      expect(logo.complete).toBe(true);
      expect(logo.nw).toBe(308);
      expect(logo.nh).toBe(296);
      expect(Math.abs(logo.w / logo.h - 308 / 296)).toBeLessThan(0.03);
    }

    // Three.js Selected Work 3D Orbit and Footer 3D Emblem canvases mounted
    await expect(page.locator('#work canvas')).toHaveCount(1);
    await expect(page.locator('footer canvas')).toHaveCount(1);

    // Scroll to Curated Archive and verify all 6 authentic WebP thumbnails load with true aspect ratios
    await page
      .locator('#work-archive')
      .evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'start' }));
    await page.waitForTimeout(450);

    const cards = page.locator('#work article.portfolio-flip-item');
    await expect(cards).toHaveCount(7);

    for (let i = 0; i < 7; i++) {
      const card = cards.nth(i);
      const img = card.locator('img');
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      const loaded = await img.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      );
      expect(loaded, `Thumbnail ${i + 1} failed to load`).toBe(true);

      const mediaBox = await card.locator('button[data-cursor="play"]').boundingBox();
      expect(mediaBox).not.toBeNull();
      if (i === 5) {
        // Project 6 is 9:16 vertical
        expect(mediaBox!.height).toBeGreaterThan(mediaBox!.width);
      } else {
        // Projects 1-5 and 7 are 16:9 horizontal
        expect(mediaBox!.width).toBeGreaterThan(mediaBox!.height);
      }
    }

    // Verify single-row filter buttons & dynamic counts including Explainer Video (1)
    const filterTops = await page
      .locator('#work [role="group"] button')
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
    expect(new Set(filterTops).size).toBe(1);

    await expect(page.getByRole('heading', { name: /Want to see more\?/i })).toBeVisible();

    await page.getByRole('button', { name: /Explainer Video\s*\(1\)/i }).click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('SaaS & SEO Explainer');
    await page.getByRole('button', { name: /Motion Graphics\s*\(2\)/i }).click();
    await expect(cards).toHaveCount(2);
    await page.getByRole('button', { name: /Talking Head\s*\(2\)/i }).click();
    await expect(cards).toHaveCount(2);
    await page.getByRole('button', { name: /All Work\s*\(7\)/i }).click();
    await expect(cards).toHaveCount(7);

    // Background music toggle + auto-pause/resume sync with Project Viewer
    const soundBtn = page.getByRole('button', { name: /background music/i });
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    await soundBtn.click();
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(soundBtn).toContainText('Sound · On');

    // Project viewer open, Drive link check, Next control, Escape close (music auto-pauses & resumes)
    await page.getByRole('button', { name: /Play Documentary Style Edit I \(/i }).click();
    await expect(soundBtn).toContainText('Sound · Paused');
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
    await expect(soundBtn).toContainText('Sound · On');

    // Services row expansion (including new Explainer Videos niche)
    const explainerServiceBtn = page.getByRole('button', { name: /04 \/ 06.*Explainer Videos/i });
    await explainerServiceBtn.click();
    await expect(explainerServiceBtn).toHaveAttribute('aria-expanded', 'true');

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
    await expect(mobileMenu.getByRole('link', { name: /Full Portfolio/i })).toHaveAttribute(
      'href',
      DRIVE_FOLDER_URL,
    );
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
