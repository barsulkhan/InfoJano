const { test, expect } = require('@playwright/test');
const { PNG } = require('pngjs');
const jsQR = require('jsqr');

function samplePng() {
  const png = new PNG({ width: 2, height: 2 });
  const pixels = [
    [255, 0, 0, 255], [0, 255, 0, 255],
    [0, 0, 255, 255], [255, 255, 255, 255]
  ];
  pixels.forEach((p, i) => png.data.set(p, i * 4));
  return PNG.sync.write(png);
}

async function decodeQrDownload(download) {
  const buffer = await download.createReadStream().then(async stream => {
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    return Buffer.concat(chunks);
  });
  const png = PNG.sync.read(buffer);
  const decoded = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
  return { decoded: decoded && decoded.data, width: png.width, height: png.height };
}

test.describe('Normal QR Maker', () => {
  test('generates a downloadable PNG whose pixels decode to the exact URL', async ({ page }) => {
    await page.goto('/qr-maker.html');
    const payload = 'https://example.com/infojano-qa?source=browser-test';
    await page.locator('#content').fill(payload);
    await page.locator('#generate-button').click();
    await expect(page.locator('#qr img[alt="Generated QR code preview"]')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#qr a.qr-download[download$=".png"]').click();
    const download = await downloadPromise;
    const result = await decodeQrDownload(download);
    expect(result.width).toBeGreaterThan(400);
    expect(result.height).toBeGreaterThan(400);
    expect(result.decoded).toBe(payload);
  });

  test('rejects empty content and switches content modes', async ({ page }) => {
    await page.goto('/qr-maker.html');
    await page.locator('#generate-button').click();
    await expect(page.locator('#qr')).toContainText('Please enter your QR content first.');
    await page.locator('[data-qrtype="wifi"]').click();
    await expect(page.locator('#ij-qr-input-label')).toContainText('WiFi');
    await page.locator('[data-qrtype="upi"]').click();
    await expect(page.locator('#ij-qr-structured')).toContainText('UPI Payment');
    await expect(page.locator('#ij-qr-pa')).toBeVisible();
  });

  test('generates a UPI payment QR with the entered payee, ID and amount', async ({ page }) => {
    await page.goto('/qr-maker.html');
    await page.locator('[data-qrtype="upi"]').click();
    await page.locator('#ij-qr-pa').fill('merchant@bank');
    await page.locator('#ij-qr-pn').fill('InfoJano Store');
    await page.locator('#ij-qr-am').fill('125.50');
    await page.locator('#generate-button').click();
    await expect(page.locator('#qr img[alt="Generated QR code preview"]')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#qr a.qr-download[download$=".png"]').click();
    const decoded = await decodeQrDownload(await downloadPromise);
    expect(decoded.decoded).toMatch(/^upi:\/\/pay\?/);
    const params = new URLSearchParams(decoded.decoded.split('?')[1]);
    expect(params.get('pa')).toBe('merchant@bank');
    expect(params.get('pn')).toBe('InfoJano Store');
    expect(params.get('am')).toBe('125.50');
    expect(params.get('cu')).toBe('INR');
  });
});

test('UPI landing page routes into the UPI mode of Normal QR Maker', async ({ page }) => {
  await page.goto('/upi-payment-qr-code-generator.html');
  await page.getByRole('link', { name: /Create UPI QR Code/i }).first().click();
  await expect(page).toHaveURL(/qr-maker\.html\?type=upi/);
  await expect(page.locator('[data-qrtype="upi"]')).toHaveClass(/active/);
  await expect(page.locator('#ij-qr-structured')).toContainText('UPI Payment');
  await expect(page.locator('#ij-qr-pa')).toBeVisible();
});

test('Image Resizer creates a downloadable image at the requested exact dimensions', async ({ page }) => {
  await page.goto('/image-resizer.html');
  await page.locator('#file').setInputFiles({
    name: 'qa-sample.png',
    mimeType: 'image/png',
    buffer: samplePng()
  });
  await expect(page.locator('#resizeBtn')).toBeEnabled();
  await page.locator('#ratio').uncheck();
  await page.locator('#width').fill('32');
  await page.locator('#height').fill('48');
  await page.locator('#format').selectOption('image/png');
  await page.locator('#resizeBtn').click();
  await expect(page.locator('#download')).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#download').click();
  const download = await downloadPromise;
  const buffer = await download.createReadStream().then(async stream => {
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    return Buffer.concat(chunks);
  });
  const resized = PNG.sync.read(buffer);
  expect(resized.width).toBe(32);
  expect(resized.height).toBe(48);
});

test.describe('Percentage Calculator', () => {
  test('calculates percentage-of, percentage change and decimal conversion', async ({ page }) => {
    await page.goto('/percentage.html');
    await page.locator('#calcMode').selectOption('percentOf');
    await page.locator('#percent').fill('20');
    await page.locator('#number').fill('150');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('30');

    await page.locator('#calcMode').selectOption('increase');
    await page.locator('#percent').fill('100');
    await page.locator('#number').fill('125');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('25');

    await page.locator('#calcMode').selectOption('decimal');
    await page.locator('#percent').fill('25');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('0.25');
  });

  test('shows validation instead of calculating with a zero whole', async ({ page }) => {
    await page.goto('/percentage.html');
    await page.locator('#calcMode').selectOption('whatPercent');
    await page.locator('#percent').fill('10');
    await page.locator('#number').fill('0');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('whole cannot be zero');
  });
});

test.describe('Discount Calculator', () => {
  test('calculates discount amount and sale price', async ({ page }) => {
    await page.goto('/discount.html');
    await page.locator('#price').fill('1000');
    await page.locator('#discount').fill('20');
    await page.locator('button[onclick="calculateDiscount()"]').click();
    await expect(page.locator('#result')).toContainText('₹200.00');
    await expect(page.locator('#result')).toContainText('₹800.00');
  });

  test('calculates the discount rate from a sale price', async ({ page }) => {
    await page.goto('/discount.html');
    await page.locator('#discountMode').selectOption('rate');
    await page.locator('#price').fill('1000');
    await page.locator('#discount').fill('800');
    await page.locator('button[onclick="calculateDiscount()"]').click();
    await expect(page.locator('#result')).toContainText('20%');
  });

  test('compares two offers and reveals a calculated winner', async ({ page }) => {
    await page.goto('/discount.html');
    await page.locator('#ijSmartOriginal').fill('2000');
    await page.locator('#ijSmartOfferA').fill('20');
    await page.locator('#ijSmartOfferB').fill('15');
    await page.locator('#ijSmartCoupon').fill('5');
    await page.locator('#ijSmartTax').fill('0');
    await page.locator('#ijSmartCalculate').click();
    await expect(page.locator('#ijSmartResults')).toContainText(/Offer A|Offer B|Best offer/i);
    await expect(page.locator('#ijSmartActions')).toBeVisible();
  });

  test('rejects a discount greater than 100 percent', async ({ page }) => {
    await page.goto('/discount.html');
    await page.locator('#price').fill('1000');
    await page.locator('#discount').fill('120');
    await page.locator('button[onclick="calculateDiscount()"]').click();
    await expect(page.locator('#result')).toContainText('discount from 0 to 100');
  });
});

function sampleWidePng() {
  const png = new PNG({ width: 4, height: 2 });
  for (let i = 0; i < png.width * png.height; i++) png.data.set([i * 20, 100, 180, 255], i * 4);
  return PNG.sync.write(png);
}
async function downloadedBytes(download) {
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  return Buffer.concat(chunks);
}
async function decodeImageDimensions(page, bytes) {
  const base64 = bytes.toString('base64');
  return page.evaluate(async base64 => {
    const raw = atob(base64);
    const data = Uint8Array.from(raw, c => c.charCodeAt(0));
    const bitmap = await createImageBitmap(new Blob([data]));
    return { width: bitmap.width, height: bitmap.height };
  }, base64);
}
test.describe('Image Resizer — remaining core features', () => {
  test('exports valid JPG and WebP files at requested dimensions', async ({ page }) => {
    for (const type of ['image/jpeg', 'image/webp']) {
      await page.goto('/image-resizer.html');
      await page.locator('#file').setInputFiles({name:'qa-wide.png',mimeType:'image/png',buffer:sampleWidePng()});
      await page.locator('#ratio').uncheck();
      await page.locator('#width').fill('40'); await page.locator('#height').fill('20');
      await page.locator('#format').selectOption(type); await page.locator('#resizeBtn').click();
      await expect(page.locator('#download')).toBeVisible();
      const dp=page.waitForEvent('download'); await page.locator('#download').click();
      const bytes=await downloadedBytes(await dp), base64=bytes.toString('base64');
      const result=await page.evaluate(async ({base64,type})=>{const raw=atob(base64),data=Uint8Array.from(raw,c=>c.charCodeAt(0)),blob=new Blob([data],{type}),bitmap=await createImageBitmap(blob);return {width:bitmap.width,height:bitmap.height,size:blob.size}}, {base64,type});
      expect(result).toEqual({width:40,height:20,size:expect.any(Number)});
      expect(result.size).toBeGreaterThan(0);
      if(type==='image/jpeg') expect(bytes.subarray(0,2).toString('hex')).toBe('ffd8');
      if(type==='image/webp') expect(bytes.subarray(8,12).toString()).toBe('WEBP');
    }
  });
  test('preserves aspect ratio when resizing by width', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('#file').setInputFiles({name:'wide.png',mimeType:'image/png',buffer:sampleWidePng()});
    await page.locator('#ratio').check(); await page.locator('#width').fill('80');
    await expect(page.locator('#height')).toHaveValue('40');
    await page.locator('#resizeBtn').click(); await expect(page.locator('#download')).toBeVisible();
    const dp=page.waitForEvent('download'); await page.locator('#download').click();
    const dimensions=await decodeImageDimensions(page, await downloadedBytes(await dp)); expect(dimensions).toEqual({width:80,height:40});
  });
  test('percentage mode calculates half-size dimensions', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('#file').setInputFiles({name:'wide.png',mimeType:'image/png',buffer:sampleWidePng()});
    await page.locator('[data-mode="percent"]').click(); await page.locator('#percent').fill('50');
    await expect(page.locator('#width')).toHaveValue('2'); await expect(page.locator('#height')).toHaveValue('1');
    await expect(page.locator('#percentPanel')).toBeVisible();
  });
  test('popular preset sets exact dimensions and activates preset mode', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('.preset[data-w="1280"][data-h="720"]').click();
    await expect(page.locator('#width')).toHaveValue('1280'); await expect(page.locator('#height')).toHaveValue('720');
    await expect(page.locator('.tab[data-mode="preset"]')).toHaveClass(/active/);
  });
  test('converts centimetres and DPI to exact pixel dimensions', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('summary').filter({hasText:'More Settings'}).click();
    await page.locator('#ijUnit').selectOption('cm'); await page.locator('#ijPhysicalW').fill('2.54');
    await page.locator('#ijPhysicalH').fill('5.08'); await page.locator('#ijDpi').fill('300');
    await page.locator('#ijApplyPhysical').click();
    await expect(page.locator('#width')).toHaveValue('300'); await expect(page.locator('#height')).toHaveValue('600');
  });
  test('centred crop changes dimensions and reset restores original', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('#file').setInputFiles({name:'wide.png',mimeType:'image/png',buffer:sampleWidePng()});
    await page.locator('summary').filter({hasText:'More Settings'}).click();
    await page.locator('#ijCropRatio').selectOption('1:1'); await page.locator('#ijApplyCrop').click();
    await expect(page.locator('#width')).toHaveValue('2'); await expect(page.locator('#height')).toHaveValue('2');
    await page.locator('#ijResetCrop').click();
    await expect(page.locator('#width')).toHaveValue('4'); await expect(page.locator('#height')).toHaveValue('2');
  });
  test('batch-resizes two images and provides separate downloads', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('#file').setInputFiles({name:'wide.png',mimeType:'image/png',buffer:sampleWidePng()});
    await page.locator('summary').filter({hasText:'More Settings'}).click();
    await page.locator('#width').fill('20'); await page.locator('#height').fill('10');
    await page.locator('#ijBatchFiles').setInputFiles([
      {name:'first.png',mimeType:'image/png',buffer:sampleWidePng()},
      {name:'second.png',mimeType:'image/png',buffer:sampleWidePng()}
    ]);
    await page.locator('#ijRunBatch').click();
    await expect(page.locator('#ijBatchStatus')).toContainText('Batch complete');
    await expect(page.locator('#ijBatchList a')).toHaveCount(2);
    const dp=page.waitForEvent('download'); await page.locator('#ijBatchList a').first().click();
    const dimensions=await decodeImageDimensions(page, await downloadedBytes(await dp)); expect(dimensions).toEqual({width:20,height:10});
  });
  test('rejects unsupported and over-10MB files', async ({page}) => {
    await page.goto('/image-resizer.html');
    await page.locator('#file').setInputFiles({name:'notes.txt',mimeType:'text/plain',buffer:Buffer.from('not image')});
    await expect(page.locator('#status')).toContainText('JPG, PNG or WebP');
    await page.locator('#file').setInputFiles({name:'large.png',mimeType:'image/png',buffer:Buffer.alloc(10*1024*1024+1)});
    await expect(page.locator('#status')).toContainText('larger than 10 MB');
  });
});


