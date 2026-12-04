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


test('runs real AI inference on a licensed portrait-style sample and produces an alpha cutout', async ({ page }) => {
  test.setTimeout(12 * 60 * 1000);
  await page.goto('/photo-print-studio.html');

  // BG0 documents this Pexels sample as free to use and modify under the Pexels license.
  const sample = await page.request.get(
    'https://raw.githubusercontent.com/opencoredev/bg0/main/apps/web/public/samples/cat.webp'
  );
  expect(sample.ok()).toBeTruthy();
  const imageBuffer = await sample.body();

  await page.locator('#photoFiles').setInputFiles({
    name: 'licensed-ai-inference-sample.webp',
    mimeType: 'image/webp',
    buffer: imageBuffer
  });
  await expect(page.locator('.pps-photo-item')).toHaveCount(1);
  await page.locator('#aiRemoveBgBtn').click();
  await expect(page.locator('#aiBgStatus')).toContainText('Background removed', { timeout: 11 * 60 * 1000 });
  const preview = await page.locator('#selectedPreview').getAttribute('src');
  expect(preview).toMatch(/^blob:/);
  const output = await page.evaluate(async (url) => {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentPixels = 0;
    let opaquePixels = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 250) transparentPixels++;
      if (pixels[i] > 250) opaquePixels++;
    }
    return { width: image.naturalWidth, height: image.naturalHeight, transparentPixels, opaquePixels };
  }, preview);
  expect(output.width).toBeGreaterThan(100);
  expect(output.height).toBeGreaterThan(100);
  expect(output.transparentPixels).toBeGreaterThan(0);
  expect(output.opaquePixels).toBeGreaterThan(0);
});
