import { argosScreenshot } from '@argos-ci/puppeteer';

describe('DateTimeField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/date-time-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Release Date');
    await argosScreenshot(page, 'DateTimeField');
  });
});