function tinyPng() {
  const png = new PNG({ width: 4, height: 2 });
  for (let i = 0; i < png.width * png.height; i++) png.data.set([80 + i * 10, 130, 190, 255], i * 4);
  return PNG.sync.write(png);
}

test.describe('GST Calculator', () => {
  test('calculates GST on an exclusive price and separates an inclusive total', async ({ page }) => {
    await page.goto('/gst-calculator.html');
    await page.locator('#price').fill('1000');
    await page.locator('#rate').selectOption('18');
    await page.locator('button[onclick="calculateGST()"]').click();
    await expect(page.locator('#result')).toContainText('₹180.00');
    await expect(page.locator('#result')).toContainText('₹1,180.00');

    await page.locator('#gstMode').selectOption('inclusive');
    await page.locator('#gstMode').dispatchEvent('change');
    await page.locator('#price').fill('1180');
    await page.locator('button[onclick="calculateGST()"]').click();
    await expect(page.locator('#result')).toContainText('₹1,000.00');
    await expect(page.locator('#result')).toContainText('₹180.00');
  });

  test('rejects a negative price', async ({ page }) => {
    await page.goto('/gst-calculator.html');
    await page.locator('#price').fill('-1');
    await page.locator('button[onclick="calculateGST()"]').click();
    await expect(page.locator('#result')).toContainText('valid non-negative price');
  });
});

test.describe('Savings Calculator', () => {
  test('calculates contributions with zero assumed return', async ({ page }) => {
    await page.goto('/savings.html');
    await page.locator('#start').fill('500');
    await page.locator('#monthly').fill('100');
    await page.locator('#rate').fill('0');
    await page.locator('#months').fill('12');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('₹1,700.00');
    await expect(page.locator('#result')).toContainText('₹0.00');
  });

  test('rejects a duration outside the supported whole-month range', async ({ page }) => {
    await page.goto('/savings.html');
    await page.locator('#start').fill('0');
    await page.locator('#monthly').fill('100');
    await page.locator('#rate').fill('5');
    await page.locator('#months').fill('0');
    await page.locator('button[onclick="calculate()"]').click();
    await expect(page.locator('#result')).toContainText('1–1200 whole months');
  });
});

