import { argosScreenshot } from '@argos-ci/puppeteer';

describe('DateRangeField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/date-range-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Discounted days');
    await argosScreenshot(page, 'DateRangeField');
  });
});
