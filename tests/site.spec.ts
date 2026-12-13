import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const routes = [
  { path: './', title: 'Maison Ember | Where fire meets finesse' },
  { path: './menu/', title: 'Dinner Menu | Maison Ember' },
  { path: './about/', title: 'Our Story | Maison Ember' },
  { path: './gallery/', title: 'Gallery | Maison Ember' },
  { path: './reservations/', title: 'Reservations | Maison Ember' },
  { path: './contact/', title: 'Contact | Maison Ember' },
];

test('all routes, local links, image requests, metadata, and console are healthy', async ({ page, request, baseURL }) => {
  const mount = new URL(baseURL!);
  const errors: string[] = [];
  const badResponses: string[] = [];
  const links = new Set<string>();

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`);
  });
  page.on('requestfailed', (failed) => {
    if (failed.failure()?.errorText !== 'net::ERR_ABORTED') badResponses.push(failed.url());
  });

  for (const { path, title } of routes) {
    expect((await page.goto(path))?.ok()).toBeTruthy();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Maison Ember/);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('footer')).toContainText('Portfolio demonstration');
    const icon = await page.locator('link[rel="icon"]').getAttribute('href');
    expect(new URL(icon!, page.url()).pathname).toBe(`${mount.pathname}icon.svg`);
    expect((await request.get(new URL(icon!, page.url()).href)).ok()).toBeTruthy();

    const images = page.locator('main img:visible');
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }

    const hrefs = await page.locator('a[href]').evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      expect(url.origin).toBe(mount.origin);
      expect(url.pathname.startsWith(mount.pathname), href).toBe(true);
      if (url.hash) {
        await expect(page.locator(url.hash)).toHaveCount(1);
      } else {
        links.add(url.href);
      }
    }
  }

  for (const link of links) expect((await request.get(link)).ok(), link).toBeTruthy();
  expect((await request.get('./missing-page/')).status()).toBe(404);
  expect(await (await request.get('./robots.txt')).text()).toContain('Disallow: /');
  expect((await request.get('./icon.svg')).ok()).toBe(true);
  expect(errors).toEqual([]);
  expect(badResponses).toEqual([]);
});

test('static assets stay under the configured mount', async ({ page, request, baseURL }) => {
  const mount = new URL(baseURL!);
  const assets: URL[] = [];
  const types = new Set<string>();
  page.on('response', (response) => {
    const type = response.request().resourceType();
    if (response.ok() && ['stylesheet', 'script', 'font', 'image'].includes(type)) {
      types.add(type);
      assets.push(new URL(response.url()));
    }
  });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family);
  });
  expect(fonts).toEqual(expect.arrayContaining(['Bodoni Moda', 'Manrope']));
  const hero = page.locator('.hero-photo img');
  const heroSource = await hero.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    return img.currentSrc;
  });
  expect(new URL(heroSource).pathname).toBe(`${mount.pathname}images/dining-room-mobile.webp`);
  expect([...types]).toEqual(expect.arrayContaining(['stylesheet', 'script', 'font', 'image']));
  for (const asset of assets) {
    expect(asset.origin).toBe(mount.origin);
    expect(asset.pathname.startsWith(mount.pathname), asset.href).toBe(true);
  }
  for (const notice of ['fonts/OFL-Bodoni-Moda.txt', 'fonts/OFL-Manrope.txt', 'licenses/lucide-react.txt', 'licenses/next.txt', 'licenses/react.txt', 'licenses/tailwindcss.txt']) {
    expect((await request.get(notice)).ok(), notice).toBeTruthy();
  }

  if (mount.pathname !== '/') {
    for (const path of ['/menu/', '/images/dining-room-mobile.webp']) {
      expect((await request.get(new URL(path, mount).href)).status()).toBe(404);
    }
    const redirect = await request.get(new URL(mount.pathname.slice(0, -1), mount).href, { maxRedirects: 0 });
    expect(redirect.status()).toBe(308);
    expect(redirect.headers().location).toBe(mount.pathname);
  }
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`every route reflows without horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const { path } of routes) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      await expect(page.locator('h1')).toBeVisible();
    }
  });
}

test('desktop navigation and skip link work with the keyboard', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const link = page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Menu', exact: true });
  await link.focus();
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/menu\/$/);
  await expect(link).toHaveAttribute('aria-current', 'page');
});