test.describe('Image Compressor', () => {
  test('loads a supported image and exports a resized compressed image', async ({ page }) => {
    await page.goto('/image-compressor.html');
    await page.locator('#file').setInputFiles({ name: 'qa-image.png', mimeType: 'image/png', buffer: tinyPng() });
    await expect(page.locator('#preview')).toBeVisible();
    await page.locator('#advancedModeTab').click();
    await page.locator('#resizeMode').selectOption('pixels');
    await page.locator('#advancedWidth').fill('20');
    await page.locator('#advancedHeight').fill('10');
    await page.locator('#advancedFormat').selectOption('image/png');
    await page.locator('#compress').click();
    await expect(page.locator('#download')).toBeVisible();
    await expect(page.locator('#status')).toContainText('20 × 10 px');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    const dimensions = await decodeImageDimensions(page, bytes);
    expect(dimensions).toEqual({ width: 20, height: 10 });
  });


  test('Smart Mode reaches a feasible target size and reports the actual output', async ({ page }) => {
    await page.goto('/image-compressor.html');
    await page.locator('#file').setInputFiles({ name: 'qa-small.png', mimeType: 'image/png', buffer: tinyPng() });
    await expect(page.locator('#preview')).toBeVisible();
    await page.locator('#target').fill('1');
    await page.locator('#compress').click();
    await expect(page.locator('#status')).toContainText('Target reached');
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.(webp|jpg)$/);
    const bytes = await downloadedBytes(download);
    expect(bytes.length).toBeGreaterThan(0);
  });

  test('rejects non-image and corrupt image files with clear feedback', async ({ page }) => {
    await page.goto('/image-compressor.html');
    await page.locator('#file').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('not an image') });
    await expect(page.locator('#originalInfo')).toContainText('Please choose an image file.');
    await page.locator('#file').setInputFiles({ name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('not a real PNG') });
    await expect(page.locator('#originalInfo')).toContainText('Could not open this image.');
    await expect(page.locator('#preview')).toBeHidden();
    await expect(page.locator('#download')).toBeHidden();
  });
});

test.describe('Document Studio', () => {
  test('adds a page and updates the page count and preview', async ({ page }) => {
    await page.goto('/document-studio.html');
    await expect(page.locator('#editArea .doc-page')).toHaveCount(1);
    await page.locator('#editArea .doc-page').first().fill('InfoJano QA document');
    await page.locator('#addPageBtn').click();
    await expect(page.locator('#editArea .doc-page')).toHaveCount(2);
    await expect(page.locator('#pageCount')).toContainText('2');
    await expect(page.locator('#previewStack')).toContainText('InfoJano QA document');
  });


  test('downloads editable HTML with a valid script closing tag', async ({ page }) => {
    await page.goto('/document-studio.html');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadHtmlBtn').click();
    const download = await downloadPromise;
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const html = Buffer.concat(chunks).toString('utf8');
    expect(html).toContain('<script src="site-header.js" defer></script>');
    expect(html).toContain('</body></html>');
  });

  test('changes page settings and zoom without losing document content', async ({ page }) => {
    await page.goto('/document-studio.html');
    await page.locator('#editArea .doc-page').first().fill('Keep this text');
    await page.locator('#orientation').selectOption('landscape');
    await page.locator('#zoomIn').click();
    await expect(page.locator('#zoomLabel')).toContainText('110%');
    await expect(page.locator('#previewStack')).toContainText('Keep this text');
  });
});

test.describe('QR Scanner', () => {
  test('decodes a QR PNG created by the Normal QR Maker and enables result actions', async ({ page }) => {
    const payload = 'https://example.com/scanner-qa?source=infojano';
    await page.goto('/qr-maker.html');
    await page.locator('#content').fill(payload);
    await page.locator('#generate-button').click();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#qr a.qr-download[download$=".png"]').click();
    const bytes = await downloadedBytes(await downloadPromise);

    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'infojano-qr.png', mimeType: 'image/png', buffer: bytes });
    await expect(page.locator('#preview')).toBeVisible();
    await page.locator('#read').click();
    await expect(page.locator('#image-status')).toContainText('QR code read');
    await expect(page.locator('#result')).toHaveValue(payload);
    await expect(page.locator('#copy')).toBeEnabled();
    await expect(page.locator('#make')).toBeEnabled();
  });

  test('previews an uploaded image and keeps the result actions disabled until a code is read', async ({ page }) => {
    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'qa-image.png', mimeType: 'image/png', buffer: tinyPng() });
    await expect(page.locator('#preview')).toBeVisible();
    await expect(page.locator('#image-status')).toContainText('Image ready');
    await expect(page.locator('#copy')).toBeDisabled();
    await expect(page.locator('#make')).toBeDisabled();
  });
});

test.describe('Social QR Maker', () => {
  test('normalizes valid profile usernames and rejects a URL from another platform', async ({ page }) => {
    await page.goto('/social-qr-maker.html');
    const result = await page.evaluate(() => {
      const valid = window.ijNormalizeSocialProfileUrl('instagram', '@infojano');
      let invalidRejected = false;
      try { window.ijNormalizeSocialProfileUrl('instagram', 'https://example.com/profile'); }
      catch (error) { invalidRejected = true; }
      return { valid, invalidRejected };
    });
    expect(result.valid).toBe('https://www.instagram.com/infojano');
    expect(result.invalidRejected).toBe(true);
  });

  test('requires profile data before generating a social QR', async ({ page }) => {
    await page.goto('/social-qr-maker.html');
    await page.locator('#social-platform').selectOption('instagram');
    await page.locator('#social-build-button').click();
    await expect(page.locator('#social-status')).toContainText('Enter a username, phone number or profile link');
  });

  test('builds a Link-in-Bio page URL with the supplied public profile data', async ({ page }) => {
    await page.goto('/social-qr-maker.html');
    await page.locator('#ij-qr-mode').selectOption('linkbio');
    await page.locator('#ij-hub-name').fill('InfoJano QA');
    await page.locator('#ij-hub-bio').fill('Helpful online tools');
    await page.locator('#ij-hub-instagram').fill('https://www.instagram.com/infojano');
    await page.locator('#social-build-button').click();
    await expect(page.locator('#social-status')).toContainText('Social Media QR Code is ready');
    const generated = new URL(await page.locator('#content').inputValue());
    expect(generated.pathname).toContain('social-qr-maker.html');
    const encoded = generated.searchParams.get('hub');
    expect(encoded).toBeTruthy();
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const data = JSON.parse(Buffer.from(normalized, 'base64').toString('utf8'));
    expect(data.n).toBe('InfoJano QA');
    expect(data.b).toBe('Helpful online tools');
    expect(data.l).toEqual([['Instagram', 'https://www.instagram.com/infojano']]);
  });

  test('builds a Social Link Hub QR payload with validated platform links', async ({ page }) => {
    await page.goto('/social-qr-maker.html');
    await page.locator('#ij-qr-mode').selectOption('bundle');
    await page.locator('#bundle-name').fill('InfoJano QA');
    await page.locator('#bundle-instagram').fill('@infojano');
    await page.locator('#bundle-youtube').fill('@infojano-channel');
    await page.locator('#social-build-button').click();
    await expect(page.locator('#social-status')).toContainText('Social Media QR Code is ready');
    const encodedUrl = await page.locator('#content').inputValue();
    const hub = new URL(encodedUrl).searchParams.get('hub');
    expect(hub).toBeTruthy();
    const normalized = hub.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(Buffer.from(normalized, 'base64').toString('utf8'));
    expect(decoded.n).toBe('InfoJano QA');
    expect(decoded.l).toEqual([
      ['Instagram', 'https://www.instagram.com/infojano'],
      ['YouTube', 'https://www.youtube.com/@infojano-channel']
    ]);
  });
});

test.describe('PDF Page Extractor', () => {
  test('shows the selection controls and starts with extraction disabled', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await expect(page.locator('#file')).toBeVisible();
    await expect(page.locator('#range')).toBeVisible();
    await expect(page.locator('#extract')).toBeDisabled();
    await expect(page.locator('#downloads')).toContainText('Your extracted PDF will appear here');
  });
});

test.describe('Barcode Scanner landing page', () => {
  test('explains scan limitations and exposes scanner and QR tool routes', async ({ page }) => {
    await page.goto('/barcode-scanner-online.html');
    await expect(page.getByRole('heading', { name: /Free Online Barcode Scanner/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Open Barcode Scanner/i })).toHaveAttribute('href', 'qr-scanner.html');
    await expect(page.locator('main')).toContainText('Support also depends on the browser');
  });
});


