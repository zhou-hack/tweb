import {expect, test} from '@playwright/test';

test.use({locale: 'en-US'});

test('the glass stays behind the sign-in controls when switching cards', async({page}) => {
  await page.goto('/?a11y=1');
  const phone = page.getByRole('button', {name: /log in by phone number/i});
  await expect(phone).toBeVisible();
  test.skip(!await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')), 'No WebGL2');
  await expect(phone).toHaveAttribute('data-glass-ready', '', {timeout: 15000});
  await expect(phone.locator(':scope > canvas[aria-hidden=true]')).toHaveCSS('pointer-events', 'none');
  await phone.press('Enter');
  await expect(page.getByRole('textbox', {name: 'Phone Number'})).toBeVisible();
  await page.getByRole('button', {name: /log in by QR code/i}).click();
  await expect(phone).toHaveAttribute('data-glass-ready', '');
  await expect(phone.locator(':scope > canvas')).toHaveCount(1);
});

test('sign-in works on a narrow RTL screen without WebGL2', async({page}) => {
  await page.setViewportSize({width: 360, height: 740});
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(this: HTMLCanvasElement, type: string, options?: unknown) {
      return type === 'webgl2' ? null : getContext.call(this, type, options);
    } as typeof getContext;
  });
  await page.goto('/?rtl=1&a11y=1');
  const phone = page.getByRole('button', {name: /log in by phone number/i});
  await expect(phone.locator(':scope > canvas')).toBeAttached({timeout: 15000});
  await expect(phone).not.toHaveAttribute('data-glass-ready', '');
  await phone.click();
  await expect(page.getByRole('textbox', {name: 'Phone Number'})).toBeVisible();
  await expect(page.locator('#auth-pages')).toHaveCSS('direction', 'rtl');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});
