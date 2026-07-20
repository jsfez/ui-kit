import { argosScreenshot } from '@argos-ci/puppeteer';

describe('TimeField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/time-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Release Time');
    await argosScreenshot(page, 'TimeField');
  });
});