const ALL_HTML_PAGES = [
  "404.html",
  "aadhaar-card-print.html",
  "add-subtract-date-calculator.html",
  "age-in-days-calculator.html",
  "age.html",
  "ayushman-card-print.html",
  "backups/InfoJano-Ayushman-VoterID-FINAL-LOCKED-2026-10-19.html",
  "barcode-scanner-online.html",
  "bengali-number-to-words.html",
  "birthday-countdown-calculator.html",
  "bmi-calculation-guide.html",
  "bmi-health-guide.html",
  "bmi-healthy-weight-range.html",
  "bmi-weight-categories.html",
  "bmi.html",
  "bmr-calculator.html",
  "bulk-number-to-words.html",
  "bulk-qr-generator.html",
  "business-days-calculator.html",
  "cheque-amount-in-words.html",
  "contact-qr-code-generator.html",
  "contact.html",
  "countdown-studio.html",
  "countdown-timer-bangladesh.html",
  "countdown-timer-india.html",
  "countdown-timer-usa.html",
  "currency-converter.html",
  "custom-qr-code-generator.html",
  "date-difference.html",
  "date-duration-calculator.html",
  "day-of-week-born-calculator.html",
  "days-between-dates-calculator.html",
  "decimal-number-to-words.html",
  "digital-ration-card-print.html",
  "discount-pt-br.html",
  "discount.html",
  "document-studio.html",
  "dollars-in-words.html",
  "elapsed-time-calculator-guide.html",
  "email-qr-code-generator.html",
  "emi.html",
  "exam-marks-percentage-calculator.html",
  "extract-pdf-pages.html",
  "google-maps-location-qr-code-generator.html",
  "gst-calculator.html",
  "hindi-number-to-words.html",
  "id-card-print-studio.html",
  "image-compressor.html",
  "image-resizer.html",
  "image-to-pdf.html",
  "increase-decrease-by-percentage-calculator.html",
  "index.html",
  "lakh-crore-converter.html",
  "loan-eligibility.html",
  "loan-interest.html",
  "million-billion-converter.html",
  "number-to-words-for-cheque.html",
  "number-to-words-indian.html",
  "number-to-words-international.html",
  "number-to-words-uppercase.html",
  "number-to-words.html",
  "ordinal-number-converter.html",
  "original-price-before-discount-calculator.html",
  "passport-id-photo-resizer.html",
  "password-generator.html",
  "pdf-to-jpg.html",
  "percent-of-number-calculator.html",
  "percentage-change.html",
  "percentage-decrease-calculator.html",
  "percentage-difference-calculator.html",
  "percentage-increase-calculator.html",
  "percentage-of-percentage-calculator.html",
  "percentage-pt-br.html",
  "percentage-to-decimal-converter.html",
  "percentage-to-fraction-converter.html",
  "percentage.html",
  "phone-number-qr-code-generator.html",
  "photo-print-studio.html",
  "print-document-image-resizer.html",
  "privacy-policy.html",
  "profit-loss-percentage-calculator.html",
  "qr-choice.html",
  "qr-maker.html",
  "qr-scanner.html",
  "remove-gst-from-total-calculator.html",
  "repeated-percentage-change-calculator.html",
  "resize-image-by-percentage.html",
  "resize-image-for-website.html",
  "resize-image-to-pixels.html",
  "reverse-percentage-calculator.html",
  "rupees-in-words.html",
  "savings.html",
  "sms-qr-code-generator.html",
  "social-media-image-resizer.html",
  "social-qr-maker.html",
  "successive-percentage-change-calculator.html",
  "target-marks-calculator.html",
  "text-counter.html",
  "text-qr-code-generator.html",
  "time-calculator.html",
  "tip-calculator.html",
  "unit-converter.html",
  "upi-payment-qr-code-generator.html",
  "url-qr-code-generator.html",
  "url-toolkit.html",
  "vcard-qr-code-generator.html",
  "voter-id-card-print.html",
  "what-happened-on-my-birthday.html",
  "what-percent-calculator.html",
  "whatsapp-qr-code-generator.html",
  "wifi-qr-code-generator.html",
  "word-converter.html",
  "word-to-jpg.html",
  "word-to-pdf.html",
  "word-to-png.html",
  "words-to-number-converter.html",
  "work-hours-calculator.html"
];

test('all published HTML routes return a document with a page title', async ({ request }) => {
  test.setTimeout(60000);
  const failures = [];
  for (const route of ALL_HTML_PAGES) {
    try {
      const response = await request.get('/' + route, { timeout: 8000 });
      if (!response.ok()) failures.push(route + ': HTTP ' + response.status());
      else {
        const html = await response.text();
        const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        if (!title || !title[1].replace(/<[^>]*>/g, '').trim()) failures.push(route + ': empty document title');
      }
    } catch (error) {
      failures.push(route + ': ' + error.message);
    }
  }
  expect(failures, failures.join('\\n')).toEqual([]);
});


test.describe('Everyday utility calculators', () => {
  test('converts metres to kilometres and validates numeric input', async ({ page }) => {
    await page.goto('/unit-converter.html');
    await page.locator('#category').selectOption('length');
    await page.locator('#value').fill('1500');
    await page.getByRole('button', { name: 'Convert' }).click();
    await expect(page.locator('#result')).toContainText('1.5 Kilometre');
    await page.locator('#value').fill('');
    await page.getByRole('button', { name: 'Convert' }).click();
    await expect(page.locator('#result')).toContainText('Please enter a valid number');
  });

  test('calculates a tip and per-person split', async ({ page }) => {
    await page.goto('/tip-calculator.html');
    await page.locator('#bill').fill('1000');
    await page.locator('#tip').fill('10');
    await page.locator('#people').fill('2');
    await page.getByRole('button', { name: 'Calculate Tip' }).click();
    await expect(page.locator('#result')).toContainText('₹550');
  });

  test('splits a taxed bill by custom weighted shares', async ({ page }) => {
    await page.goto('/tip-calculator.html');
    await page.locator('#bill').fill('1000');
    await page.locator('#tip').fill('10');
    await page.locator('#people').fill('2');
    await page.locator('#taxRate').fill('5');
    await page.locator('#tipBasis').selectOption('after-tax');
    await page.locator('#splitMode').selectOption('custom');
    await page.locator('#customShares input').nth(0).fill('2');
    await page.locator('#customShares input').nth(1).fill('1');
    await page.getByRole('button', { name: 'Calculate Tip' }).click();
    await expect(page.locator('#result')).toContainText('₹1,155');
    await expect(page.locator('#result')).toContainText('Person 1 (2 shares): ₹770');
    await expect(page.locator('#result')).toContainText('Person 2 (1 share): ₹385');
  });

  test('shows the amount collected above the bill when shares are rounded up', async ({ page }) => {
    await page.goto('/tip-calculator.html');
    await page.locator('#bill').fill('100');
    await page.locator('#tip').fill('0');
    await page.locator('#people').fill('3');
    await page.locator('#rounding').selectOption('up-5');
    await page.getByRole('button', { name: 'Calculate Tip' }).click();
    await expect(page.locator('#result')).toContainText('Total of rounded shares');
    await expect(page.locator('#result')).toContainText('₹105');
    await expect(page.locator('#result')).toContainText('Rounding difference');
    await expect(page.locator('#result')).toContainText('+₹5');
  });

  test('counts words, characters and paragraphs from entered text', async ({ page }) => {
    await page.goto('/text-counter.html');
    await page.locator('#text').fill('Hello world.\n\nInfoJano tools!');
    await expect(page.locator('#words')).toHaveText('4');
    await expect(page.locator('#chars')).toHaveText('29');
    await expect(page.locator('#paragraphs')).toHaveText('2');
  });

  test('calculates overnight time difference and subtracts break time', async ({ page }) => {
    await page.goto('/time-calculator.html');
    await page.locator('#start').fill('22:00');
    await page.locator('#end').fill('06:00');
    await page.locator('#break-duration').fill('30');
    await page.locator('#calculate-time-btn').click();
    await expect(page.locator('#result')).toContainText('7h 30m');
  });

  test('converts an entered number to words', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-num').fill('125');
    await expect(page.locator('#nw-output')).toContainText(/one hundred|one hundred and twenty five/i);
  });

  test('uses the selected Indian or International number grouping and matches supported currency art', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await expect(page.locator('.ij-currency-flags [role="img"]')).toHaveCount(2);
    await expect(page.locator('.ij-currency-symbols b')).toHaveCount(2);
    await expect(page.locator('.ij-currency-symbols b').nth(0)).toHaveText('₹');
    await expect(page.locator('.ij-currency-symbols b').nth(1)).toHaveText(String.fromCharCode(36));
    await page.locator('#nw-system').selectOption('indian');
    await page.locator('#nw-num').fill('1234567');
    await expect(page.locator('#nw-output')).toHaveText('Twelve lakh thirty-four thousand five hundred sixty-seven');
    await page.locator('#nw-system').selectOption('international');
    await expect(page.locator('#nw-output')).toHaveText('One million two hundred thirty-four thousand five hundred sixty-seven');
  });

  test('formats USD cheque amounts and rejects more than two decimal places', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-system').selectOption('indian');
    await page.locator('#nw-mode').selectOption('cheque');
    await page.locator('#nw-currency').selectOption('USD');
    await page.locator('#nw-num').fill('1234.50');
    await expect(page.locator('#nw-output')).toHaveText('One thousand two hundred thirty-four dollars and fifty cents only');
    await page.locator('#nw-num').fill('123.456');
    await expect(page.locator('#nw-output')).toContainText('up to 2 decimal places');
  });

  test('enforces the Roman numeral range', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-mode').selectOption('roman');
    await page.locator('#nw-num').fill('3999');
    await expect(page.locator('#nw-output')).toHaveText('MMMCMXCIX');
    await page.locator('#nw-num').fill('4000');
    await expect(page.locator('#nw-output')).toHaveText('Roman numerals support 1–3999');
  });

  test('converts a bulk list and reports invalid rows without stopping the list', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-mode').selectOption('plain');
    await page.locator('#nw-bulk').fill('125\n1000\ninvalid');
    await page.locator('#nw-bulkgo').click();
    await expect(page.locator('#nw-bulkresult output')).toContainText('125 — One hundred twenty-five');
    await expect(page.locator('#nw-bulkresult output')).toContainText('1000 — One thousand');
    await expect(page.locator('#nw-bulkresult output')).toContainText('invalid — Error:');
  });

  test('converts English number phrases to Indian digits', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
    await page.locator('#sys').selectOption('indian');
    await page.locator('#n').fill('twelve lakh thirty-four thousand five hundred sixty-seven');
    await expect(page.locator('#out')).toHaveText('12,34,567');
  });

  test('converts negative decimals and currency cheque wording back to digits', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await page.locator('#n').fill('minus twelve point five');
    await expect(page.locator('#out')).toHaveText('-12.5');
    await page.locator('#mode').selectOption('cheque');
    await page.locator('#cur').selectOption('INR');
    await page.locator('#n').fill('one thousand two hundred rupees and fifty paise');
    await expect(page.locator('#out')).toHaveText('₹1,200.50 only');
  });

  test('shows a clear error for unsupported number words', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await page.locator('#n').fill('one bazillion');
    await expect(page.locator('#out')).toHaveText('Unsupported word: bazillion');
  });

  test('calculates date difference for a known date pair', async ({ page }) => {
    await page.goto('/date-difference.html');
    await page.locator('#startText').fill('01-01-2026');
    await page.locator('#endText').fill('11-01-2026');
    await page.locator('button').filter({hasText:'Calculate Difference'}).click();
    await expect(page.locator('#result')).toContainText('10 days');
  });

  test('calculates a default work shift with an unpaid break', async ({ page }) => {
    await page.goto('/work-hours-calculator.html');
    await expect(page.locator('#net-total')).toContainText('7h 30m');
    await expect(page.locator('#message')).toContainText('valid shift');
  });
});