test('mobile navigation opens, traverses by keyboard, closes with Escape, and follows links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const toggle = page.getByRole('button', { name: /navigation/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.locator('#mobile-navigation').getByRole('link', { name: 'Menu' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('#mobile-navigation').getByRole('link', { name: 'Gallery' }).click();
  await expect(page).toHaveURL(/\/gallery\/$/);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test('menu filters, INR prices, vegetarian markers, and allergen notes', async ({ page }) => {
  await page.goto('./menu/');
  const filter = page.getByRole('group', { name: 'Menu categories' });
  await expect(filter.getByRole('button', { name: 'All items' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.menu-dish')).toHaveCount(11);
  for (const [name, count] of [['Starters', 3], ['Main courses', 3], ['Desserts', 2], ['Beverages', 3]] as const) {
    const button = filter.getByRole('button', { name });
    await button.focus();
    await page.keyboard.press('Space');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    await expect(page.locator('.menu-dish')).toHaveCount(count);
  }
  await filter.getByRole('button', { name: 'All items' }).click();
  await expect(page.getByRole('heading', { name: /ember-roasted corn.*vegetarian/i })).toBeVisible();
  await expect(page.getByText('₹1,680')).toBeVisible();
  await expect(page.getByText('Contains fish, milk')).toBeVisible();
});

test('reservation validates guest details, closed days, past dates and service times, then confirms locally', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-13T16:30:00+05:30'));
  await page.goto('./reservations/');
  const submit = page.getByRole('button', { name: 'Simulate reservation' });
  const date = page.getByLabel('Date', { exact: true });
  await expect(date).toHaveAttribute('min', '2026-12-13');
  await expect(date).toHaveAttribute('max', '2027-03-13');
  await submit.click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Review');
  await expect(page.getByLabel('Guest name')).toBeFocused();

  await page.getByLabel('Guest name').fill('Sample Guest');
  await page.getByLabel('Email address').fill('invalid');
  await page.getByLabel('Phone number').fill('abc123456789');
  await page.getByLabel('Party size').selectOption('2');
  await date.fill('2026-12-12');
  await submit.click();
  await expect(page.getByText('Choose today or a future date in Mumbai.')).toBeVisible();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();
  await expect(page.getByText('Enter a phone number with 8 to 15 digits.')).toBeVisible();
  await date.fill('2026-12-14');
  await expect(page.getByText('The dining room is closed on Mondays.')).toBeVisible();
  await expect(page.getByLabel('Time (IST)')).toBeDisabled();
  await date.fill('2027-03-14');
  await expect(page.getByText('Choose a date within the next 90 days.')).toBeVisible();
  await date.fill('2026-12-15');
  await expect(page.getByLabel('Time (IST)').locator('option[value="22:00"]')).toHaveCount(0);

  await page.getByLabel('Email address').fill('guest@example.com');
  await page.getByLabel('Phone number').fill('+1 202 555 0100');
  await date.fill('2026-12-18');
  await page.getByLabel('Time (IST)').selectOption('22:00');
  await page.getByLabel('Special requests (optional)').fill('Sample request');
  const traffic: string[] = [];
  page.on('request', (request) => traffic.push(request.url()));
  await submit.click();
  const confirmation = page.getByRole('heading', { name: 'Demo reservation complete' });
  await expect(confirmation).toBeFocused();
  await expect(page.getByText('Party of 2 · 18 December 2026 · 10:00 pm IST')).toBeVisible();
  await expect(page.getByText(/No actual reservation was created/)).toBeVisible();
  await expect(page.locator('main')).not.toContainText('Sample Guest');
  expect(traffic).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, '']);
  await page.getByRole('button', { name: 'Try another reservation' }).click();
  await expect(page.getByLabel('Guest name')).toHaveValue('');
  await expect(page.getByLabel('Guest name')).toBeFocused();
});

test('same-day times respect the Mumbai clock after dinner', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-13T22:15:00+05:30'));
  await page.goto('./reservations/');
  await page.getByLabel('Date', { exact: true }).fill('2026-12-13');
  await expect(page.getByText(/Today’s dinner service has ended/)).toBeVisible();
  await expect(page.getByLabel('Time (IST)')).toBeDisabled();
});

