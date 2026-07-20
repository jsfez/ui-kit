import { argosScreenshot } from '@argos-ci/puppeteer';

describe('IconButton', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/icon-button`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/A label text');
    await argosScreenshot(page, 'IconButton');
  });
});