test.describe('EMI Calculator', () => {
  test('calculates zero-interest monthly instalments and validates loan amount', async ({ page }) => {
    await page.goto('/emi.html');
    await page.locator('#amount').fill('120000');
    await expect(page.locator('#amount')).toHaveValue('120000');
    await page.locator('#rate').fill('0');
    await expect(page.locator('#rate')).toHaveValue('0');
    await page.locator('#tenure').fill('12');
    await expect(page.locator('#tenure')).toHaveValue('12');
    await page.locator('#tenureUnit').selectOption('months');
    await expect(page.locator('#tenureUnit')).toHaveValue('months');
    await expect(page.locator('#monthsValue')).toContainText('12 Months');
    await page.locator('#calculateBtn').click();
    await expect(page.locator('#emiValue')).toContainText('10,000');
    await expect(page.locator('#monthsValue')).toContainText('12 Months');
    await page.locator('#amount').fill('0');
    await page.locator('#calculateBtn').click();
    await expect(page.locator('#emi-error')).toContainText('Enter a valid loan amount');
  });
});


test.describe('Loan Interest Calculator', () => {
  test('calculates simple interest and rejects negative principal', async ({ page }) => {
    await page.goto('/loan-interest.html');
    await page.locator('#principal').fill('100000');
    await page.locator('#rate').fill('12');
    await page.locator('#years').fill('2');
    await page.locator('#calculate-button').click();
    await expect(page.locator('#interest-result')).toContainText('24,000');
    await expect(page.locator('#total-result')).toContainText('1,24,000');
    await page.locator('#principal').fill('-1');
    await page.locator('#calculate-button').click();
    await expect(page.locator('#result-status')).toContainText('valid non-negative values');
  });
});


test.describe('PDF and document conversion tools', () => {
  test('converts an uploaded image into a valid downloadable PDF', async ({ page }) => {
    await page.goto('/image-to-pdf.html');
    await page.locator('#files').setInputFiles({ name: 'page.png', mimeType: 'image/png', buffer: tinyPng() });
    await expect(page.locator('#preview .ij-image-preview-card')).toHaveCount(1);
    await page.locator('#make').click();
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 8).toString('ascii')).toBe('%PDF-1.4');
  });

  test('combines two uploaded images into a two-page PDF', async ({ page }) => {
    await page.goto('/image-to-pdf.html');
    await page.locator('#files').setInputFiles([
      { name: 'first-page.png', mimeType: 'image/png', buffer: tinyPng() },
      { name: 'second-page.png', mimeType: 'image/png', buffer: sampleWidePng() }
    ]);
    await expect(page.locator('#preview .ij-image-preview-card')).toHaveCount(2);
    await expect(page.locator('#status')).toContainText('All 2 image(s) added. Preview ready.');
    await page.locator('#make').click();
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPageCount();
    }, bytes.toString('base64'));
    expect(pageCount).toBe(2);
  });

  test('keeps PDF-to-JPG conversion disabled until a PDF is loaded', async ({ page }) => {
    await page.goto('/pdf-to-jpg.html');
    await expect(page.locator('#file')).toBeVisible();
    await expect(page.locator('#convert')).toBeDisabled();
    await expect(page.locator('#zip')).toBeDisabled();
  });

  test('converts a selected PDF page into a valid JPG download', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.goto('/pdf-to-jpg.html');
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(2);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await page.locator('#dpi').selectOption('72');
    await page.locator('#format').selectOption('jpeg');
    await page.locator('#convert').click();
    await expect(page.locator('#downloads a')).toHaveCount(1);
    await expect(page.locator('#downloads')).toContainText('InfoJano-page-002.jpg');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 3).toString('hex')).toBe('ffd8ff');
    const dimensions = await decodeImageDimensions(page, bytes);
    expect(dimensions).toEqual({ width: 200, height: 200 });
    await expect(page.locator('#status')).toContainText('Done. 1 image(s) created.');
  });

  test('rejects an out-of-range PDF page selection and disables conversion', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'one-page.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(1);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeDisabled();
    await expect(page.locator('#status')).toContainText('Page numbers must be between 1 and 1.');
  });
});


test.describe('Scanner and PDF extraction end-to-end', () => {
  test('reads a QR image created by the InfoJano QR Maker', async ({ page }) => {
    const payload = 'https://example.com/infojano-scanner-qa';
    await page.goto('/qr-maker.html');
    await page.locator('#content').fill(payload);
    await page.locator('#generate-button').click();
    await expect(page.locator('#qr img[alt="Generated QR code preview"]')).toBeVisible();
    const qrDownloadPromise = page.waitForEvent('download');
    await page.locator('#qr a.qr-download[download$=".png"]').click();
    const qrBytes = await downloadedBytes(await qrDownloadPromise);

    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'infojano-qr.png', mimeType: 'image/png', buffer: qrBytes });
    await page.locator('#read').click();
    await expect(page.locator('#result')).toHaveValue(payload);
    await expect(page.locator('#copy')).toBeEnabled();
    await expect(page.locator('#make')).toBeEnabled();
  });

  test('extracts a selected page from a generated two-page PDF', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(2);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    await expect(page.locator('#downloads a')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const extractedBytes = await downloadedBytes(await downloadPromise);
    expect(extractedBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const extractedBase64 = extractedBytes.toString('base64');
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(bytes);
      return pdf.getPageCount();
    }, extractedBase64);
    expect(pageCount).toBe(1);
  });
});


