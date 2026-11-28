import { expect, test } from '@playwright/test';

const lesson = '/learn/access-control';
const playground = '/playground/access-control';

test('curriculum filters, expands outlines and links to the available lesson', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveURL(/\/curriculum$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('understanding the system');
  await expect(page.locator('.chapter-row')).toHaveCount(17);
  await page.getByRole('button', { name: 'Core security', exact: true }).click();
  await expect(page.locator('.chapter-row')).toHaveCount(6);
  await page.getByRole('searchbox', { name: 'Search chapters' }).fill('Identity & access');
  await expect(page.locator('.chapter-row')).toHaveCount(1);
  await page.locator('.chapter-row-button').click();
  await page.getByRole('link', { name: 'Read the draft lesson' }).click();
  await expect(page).toHaveURL(new RegExp(lesson));
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Checking access');
  expect(errors).toEqual([]);
});

test('search empty state can clear filters', async ({ page }) => {
  await page.goto('/curriculum');
  await page.getByRole('searchbox').fill('nothing-exists-here');
  await expect(page.getByRole('heading', { name: 'No chapters match that search.' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('.chapter-row')).toHaveCount(17);
});

test('lesson feedback and reading record work without an API', async ({ page }) => {
  await page.goto(lesson);
  await expect(page.getByRole('button', { name: 'Check reasoning' })).toBeDisabled();
  await page.getByRole('radio', { name: /A Whether she can see/ }).check();
  await page.getByRole('button', { name: 'Check reasoning' }).click();
  await expect(page.getByRole('status')).toContainText('Look at the server');
  await page.getByRole('radio', { name: /B Whether the server/ }).check();
  await page.getByRole('button', { name: 'Check reasoning' }).click();
  await expect(page.getByRole('status')).toContainText('That is the relevant check.');
  await page.getByRole('button', { name: 'Mark lesson as read', exact: true }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: '✓ Marked as read', exact: true })).toBeDisabled();
  await page.getByRole('link', { name: 'Open playground' }).click();
  await expect(page).toHaveURL(new RegExp(playground));
});

test('simulation enforces the model, reports stale responses and checks all cases', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/')) requests.push(request.url());
  });
  await page.goto(playground);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.response-status')).toHaveText('200 OK');
  await expect(page.locator('.response-body')).toContainText('someone else’s document');
  await page.getByRole('button', { name: 'Run all six checks' }).click();
  await expect(page.getByRole('heading', { name: '2 of six checks failed.' })).toBeVisible();
  await page.getByRole('switch', { name: 'Enforce ownership' }).check();
  await expect(page.locator('.stale-message')).toBeVisible();
  await expect(page.locator('.stale-results')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.response-status')).toHaveText('403 Forbidden');
  await page.getByLabel('Document', { exact: true }).selectOption('101');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.response-status')).toHaveText('200 OK');
  await page.getByLabel('Acting as').selectOption('guest');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.response-status')).toHaveText('401 Unauthenticated');
  await page.getByRole('button', { name: 'Run all six checks' }).click();
  await expect(page.getByRole('heading', { name: 'All six checks passed.' })).toBeVisible();
  await expect(page.locator('.check-results tbody tr')).toHaveCount(6);
  await page.getByRole('button', { name: 'Reset simulation' }).click();
  await expect(page.getByRole('switch')).not.toBeChecked();
  await expect(page.locator('.response-empty')).toBeVisible();
  expect(requests).toEqual([]);
});

test('theme and reading progress persist independently and can be reset', async ({ page }) => {
  await page.goto(lesson);
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await page.getByRole('button', { name: 'Mark lesson as read', exact: true }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Reset preview progress' }).click();
  await expect(
    page.getByRole('button', { name: 'Mark lesson as read', exact: true }),
  ).toBeEnabled();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

for (const width of [320, 390, 768, 1440]) {
  test(`all three views fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/curriculum', lesson, playground]) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
    if (width < 760) {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await expect(page.getByRole('navigation', { name: 'Workspace', exact: true })).toBeVisible();
      await page
        .getByRole('navigation', { name: 'Workspace', exact: true })
        .getByRole('link', { name: 'Current lesson' })
        .click();
      await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    }
  });
}

test('unknown routes offer a useful route back', async ({ page }) => {
  await page.goto('/not-a-page');
  await expect(page.getByRole('heading', { name: "That page isn't here." })).toBeVisible();
  await page.getByRole('link', { name: 'Open curriculum' }).click();
  await expect(page).toHaveURL(/\/curriculum$/);
});

test('keyboard skip navigation keeps the current lesson and mobile menu closes with Escape', async ({
  page,
}) => {
  await page.goto(lesson);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page).toHaveURL(new RegExp(lesson));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeFocused();
});

test('capture desktop, dark and mobile review views', async ({ page }) => {
  const { mkdir } = await import('node:fs/promises');
  await mkdir('.cache/qa', { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [name, route] of [
    ['curriculum', '/curriculum'],
    ['lesson', lesson],
    ['playground', playground],
  ]) {
    await page.goto(route!);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `.cache/qa/${name}-desktop.png`, fullPage: true });
    if (name === 'curriculum') await page.screenshot({ path: '.cache/qa/curriculum-preview.png' });
  }
  await page.getByRole('button', { name: 'Send request' }).click();
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await page.screenshot({ path: '.cache/qa/playground-dark.png', fullPage: true });
  await page.getByRole('button', { name: 'Switch to light mode' }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [name, route] of [
    ['curriculum', '/curriculum'],
    ['lesson', lesson],
    ['playground', playground],
  ]) {
    await page.goto(route!);
    await page.screenshot({ path: `.cache/qa/${name}-mobile.png`, fullPage: true });
  }
});

test('reading, status and button colour pairs retain AA text contrast in both themes', async ({
  page,
}) => {
  await page.goto('/curriculum');
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    const pairs = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const luminance = (hex: string) => {
        const rgb = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
        const linear = rgb.map((value) =>
          value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
        );
        return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
      };
      return [
        ['text', 'page'],
        ['muted', 'page'],
        ['muted', 'subtle'],
        ['accent-text', 'page'],
        ['accent-text', 'accent-soft'],
        ['warning', 'warning-bg'],
        ['page', 'accent'],
        ['success', 'page'],
        ['error', 'page'],
        ['code-text', 'code'],
        ['code-muted', 'code'],
      ].map(([foreground, background]) => {
        const values = [foreground, background]
          .map((name) => luminance(style.getPropertyValue(`--${name}`).trim()))
          .sort((a, b) => a - b);
        return {
          pair: `${foreground}/${background}`,
          ratio: (values[1]! + 0.05) / (values[0]! + 0.05),
        };
      });
    });
    for (const pair of pairs)
      expect(pair.ratio, `${theme}: ${pair.pair}`).toBeGreaterThanOrEqual(4.5);
  }
});
