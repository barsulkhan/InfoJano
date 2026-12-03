const { test, expect } = require('@playwright/test');

const tinyPng = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/n5sAAAAASUVORK5CYII=',
  'base64'
);

async function addPhoto(page) {
  await page.locator('#photoFiles').setInputFiles({
    name: 'studio-test.png',
    mimeType: 'image/png',
    buffer: tinyPng
  });
  await expect(page.locator('.pps-photo-item')).toHaveCount(1);
  await expect(page.locator('#exportJpgBtn')).toBeEnabled();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/photo-print-studio.html');
});

test('loads the studio workspace and starts with exports disabled', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Photo Print Studio', exact: true })).toBeVisible();
  await expect(page.locator('#photoCount')).toHaveText('0 photos');
  await expect(page.locator('#exportJpgBtn')).toBeDisabled();
  await expect(page.locator('#exportPdfBtn')).toBeDisabled();
  await expect(page.locator('#printBtn')).toBeDisabled();
});

test('accepts a photo, selects it and updates its individual copy count', async ({ page }) => {
  await addPhoto(page);
  await expect(page.locator('#photoEditor')).toBeVisible();
  await page.locator('#copies').fill('3');
  await page.locator('#copies').dispatchEvent('input');
  await expect(page.locator('.pps-photo-meta small')).toContainText('3 copies');
  await expect(page.locator('#sheetSummary')).toContainText('copies placed');
});

test('supports size, crop, brightness, contrast and rotation controls', async ({ page }) => {
  await addPhoto(page);
  await page.locator('#photoSize').selectOption('2x2');
  await expect(page.locator('#photoSize')).toHaveValue('2x2');
  await page.locator('#zoom').fill('1.5');
  await page.locator('#brightness').fill('110');
  await page.locator('#contrast').fill('115');
  await page.locator('#rotateBtn').click();
  await expect(page.locator('#zoomValue')).toHaveText('1.5×');
  await expect(page.locator('#brightnessValue')).toHaveText('110%');
  await expect(page.locator('#contrastValue')).toHaveText('115%');
});

test('changes paper preset and exposes custom paper dimensions', async ({ page }) => {
  await page.locator('#paperSize').selectOption('a4');
  await expect(page.locator('#paperSize')).toHaveValue('a4');
  await page.locator('#paperSize').selectOption('custom');
  await expect(page.locator('#customPaperFields')).toBeVisible();
  await page.locator('#paperWidth').fill('100');
  await page.locator('#paperHeight').fill('150');
  await expect(page.locator('#sheetCanvas')).toBeVisible();
});

test('exports a JPEG with 300 DPI JFIF density metadata', async ({ page }) => {
  await addPhoto(page);
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportJpgBtn').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('infojano-photo-print-300dpi.jpg');
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const jpeg = Buffer.concat(chunks);
  expect(jpeg.subarray(6, 10).toString('ascii')).toBe('JFIF');
  expect(jpeg[13]).toBe(1);
  expect(jpeg.readUInt16BE(14)).toBe(300);
  expect(jpeg.readUInt16BE(16)).toBe(300);
});

test('does not overflow the mobile viewport horizontally', async ({ page }) => {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth
  }));
  expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport + 1);
});

test('does not send customer photo bytes to a remote endpoint', async ({ page }) => {
  const outboundPosts = [];
  page.on('request', request => {
    if (request.method() !== 'GET' && !request.url().startsWith('http://127.0.0.1:4175/')) {
      outboundPosts.push({ method: request.method(), url: request.url() });
    }
  });
  await addPhoto(page);
  await page.locator('#zoom').fill('1.25');
  expect(outboundPosts).toEqual([]);
});

test('removes the selected photo and disables exports when the sheet is empty', async ({ page }) => {
  await addPhoto(page);
  await page.locator('#removePhotoBtn').click();
  await expect(page.locator('.pps-photo-item')).toHaveCount(0);
  await expect(page.locator('#exportJpgBtn')).toBeDisabled();
});

test('exports a physically sized PDF document', async ({ page }) => {
  await addPhoto(page);
  await expect(page.locator('#exportPdfBtn')).toBeEnabled();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportPdfBtn').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('infojano-photo-print.pdf');
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const pdf = Buffer.concat(chunks);
  expect(pdf.subarray(0, 5).toString('ascii')).toBe('%PDF-');
  expect(pdf.length).toBeGreaterThan(500);
});

test('blocks exports when requested copies overflow the sheet', async ({ page }) => {
  await addPhoto(page);
  await page.locator('#copies').fill('200');
  await page.locator('#copies').dispatchEvent('input');
  await expect(page.locator('#sheetSummary')).toContainText('do not fit');
  await expect(page.locator('#exportJpgBtn')).toBeDisabled();
  await expect(page.locator('#exportPdfBtn')).toBeDisabled();
  await expect(page.locator('#printBtn')).toBeDisabled();
});