test.describe('Document Studio export workflows', () => {
  test('exports valid PNG and JPEG page images', async ({ page }) => {
    await page.addInitScript(() => {
      window.html2canvas = async () => {
        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 16;
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        return canvas;
      };
    });
    await page.goto('/document-studio.html');
    await page.locator('#editArea .doc-page').first().fill('Export verification');
    for (const item of [
      { button: '#pngBtn', name: /infojano-document-page-1\.png$/, signature: '\x89PNG\r\n\x1a\n' },
      { button: '#jpgBtn', name: /infojano-document-page-1\.jpg$/, signature: '\xff\xd8\xff' }
    ]) {
      const downloadPromise = page.waitForEvent('download');
      await page.locator(item.button).click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(item.name);
      const bytes = await downloadedBytes(download);
      expect(bytes.subarray(0, item.signature.length).equals(Buffer.from(item.signature, 'binary'))).toBe(true);
    }
    await expect(page.locator('#status')).toContainText('Image export complete');
  });

  test('opens the browser print flow for PDF saving', async ({ page }) => {
    await page.addInitScript(() => {
      window.__printCalls = 0;
      window.print = () => { window.__printCalls += 1; };
    });
    await page.goto('/document-studio.html');
    await page.locator('#pdfBtn').click();
    await expect(page.locator('#status')).toContainText('Select Save as PDF');
    await expect.poll(() => page.evaluate(() => window.__printCalls)).toBe(1);
    await expect.poll(() => page.evaluate(() => Array.from(document.querySelectorAll('style')).some(style => style.textContent.includes('@page{size: A4 portrait;margin:0}')))).toBe(true);
  });
});


test.describe('Barcode decoding fallback integration', () => {
  test('shows a decoded barcode string returned by the multi-format decoder', async ({ page }) => {
    await page.route('https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js', route => route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.ZXing = { BrowserMultiFormatReader: class { async decodeFromImageElement() { return { getText: () => '0123456789012' }; } reset() {} } };`
    }));
    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'barcode-test.png', mimeType: 'image/png', buffer: tinyPng() });
    await page.locator('#read').click();
    await expect(page.locator('#result')).toHaveValue('0123456789012');
    await expect(page.locator('#image-status')).toContainText('QR code read');
  });
});


test.describe('QR Scanner failure handling', () => {
  test('shows a clear message when an image contains no decodable code', async ({ page }) => {
    await page.addInitScript(() => {
      window.ZXing = {
        BrowserMultiFormatReader: class {
          async decodeFromImageElement() { throw new Error('NotFoundException'); }
          reset() {}
        }
      };
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'blank-image.png', mimeType: 'image/png', buffer: tinyPng() });
    await page.locator('#read').click();
    await expect(page.locator('#image-status')).toContainText('Could not read this image');
  });

  test('handles camera permission denial without leaving controls stuck', async ({ page }) => {
    await page.addInitScript(() => {
      window.ZXing = { BrowserMultiFormatReader: class { async decodeFromVideoDevice() { throw new DOMException('Permission denied', 'NotAllowedError'); } } };
      Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } }
      });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('Could not start camera');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
  });
});

test.describe('Document Studio dependency failure handling', () => {
  test('reports an unavailable image export engine and re-enables the export button', async ({ page }) => {
    await page.route('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', route => route.abort());
    await page.goto('/document-studio.html');
    await page.locator('#pngBtn').click();
    await expect(page.locator('#status')).toContainText('Could not load image export engine');
    await expect(page.locator('#pngBtn')).toBeEnabled();
  });
});

test.describe('QR Scanner camera lifecycle', () => {
  test('reports when camera APIs are unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: undefined });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('does not support camera access');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
  });

  test('stops an active camera session and restores controls', async ({ page }) => {
    await page.route('https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js', route => route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.__cameraStops = 0; window.ZXing = { BrowserMultiFormatReader: class { async decodeFromVideoDevice() { return { stop: () => { window.__cameraStops += 1; } }; } reset() {} } };`
    }));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia: async () => ({ getTracks: () => [] }) }
      });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('Camera is active');
    await expect(page.locator('#start')).toBeDisabled();
    await expect(page.locator('#stop')).toBeEnabled();
    await page.locator('#stop').click();
    await expect(page.locator('#camera-status')).toHaveText('Camera is stopped.');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
    await expect.poll(() => page.evaluate(() => window.__cameraStops)).toBe(1);
  });
});

test.describe('PDF Page Extractor additional edge cases', () => {
  test('rejects a damaged PDF without enabling extraction', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.locator('#file').setInputFiles({
      name: 'damaged.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.7\nnot-a-valid-pdf')
    });
    await expect(page.locator('#status')).toContainText('Could not read this PDF');
    await expect(page.locator('#extract')).toBeDisabled();
    await expect(page.locator('.page-card')).toHaveCount(0);
  });


  test('labels page checkboxes and keeps extracted pages in original document order', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([300, 300]);
      pdf.addPage([400, 400]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'three-page-order.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(3);
    await expect(page.getByRole('checkbox', { name: 'Select page 1' })).toBeVisible();
    await page.locator('#range').fill('3, 1');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    const pageSizes = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPages().map(p => p.getSize());
    }, bytes.toString('base64'));
    expect(pageSizes.map(s => Math.round(s.width))).toEqual([200, 400]);
  });

  test('extracts a multi-page range and validates the resulting page count', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([240, 240]);
      pdf.addPage([280, 280]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'three-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(3);
    await page.locator('#range').fill('1-2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    await expect(page.locator('#downloads a')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPageCount();
    }, bytes.toString('base64'));
    expect(pageCount).toBe(2);
  });

  test('shows range syntax and bounds errors without crashing the page', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    // Wait for the asynchronous PDF parsing/rendering handler to finish before testing range validation.
    await expect(page.locator('#status')).toContainText('PDF ready. Select the pages you want to extract.');
    await page.locator('#range').fill('1-x');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#status')).toContainText('Enter pages like 1-3, 6, 9-11');
    await page.locator('#range').fill('3');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#status')).toContainText('Page numbers must be between 1 and 2');
    await expect(page.locator('#extract')).toBeDisabled();
  });
});

