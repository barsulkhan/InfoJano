const { test, expect } = require('@playwright/test');

test.describe('PDF Digital Signature Validator preview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pdf-signature-validator.html');
  });

  test('clearly explains that the disconnected preview never uploads a selected PDF', async ({ page }) => {
    const uploadRequests = [];
    page.on('request', request => {
      if (request.method() === 'POST' && request.url().includes('/api/validate')) {
        uploadRequests.push(request.url());
      }
    });

    await expect(page.getByText(/secure verification service is not connected yet/i)).toBeVisible();
    await page.locator('#pdfFile').setInputFiles({
      name: 'sample-signed.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.7\n% preview fixture')
    });
    await expect(page.locator('#validateBtn')).toBeEnabled();
    await page.getByRole('button', { name: 'Scan & Verify' }).click();

    await expect(page.locator('#status')).toContainText('Your PDF was not uploaded');
    expect(uploadRequests).toHaveLength(0);
    await expect(page.locator('#resultPanel')).toBeHidden();
  });

  test('rejects an empty or oversized file before enabling verification', async ({ page }) => {
    await page.locator('#pdfFile').setInputFiles({
      name: 'empty.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.alloc(0)
    });
    await expect(page.locator('#validateBtn')).toBeDisabled();
    await expect(page.locator('#status')).toContainText('empty.pdf is empty.');

    await page.locator('#pdfFile').setInputFiles({
      name: 'oversized.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.alloc(20 * 1024 * 1024 + 1, 0x25)
    });
    await expect(page.locator('#validateBtn')).toBeDisabled();
    await expect(page.locator('#status')).toContainText('oversized.pdf exceeds the 20 MB per-file limit.');
  });

  test('does not overflow the viewport on desktop or mobile', async ({ page }) => {
    const viewport = page.viewportSize();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    expect(viewport.width).toBeGreaterThan(0);
    await expect(page.getByRole('heading', { name: 'Verify PDF Digital Signature' })).toBeVisible();
  });

  test('shows a per-file batch queue and keeps the disconnected preview offline', async ({ page }) => {
    const uploadRequests = [];
    page.on('request', request => {
      if (request.method() === 'POST' && request.url().includes('/api/validate')) {
        uploadRequests.push(request.url());
      }
    });

    await page.locator('#pdfFile').setInputFiles([
      {
        name: 'first.pdf',
        mimeType: 'application/pdf',
        buffer: Buffer.from('%PDF-1.7\\n% first preview fixture')
      },
      {
        name: 'second.pdf',
        mimeType: 'application/pdf',
        buffer: Buffer.from('%PDF-1.7\\n% second preview fixture')
      }
    ]);

    await expect(page.locator('.queue-item')).toHaveCount(2);
    await expect(page.locator('[data-file-password]')).toHaveCount(2);
    await expect(page.locator('#singlePasswordGroup')).toBeHidden();
    await page.getByRole('button', { name: 'Scan & Verify' }).click();
    await expect(page.locator('#status')).toContainText('Your PDF was not uploaded');
    expect(uploadRequests).toHaveLength(0);
  });

  test('rejects batches above the 50-file limit in the browser', async ({ page }) => {
    const files = Array.from({ length: 51 }, (_, index) => ({
      name: `file-${index}.pdf`,
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.7\\n% fixture')
    }));
    await page.locator('#pdfFile').setInputFiles(files);
    await expect(page.locator('#validateBtn')).toBeDisabled();
    await expect(page.locator('#status')).toContainText('no more than 50');
  });

});
