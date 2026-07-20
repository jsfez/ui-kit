import { argosScreenshot } from '@argos-ci/puppeteer';

describe('PrimaryButton', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/primary-button`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/A label text');
    await argosScreenshot(page, 'PrimaryButton');
  });
});