test.describe('Image Compressor successful output', () => {
  test('exports an image with the exact advanced pixel dimensions', async ({ page }) => {
    await page.goto('/image-compressor.html');
    await page.locator('#file').setInputFiles({
      name: 'dimensions-source.png',
      mimeType: 'image/png',
      buffer: samplePng()
    });
    await expect(page.locator('#originalInfo')).toContainText('Dimensions: 2 × 2 px');
    await page.locator('#advancedModeTab').click();
    await page.locator('#resizeMode').selectOption('pixels');
    await page.locator('#keepRatio').uncheck();
    await page.locator('#advancedWidth').fill('3');
    await page.locator('#advancedHeight').fill('4');
    await page.locator('#advancedFormat').selectOption('image/png');
    await page.locator('#compress').click();
    await expect(page.locator('#ijOutputDimensions')).toHaveText('3 × 4 px');
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    const image = PNG.sync.read(bytes);
    expect(image.width).toBe(3);
    expect(image.height).toBe(4);
  });
});
);
    await page.locator('#nw-mode').selectOption('plain');
    await page.locator('#nw-system').selectOption('indian');
    await page.locator('#nw-num').fill('1234567');
    await expect(page.locator('#nw-output')).toHaveText('Twelve lakh thirty-four thousand five hundred sixty-seven');
    await page.locator('#nw-system').selectOption('international');
    await expect(page.locator('#nw-output')).toHaveText('One million two hundred thirty-four thousand five hundred sixty-seven');
  });

  test('formats USD cheque amounts and rejects more than two decimal places', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-system').selectOption('indian');
    await page.locator('#nw-mode').selectOption('cheque');
    await page.locator('#nw-currency').selectOption('USD');
    await page.locator('#nw-num').fill('1234.50');
    await expect(page.locator('#nw-output')).toHaveText('One thousand two hundred thirty-four dollars and fifty cents only');
    await page.locator('#nw-num').fill('123.456');
    await expect(page.locator('#nw-output')).toContainText('up to 2 decimal places');
  });

  test('enforces the Roman numeral range', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-mode').selectOption('roman');
    await page.locator('#nw-num').fill('3999');
    await expect(page.locator('#nw-output')).toHaveText('MMMCMXCIX');
    await page.locator('#nw-num').fill('4000');
    await expect(page.locator('#nw-output')).toHaveText('Roman numerals support 1–3999');
  });

  test('converts a bulk list and reports invalid rows without stopping the list', async ({ page }) => {
    await page.goto('/number-to-words.html');
    await page.locator('#nw-mode').selectOption('plain');
    await page.locator('#nw-bulk').fill('125\n1000\ninvalid');
    await page.locator('#nw-bulkgo').click();
    await expect(page.locator('#nw-bulkresult output')).toContainText('125 — One hundred twenty-five');
    await expect(page.locator('#nw-bulkresult output')).toContainText('1000 — One thousand');
    await expect(page.locator('#nw-bulkresult output')).toContainText('invalid — Error:');
  });

  test('converts English number phrases to Indian digits', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
    await page.locator('#sys').selectOption('indian');
    await page.locator('#n').fill('twelve lakh thirty-four thousand five hundred sixty-seven');
    await expect(page.locator('#out')).toHaveText('12,34,567');
  });

  test('converts negative decimals and currency cheque wording back to digits', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await page.locator('#n').fill('minus twelve point five');
    await expect(page.locator('#out')).toHaveText('-12.5');
    await page.locator('#mode').selectOption('cheque');
    await page.locator('#cur').selectOption('INR');
    await page.locator('#n').fill('one thousand two hundred rupees and fifty paise');
    await expect(page.locator('#out')).toHaveText('₹1,200.50 only');
  });

  test('shows a clear error for unsupported number words', async ({ page }) => {
    await page.goto('/words-to-number-converter.html');
    await page.locator('#n').fill('one bazillion');
    await expect(page.locator('#out')).toHaveText('Unsupported word: bazillion');
  });

  test('calculates date difference for a known date pair', async ({ page }) => {
    await page.goto('/date-difference.html');
    await page.locator('#startText').fill('01-01-2026');
    await page.locator('#endText').fill('11-01-2026');
    await page.locator('button').filter({hasText:'Calculate Difference'}).click();
    await expect(page.locator('#result')).toContainText('10 days');
  });

  test('calculates a default work shift with an unpaid break', async ({ page }) => {
    await page.goto('/work-hours-calculator.html');
    await expect(page.locator('#net-total')).toContainText('7h 30m');
    await expect(page.locator('#message')).toContainText('valid shift');
  });
});


test.describe('EMI Calculator', () => {
  test('calculates zero-interest monthly instalments and validates loan amount', async ({ page }) => {
    await page.goto('/emi.html');
    await page.locator('#amount').fill('120000');
    await expect(page.locator('#amount')).toHaveValue('120000');
    await page.locator('#rate').fill('0');
    await expect(page.locator('#rate')).toHaveValue('0');
    await page.locator('#tenure').fill('12');
    await expect(page.locator('#tenure')).toHaveValue('12');
    await page.locator('#tenureUnit').selectOption('months');
    await expect(page.locator('#tenureUnit')).toHaveValue('months');
    await expect(page.locator('#monthsValue')).toContainText('12 Months');
    await page.locator('#calculateBtn').click();
    await expect(page.locator('#emiValue')).toContainText('10,000');
    await expect(page.locator('#monthsValue')).toContainText('12 Months');
    await page.locator('#amount').fill('0');
    await page.locator('#calculateBtn').click();
    await expect(page.locator('#emi-error')).toContainText('Enter a valid loan amount');
  });
});


test.describe('Loan Interest Calculator', () => {
  test('calculates simple interest and rejects negative principal', async ({ page }) => {
    await page.goto('/loan-interest.html');
    await page.locator('#principal').fill('100000');
    await page.locator('#rate').fill('12');
    await page.locator('#years').fill('2');
    await page.locator('#calculate-button').click();
    await expect(page.locator('#interest-result')).toContainText('24,000');
    await expect(page.locator('#total-result')).toContainText('1,24,000');
    await page.locator('#principal').fill('-1');
    await page.locator('#calculate-button').click();
    await expect(page.locator('#result-status')).toContainText('valid non-negative values');
  });
});


test.describe('PDF and document conversion tools', () => {
  test('converts an uploaded image into a valid downloadable PDF', async ({ page }) => {
    await page.goto('/image-to-pdf.html');
    await page.locator('#files').setInputFiles({ name: 'page.png', mimeType: 'image/png', buffer: tinyPng() });
    await expect(page.locator('#preview .ij-image-preview-card')).toHaveCount(1);
    await page.locator('#make').click();
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 8).toString('ascii')).toBe('%PDF-1.4');
  });

  test('combines two uploaded images into a two-page PDF', async ({ page }) => {
    await page.goto('/image-to-pdf.html');
    await page.locator('#files').setInputFiles([
      { name: 'first-page.png', mimeType: 'image/png', buffer: tinyPng() },
      { name: 'second-page.png', mimeType: 'image/png', buffer: sampleWidePng() }
    ]);
    await expect(page.locator('#preview .ij-image-preview-card')).toHaveCount(2);
    await expect(page.locator('#status')).toContainText('All 2 image(s) added. Preview ready.');
    await page.locator('#make').click();
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPageCount();
    }, bytes.toString('base64'));
    expect(pageCount).toBe(2);
  });

  test('keeps PDF-to-JPG conversion disabled until a PDF is loaded', async ({ page }) => {
    await page.goto('/pdf-to-jpg.html');
    await expect(page.locator('#file')).toBeVisible();
    await expect(page.locator('#convert')).toBeDisabled();
    await expect(page.locator('#zip')).toBeDisabled();
  });

  test('converts a selected PDF page into a valid JPG download', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.goto('/pdf-to-jpg.html');
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(2);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await page.locator('#dpi').selectOption('72');
    await page.locator('#format').selectOption('jpeg');
    await page.locator('#convert').click();
    await expect(page.locator('#downloads a')).toHaveCount(1);
    await expect(page.locator('#downloads')).toContainText('InfoJano-page-002.jpg');
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 3).toString('hex')).toBe('ffd8ff');
    const dimensions = await decodeImageDimensions(page, bytes);
    expect(dimensions).toEqual({ width: 200, height: 200 });
    await expect(page.locator('#status')).toContainText('Done. 1 image(s) created.');
  });

  test('rejects an out-of-range PDF page selection and disables conversion', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'one-page.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(1);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeDisabled();
    await expect(page.locator('#status')).toContainText('Page numbers must be between 1 and 1.');
  });
});


test.describe('Scanner and PDF extraction end-to-end', () => {
  test('reads a QR image created by the InfoJano QR Maker', async ({ page }) => {
    const payload = 'https://example.com/infojano-scanner-qa';
    await page.goto('/qr-maker.html');
    await page.locator('#content').fill(payload);
    await page.locator('#generate-button').click();
    await expect(page.locator('#qr img[alt="Generated QR code preview"]')).toBeVisible();
    const qrDownloadPromise = page.waitForEvent('download');
    await page.locator('#qr a.qr-download[download$=".png"]').click();
    const qrBytes = await downloadedBytes(await qrDownloadPromise);

    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'infojano-qr.png', mimeType: 'image/png', buffer: qrBytes });
    await page.locator('#read').click();
    await expect(page.locator('#result')).toHaveValue(payload);
    await expect(page.locator('#copy')).toBeEnabled();
    await expect(page.locator('#make')).toBeEnabled();
  });

  test('extracts a selected page from a generated two-page PDF', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(2);
    await page.locator('#range').fill('2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    await expect(page.locator('#downloads a')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const extractedBytes = await downloadedBytes(await downloadPromise);
    expect(extractedBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const extractedBase64 = extractedBytes.toString('base64');
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(bytes);
      return pdf.getPageCount();
    }, extractedBase64);
    expect(pageCount).toBe(1);
  });
});


