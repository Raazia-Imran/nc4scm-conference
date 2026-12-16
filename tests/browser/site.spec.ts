import { test, expect } from '@playwright/test';
const key = 'gcgc-privacy-v1';
test('all public routes load, contain distinct metadata, and unknown paths return 404', async ({ page, request }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  for (const path of ['/', '/about', '/call-for-papers', '/programme', '/speakers', '/registration', '/accommodation', '/committees', '/partners', '/archive', '/contact', '/privacy', '/cookies', '/terms']) {
    const response = await page.goto(path); expect(response?.status()).toBe(200);
    await expect(page.locator('main h1').first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://gcgc.nc4scm.com${path}`);
  }
  expect(errors).toEqual([]);
  const redirect = await request.get('/about.html?next=https://example.invalid', { maxRedirects: 0 });
  expect(redirect.status()).toBe(308); expect(redirect.headers().location).toBe('/about');
  const missing = await request.get('/missing-audit-page'); expect(missing.status()).toBe(404);
  await page.goto('/missing-audit-page'); await expect(page.getByRole('heading', { name: 'We could not find that page' })).toBeVisible();
  expect((await request.get('/robots.txt')).status()).toBe(200);
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect(await (await request.get('/google6cebf148146998e0.html')).text()).toContain('google-site-verification: google6cebf148146998e0.html');
});
test('internal navigation resets scroll so the fixed header does not cover the destination heading', async ({ page }) => {
  await page.goto('/programme');
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await page.getByRole('link', { name: 'Papers', exact: true }).click();
  await expect(page).toHaveURL(/\/call-for-papers$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  const header = await page.locator('.navigation-shell header').boundingBox();
  const heading = await page.getByRole('heading', { name: 'Call for Papers', exact: true }).boundingBox();
  expect(header).not.toBeNull();
  expect(heading).not.toBeNull();
  expect(heading!.y).toBeGreaterThan(header!.y + header!.height);
});
test('conference poster uses a local repository asset and opens full-size in a new tab', async ({ page }) => {
  await page.goto('/call-for-papers');
  await expect(page.getByRole('heading', { name: 'Call for Papers', exact: true })).toBeVisible();
  const section = page.locator('.conference-poster');
  await expect(section).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('.conference-poster-copy')).toHaveCount(0);

  await page.waitForFunction(() => {
    const image = document.querySelector<HTMLImageElement>('.conference-poster-image img');
    return Boolean(document.querySelector('.conference-poster-placeholder')) || Boolean(image?.complete);
  });

  const image = page.locator('.conference-poster-image img');
  const placeholder = page.locator('.conference-poster-placeholder');
  if (await image.count()) {
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute('src', '/images/gcgc-2027-call-for-papers.webp');
    expect(await image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    const link = page.locator('.conference-poster-image');
    await expect(link).toHaveAttribute('href', '/images/gcgc-2027-call-for-papers.webp');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(image).toHaveCSS('object-fit', 'contain');
  } else {
    await expect(placeholder).toBeVisible();
    await expect(placeholder).toContainText('Poster image not uploaded yet');
  }
  await expect(page.locator('img[src*="cdn.sanity.io"]')).toHaveCount(0);
});
test('monitoring stays off before choice; accept, withdraw, keyboard close and persist work', async ({ page, context }) => {
  // Mock only the performance script, never send measurements or enquiries to a provider.
  let scriptLoads = 0;
  await page.route('**/_vercel/speed-insights/**', route => { scriptLoads++; return route.fulfill({ contentType: 'text/javascript', body: 'window.__speedMockLoaded = true;' }); });
  await page.goto('/cookies');
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  expect(await page.evaluate(() => sessionStorage.length)).toBe(0);
  expect(await context.cookies()).toEqual([]);
  expect(scriptLoads).toBe(0);
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.locator('main').getByRole('button', { name: 'Privacy settings' })).toBeFocused();
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await page.getByRole('button', { name: 'Essential only', exact: true }).click();
  expect(scriptLoads).toBe(0);
  await page.reload(); expect(scriptLoads).toBe(0);
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await page.getByRole('button', { name: 'Allow performance monitoring', exact: true }).click();
  await expect.poll(() => scriptLoads).toBe(1);
  expect(JSON.parse((await page.evaluate(k => localStorage.getItem(k), key))! ).performance).toBe(true);
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await page.getByRole('button', { name: 'Essential only', exact: true }).click();
  await page.waitForLoadState();
  await expect.poll(async () => JSON.parse((await page.evaluate(k => localStorage.getItem(k), key))!).performance).toBe(false);
  const after = scriptLoads; await page.reload(); expect(scriptLoads).toBe(after);
});
test('expired preferences keep monitoring off', async ({ page }) => {
  await page.addInitScript(({ key }) => localStorage.setItem(key, JSON.stringify({ version: 1, performance: true, savedAt: Date.now() - 181 * 86400000 })), { key });
  await page.goto('/'); await expect(page.locator('script[src*="speed-insights"]')).toHaveCount(0);
  expect(await page.evaluate(k => localStorage.getItem(k), key)).toBeNull();
});
test('form validates locally and sends only to the existing provider when explicitly submitted', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.locator('input[name="name"]:invalid')).toHaveCount(1);
  await page.getByLabel('Name', { exact: true }).fill('   ');
  await page.getByLabel('Email', { exact: true }).fill('test@example.invalid');
  await page.getByLabel('Message', { exact: true }).fill('   ');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('alert')).toContainText('more than spaces');
  let submitted = '';
  await page.route('https://formsubmit.co/**', route => { submitted = route.request().postData() || ''; return route.fulfill({ contentType: 'text/html', body: '<h1>Mock provider result</h1>' }); });
  await page.getByLabel('Name', { exact: true }).fill('Test only');
  await page.getByLabel('Message', { exact: true }).fill('Local test; intercepted and never delivered.');
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  await expect(page.getByRole('heading', { name: 'Mock provider result' })).toBeVisible();
  expect(submitted).toContain('test%40example.invalid'); expect(submitted).not.toContain('_captcha=false');
});
test('mobile privacy controls fit and keyboard focus stays in dialog', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/cookies');
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); expect(await page.evaluate(() => !!document.activeElement?.closest('dialog'))).toBe(true); }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('blocked storage reports the limitation and never loads monitoring', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('blocked'); };
    Storage.prototype.setItem = () => { throw new Error('blocked'); };
  });
  await page.goto('/cookies');
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await page.getByRole('button', { name: 'Allow performance monitoring', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('could not save');
  await expect(page.locator('script[src*="speed-insights"]')).toHaveCount(0);
});
test('performance callback removes query and fragment and blocks events after expiry', async ({ page }) => {
  await page.route('**/_vercel/speed-insights/**', route => route.fulfill({ contentType: 'text/javascript', body: '' }));
  await page.goto('/cookies?private=example#secret');
  await page.locator('main').getByRole('button', { name: 'Privacy settings' }).click();
  await page.getByRole('button', { name: 'Allow performance monitoring', exact: true }).click();
  await expect(page.locator('script[src*="speed-insights"]')).toHaveCount(1);
  const result = await page.evaluate(() => {
    const queued = (window as unknown as { siq: [string, (event: object) => unknown][] }).siq;
    const callback = queued.filter(([name]) => name === 'beforeSend').at(-1)![1];
    const clean = callback({ type: 'vital', url: location.href });
    localStorage.setItem('gcgc-privacy-v1', JSON.stringify({ version: 1, performance: true, savedAt: Date.now() - 181 * 86400000 }));
    return { clean, expired: callback({ type: 'vital', url: location.href }) };
  });
  expect(result.clean).toMatchObject({ url: 'http://127.0.0.1:4173/cookies' }); expect(result.expired).toBeNull();
});

test('Call for Papers exposes Microsoft CMT instructions and the current manuscript template', async ({ page, request }) => {
  const response = await request.get('/call-for-papers');
  expect(await response.text()).toContain('<p>The Microsoft CMT service was used for managing the peer-reviewing process for this conference.');
  await page.goto('/call-for-papers');
  await expect(page.getByRole('link', { name: 'Open Microsoft CMT' })).toHaveAttribute('href', 'https://cmt3.research.microsoft.com/');
  await expect(page.getByText('Conference link coming soon')).toBeVisible();
  const path = '/downloads/GCGC-2027-Manuscript-Template.docm';
  await expect(page.locator('main a.download-card').filter({ hasText: 'Word manuscript template' })).toHaveAttribute('href', path);
  const template = await request.get(path);
  expect(template.ok()).toBe(true);
  expect((await template.body()).subarray(0, 4).toString('hex')).toBe('504b0304');
  const legacy = await request.get('/downloads/GCGC_Paper_Template.docm', { maxRedirects: 0 });
  expect(legacy.headers().location).toBe(path);
});
