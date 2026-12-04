const { test, expect } = require('@playwright/test');

const tinyPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/n5sAAAAASUVORK5CYII=',
  'base64'
);

async function addPhoto(page) {
  await page.locator('#photoFiles').setInputFiles({
    name: 'custom-size-test.png',
    mimeType: 'image/png',
    buffer: tinyPng
  });
  await expect(page.locator('.pps-photo-item')).toHaveCount(1);
}

test('keeps custom width and height editable while typing 29 × 36 mm', async ({ page }) => {
  await page.goto('/photo-print-studio.html');
  await addPhoto(page);
  await page.locator('#photoSize').selectOption('custom');
  await page.locator('#photoWidth').fill('');
  await page.locator('#photoWidth').pressSequentially('29');
  await page.locator('#photoHeight').fill('');
  await page.locator('#photoHeight').pressSequentially('36');
  await expect(page.locator('#photoWidth')).toHaveValue('29');
  await expect(page.locator('#photoHeight')).toHaveValue('36');
  await expect(page.locator('#customSizeReadout')).toHaveText('29 × 36 mm');
});

test('opens the local background eraser and exposes brush, restore and reset controls', async ({ page }) => {
  await page.goto('/photo-print-studio.html');
  await addPhoto(page);
  await page.locator('#backgroundToggleBtn').click();
  await expect(page.locator('#backgroundEditor')).toBeVisible();
  await expect(page.locator('#backgroundCanvas')).toBeVisible();
  await expect(page.locator('#brushSize')).toHaveValue('24');
  await page.locator('#restoreBrushBtn').click();
  await expect(page.locator('#restoreBrushBtn')).toHaveText('Restore brush ON');
  await page.locator('#resetBackgroundBtn').click();
  await expect(page.locator('#backgroundEditor')).toBeVisible();
});

test('updates the live size while entering multi-digit values on mobile keyboard', async ({ page, isMobile }) => {
  await page.goto('/photo-print-studio.html');
  await addPhoto(page);
  await page.locator('#photoSize').selectOption('custom');
  await page.locator('#photoWidth').fill('');
  await page.locator('#photoWidth').pressSequentially('29');
  await expect(page.locator('#customSizeReadout')).toContainText('29 ×');
  await page.locator('#photoHeight').fill('');
  await page.locator('#photoHeight').pressSequentially('36');
  await expect(page.locator('#customSizeReadout')).toHaveText('29 × 36 mm');
  await expect(page.locator('#photoHeight')).toHaveValue('36');
});


test('shows one-click AI background removal and studio background choices', async ({ page }) => {
  await page.goto('/photo-print-studio.html');
  await addPhoto(page);
  await expect(page.locator('#aiRemoveBgBtn')).toBeVisible();
  await expect(page.locator('#aiBgColor')).toHaveValue('transparent');
  await page.locator('#aiBgColor').selectOption('#ffffff');
  await expect(page.locator('#aiBgColor')).toHaveValue('#ffffff');
  await expect(page.locator('#aiResetBgBtn')).toBeVisible();
});
