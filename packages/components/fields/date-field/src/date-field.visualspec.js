import { argosScreenshot } from '@argos-ci/puppeteer';

describe('DateField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/date-field`);
  });

  it('DateField', async () => {
    await page.waitForSelector('text/Release Date');
    await argosScreenshot(page, 'DateField');
  });
});