test.describe('Document Studio export workflows', () => {
  test('exports valid PNG and JPEG page images', async ({ page }) => {
    await page.addInitScript(() => {
      window.html2canvas = async () => {
        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 16;
        const context = canvas.getContext('2d');
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        return canvas;
      };
    });
    await page.goto('/document-studio.html');
    await page.locator('#editArea .doc-page').first().fill('Export verification');
    for (const item of [
      { button: '#pngBtn', name: /infojano-document-page-1\.png$/, signature: '\x89PNG\r\n\x1a\n' },
      { button: '#jpgBtn', name: /infojano-document-page-1\.jpg$/, signature: '\xff\xd8\xff' }
    ]) {
      const downloadPromise = page.waitForEvent('download');
      await page.locator(item.button).click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(item.name);
      const bytes = await downloadedBytes(download);
      expect(bytes.subarray(0, item.signature.length).equals(Buffer.from(item.signature, 'binary'))).toBe(true);
    }
    await expect(page.locator('#status')).toContainText('Image export complete');
  });

  test('opens the browser print flow for PDF saving', async ({ page }) => {
    await page.addInitScript(() => {
      window.__printCalls = 0;
      window.print = () => { window.__printCalls += 1; };
    });
    await page.goto('/document-studio.html');
    await page.locator('#pdfBtn').click();
    await expect(page.locator('#status')).toContainText('Select Save as PDF');
    await expect.poll(() => page.evaluate(() => window.__printCalls)).toBe(1);
    await expect.poll(() => page.evaluate(() => Array.from(document.querySelectorAll('style')).some(style => style.textContent.includes('@page{size: A4 portrait;margin:0}')))).toBe(true);
  });
});


test.describe('Barcode decoding fallback integration', () => {
  test('shows a decoded barcode string returned by the multi-format decoder', async ({ page }) => {
    await page.route('https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js', route => route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.ZXing = { BrowserMultiFormatReader: class { async decodeFromImageElement() { return { getText: () => '0123456789012' }; } reset() {} } };`
    }));
    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'barcode-test.png', mimeType: 'image/png', buffer: tinyPng() });
    await page.locator('#read').click();
    await expect(page.locator('#result')).toHaveValue('0123456789012');
    await expect(page.locator('#image-status')).toContainText('QR code read');
  });
});


test.describe('QR Scanner failure handling', () => {
  test('shows a clear message when an image contains no decodable code', async ({ page }) => {
    await page.addInitScript(() => {
      window.ZXing = {
        BrowserMultiFormatReader: class {
          async decodeFromImageElement() { throw new Error('NotFoundException'); }
          reset() {}
        }
      };
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#file').setInputFiles({ name: 'blank-image.png', mimeType: 'image/png', buffer: tinyPng() });
    await page.locator('#read').click();
    await expect(page.locator('#image-status')).toContainText('Could not read this image');
  });

  test('handles camera permission denial without leaving controls stuck', async ({ page }) => {
    await page.addInitScript(() => {
      window.ZXing = { BrowserMultiFormatReader: class { async decodeFromVideoDevice() { throw new DOMException('Permission denied', 'NotAllowedError'); } } };
      Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } }
      });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('Could not start camera');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
  });
});

test.describe('Document Studio dependency failure handling', () => {
  test('reports an unavailable image export engine and re-enables the export button', async ({ page }) => {
    await page.route('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', route => route.abort());
    await page.goto('/document-studio.html');
    await page.locator('#pngBtn').click();
    await expect(page.locator('#status')).toContainText('Could not load image export engine');
    await expect(page.locator('#pngBtn')).toBeEnabled();
  });
});

test.describe('QR Scanner camera lifecycle', () => {
  test('reports when camera APIs are unavailable', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: undefined });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('does not support camera access');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
  });

  test('stops an active camera session and restores controls', async ({ page }) => {
    await page.route('https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js', route => route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.__cameraStops = 0; window.ZXing = { BrowserMultiFormatReader: class { async decodeFromVideoDevice() { return { stop: () => { window.__cameraStops += 1; } }; } reset() {} } };`
    }));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia: async () => ({ getTracks: () => [] }) }
      });
    });
    await page.goto('/qr-scanner.html');
    await page.locator('#start').click();
    await expect(page.locator('#camera-status')).toContainText('Camera is active');
    await expect(page.locator('#start')).toBeDisabled();
    await expect(page.locator('#stop')).toBeEnabled();
    await page.locator('#stop').click();
    await expect(page.locator('#camera-status')).toHaveText('Camera is stopped.');
    await expect(page.locator('#start')).toBeEnabled();
    await expect(page.locator('#stop')).toBeDisabled();
    await expect.poll(() => page.evaluate(() => window.__cameraStops)).toBe(1);
  });
});

test.describe('PDF Page Extractor additional edge cases', () => {
  test('rejects a damaged PDF without enabling extraction', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.locator('#file').setInputFiles({
      name: 'damaged.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.7\nnot-a-valid-pdf')
    });
    await expect(page.locator('#status')).toContainText('Could not read this PDF');
    await expect(page.locator('#extract')).toBeDisabled();
    await expect(page.locator('.page-card')).toHaveCount(0);
  });


  test('labels page checkboxes and keeps extracted pages in original document order', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([300, 300]);
      pdf.addPage([400, 400]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'three-page-order.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(3);
    await expect(page.getByRole('checkbox', { name: 'Select page 1' })).toBeVisible();
    await page.locator('#range').fill('3, 1');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    const pageSizes = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPages().map(p => p.getSize());
    }, bytes.toString('base64'));
    expect(pageSizes.map(s => Math.round(s.width))).toEqual([200, 400]);
  });

  test('extracts a multi-page range and validates the resulting page count', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([240, 240]);
      pdf.addPage([280, 280]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'three-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    await expect(page.locator('.page-card')).toHaveCount(3);
    await page.locator('#range').fill('1-2');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#extract')).toBeEnabled();
    await page.locator('#extract').click();
    await expect(page.locator('#downloads a')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloads a').click();
    const bytes = await downloadedBytes(await downloadPromise);
    expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const pageCount = await page.evaluate(async base64 => {
      const raw = atob(base64);
      const data = Uint8Array.from(raw, c => c.charCodeAt(0));
      const pdf = await PDFLib.PDFDocument.load(data);
      return pdf.getPageCount();
    }, bytes.toString('base64'));
    expect(pageCount).toBe(2);
  });

  test('shows range syntax and bounds errors without crashing the page', async ({ page }) => {
    await page.goto('/extract-pdf-pages.html');
    await page.waitForFunction(() => !!(window.PDFLib && window.PDFLib.PDFDocument));
    const pdfBytes = await page.evaluate(async () => {
      const pdf = await PDFLib.PDFDocument.create();
      pdf.addPage([200, 200]);
      pdf.addPage([200, 200]);
      return Array.from(await pdf.save());
    });
    await page.locator('#file').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(pdfBytes)
    });
    // Wait for the asynchronous PDF parsing/rendering handler to finish before testing range validation.
    await expect(page.locator('#status')).toContainText('PDF ready. Select the pages you want to extract.');
    await page.locator('#range').fill('1-x');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#status')).toContainText('Enter pages like 1-3, 6, 9-11');
    await page.locator('#range').fill('3');
    await page.locator('#range').press('Tab');
    await expect(page.locator('#status')).toContainText('Page numbers must be between 1 and 2');
    await expect(page.locator('#extract')).toBeDisabled();
  });
});

test.describe('Image Compressor successful output', () => {
  test('exports an image with the exact advanced pixel dimensions', async ({ page }) => {
    await page.goto('/image-compressor.html');
    await page.locator('#file').setInputFiles({
      name: 'dimensions-source.png',
      mimeType: 'image/png',
      buffer: samplePng()
    });
    await expect(page.locator('#originalInfo')).toContainText('Dimensions: 2 × 2 px');
    await page.locator('#advancedModeTab').click();
    await page.locator('#resizeMode').selectOption('pixels');
    await page.locator('#keepRatio').uncheck();
    await page.locator('#advancedWidth').fill('3');
    await page.locator('#advancedHeight').fill('4');
    await page.locator('#advancedFormat').selectOption('image/png');
    await page.locator('#compress').click();
    await expect(page.locator('#ijOutputDimensions')).toHaveText('3 × 4 px');
    await expect(page.locator('#download')).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download').click();
    const bytes = await downloadedBytes(await downloadPromise);
    const image = PNG.sync.read(bytes);
    expect(image.width).toBe(3);
    expect(image.height).toBe(4);
  });
});
