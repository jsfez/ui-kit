import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Toggle', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/toggle`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Default');
    await argosScreenshot(page, 'Toggle');
  });
});