test('open reservations refresh dates and dinner times at Mumbai midnight', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.clock.install({ time: new Date('2026-12-18T23:58:00+05:30') });
  await page.clock.pauseAt(new Date('2026-12-18T23:59:30+05:30'));
  await page.goto('./reservations/');

  const date = page.getByLabel('Date', { exact: true });
  const time = page.getByLabel('Time (IST)');
  const submit = page.getByRole('button', { name: 'Simulate reservation' });
  await expect(date).toHaveAttribute('min', '2026-12-18');
  await expect(date).toHaveAttribute('max', '2027-03-18');
  await page.getByLabel('Guest name').fill('Sample Guest');
  await page.getByLabel('Email address').fill('guest@example.com');
  await page.getByLabel('Phone number').fill('+1 202 555 0100');
  await page.getByLabel('Party size').selectOption('2');
  await date.fill('2026-12-18');
  await expect(page.getByText('Today’s dinner service has ended. Choose a future date.')).toBeVisible();
  await expect(time).toBeDisabled();

  await page.clock.fastForward(60_000);

  await expect(date).toHaveAttribute('min', '2026-12-19');
  await expect(date).toHaveAttribute('max', '2027-03-19');
  await expect(date).toHaveValue('2026-12-18');
  expect(await date.evaluate((input: HTMLInputElement) => input.validity.rangeUnderflow)).toBe(true);
  await expect(time).toBeDisabled();
  await expect(page.getByText('Choose today or a future date in Mumbai.')).toBeVisible();
  await submit.click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Review');
  await expect(page.getByRole('heading', { name: 'Demo reservation complete' })).toHaveCount(0);

  await date.fill('2026-12-19');
  await time.selectOption('18:00');
  await page.clock.fastForward(18 * 60 * 60_000);
  await expect(time.locator('option[value="18:00"]')).toHaveCount(0);
  await expect(time).toHaveValue('');
  await expect(time.locator('option[value="22:00"]')).toBeAttached();
  await date.fill('2027-03-19');
  expect(await date.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(true);
  await time.selectOption('22:00');
  await submit.click();
  await expect(page.getByRole('heading', { name: 'Demo reservation complete' })).toBeVisible();
  await expect(page.getByText('Party of 2 · 19 March 2027 · 10:00 pm IST')).toBeVisible();
  expect(errors).toEqual([]);
});

test('contact validation, enquiry simulation, and WhatsApp sample stay on-page', async ({ page }) => {
  await page.goto('./contact/');
  const submit = page.getByRole('button', { name: 'Simulate sending' });
  await submit.click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Review');
  await expect(page.getByLabel('Name', { exact: true })).toBeFocused();
  await page.getByLabel('Name', { exact: true }).fill('Sample Guest');
  await page.getByLabel('Email address').fill('guest@example.com');
  await page.getByLabel('Message', { exact: true }).fill('This is a fictional dinner enquiry.');
  const traffic: string[] = [];
  page.on('request', (request) => {
    if (['xhr', 'fetch', 'document'].includes(request.resourceType())) traffic.push(request.url());
  });
  await submit.click();
  await expect(page.getByRole('status')).toContainText('No message was sent.');
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('');
  await page.getByRole('button', { name: 'WhatsApp enquiry demo' }).click();
  await expect(page.getByText(/No WhatsApp chat was opened/)).toBeVisible();
  expect(traffic).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, '']);
});

test('gallery dialog works with keyboard, next/previous, Escape, and focus return', async ({ page }) => {
  await page.goto('./gallery/');
  const first = page.getByRole('button', { name: 'View The dining room' });
  await first.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close image' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(dialog).toContainText('Ember-roasted corn');
  await dialog.getByRole('button', { name: 'Previous image' }).click();
  await expect(dialog).toContainText('The dining room');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(first).toBeFocused();
});

test('automated WCAG rules pass on all routes and the open gallery dialog', async ({ page }) => {
  for (const { path } of routes) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
    expect(results.violations, path).toEqual([]);
  }

  await page.goto('./gallery/');
  await page.getByRole('button', { name: 'View The dining room' }).click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa']).analyze();
  expect(results.violations, 'open gallery dialog').toEqual([]);
});

test('@screenshots capture six production views', async ({ page }) => {
  const folder = process.env.SCREENSHOT_DIR || 'work/screenshots';
  await mkdir(folder, { recursive: true });

  for (const { path, width, height, file } of [
    { path: './', width: 1440, height: 900, file: 'home-desktop' },
    { path: './', width: 375, height: 812, file: 'home-mobile' },
    { path: './menu/', width: 1440, height: 900, file: 'menu-desktop' },
    { path: './menu/', width: 375, height: 812, file: 'menu-mobile' },
    { path: './reservations/', width: 1440, height: 900, file: 'reservations-desktop' },
    { path: './gallery/', width: 1440, height: 900, file: 'gallery-desktop' },
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const img of await page.locator('main img:visible').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.screenshot({ path: `${folder}/${file}.jpg`, type: 'jpeg', quality: 88, fullPage: true, animations: 'disabled' });
  }
});
