const { test, expect } = require('@playwright/test');

const API_ORIGIN = 'https://infojano-pdf-validator.onrender.com';

test.describe('PDF Digital Signature Validator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pdf-signature-validator.html');
  });

  test('uploads a single PDF to the configured API and displays its preliminary response', async ({ page }) => {
    const uploadRequests = [];
    await page.route(API_ORIGIN + '/api/validate', async route => {
      uploadRequests.push(route.request().url());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          filename: 'sample-signed.pdf',
          signature_count: 0,
          document_status: 'no_signatures',
          signatures: [],
          notice: 'Preliminary inspection only; certificate trust and revocation evidence are not configured.'
        })
      });
    });

    await expect(page.getByText(/Development validation status/i)).toBeVisible();
    await expect(page.getByText(/no PDF receives a final “Valid” verdict/i)).toBeVisible();
    await page.locator('#pdfFile').setInputFiles({
      name: 'sample-signed.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.7\\n% preview fixture')
    });
    await expect(page.locator('#validateBtn')).toBeEnabled();
    await page.getByRole('button', { name: 'Scan & Verify' }).click();

    await expect(page.locator('#status')).toContainText('Scan completed');
    await expect(page.locator('#resultPanel')).toBeVisible();
    await expect(page.getByText('No digital signature found')).toBeVisible();
    expect(uploadRequests).toHaveLength(1);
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

  test('uploads a batch to the API and displays independent per-file results', async ({ page }) => {
    const uploadRequests = [];
    await page.route(API_ORIGIN + '/api/validate/batch', async route => {
      uploadRequests.push(route.request().url());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          requested_count: 2,
          processed_count: 2,
          results: [
            { filename: 'first.pdf', outcome: 'completed', report: {
              filename: 'first.pdf', signature_count: 0, document_status: 'no_signatures', signatures: [], notice: 'Preliminary only.'
            }},
            { filename: 'second.pdf', outcome: 'completed', report: {
              filename: 'second.pdf', signature_count: 0, document_status: 'no_signatures', signatures: [], notice: 'Preliminary only.'
            }}
          ],
          notice: 'Preliminary inspection only.'
        })
      });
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
    await expect(page.locator('#status')).toContainText('Scan completed');
    await expect(page.getByText('Batch check finished')).toBeVisible();
    await expect(page.locator('.result h3')).toContainText(['first.pdf', 'second.pdf']);
    expect(uploadRequests).toHaveLength(1);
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
