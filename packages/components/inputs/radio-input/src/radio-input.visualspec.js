import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Radio', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/radio-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Apples');
    await argosScreenshot(page, 'Radio');
  });
});
