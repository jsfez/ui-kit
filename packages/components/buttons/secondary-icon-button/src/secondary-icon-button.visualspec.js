import { argosScreenshot } from '@argos-ci/puppeteer';

describe('SecondaryIconButton', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/secondary-icon-button`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/A label text');
    await argosScreenshot(page, 'SecondaryIconButton');
  });
});
