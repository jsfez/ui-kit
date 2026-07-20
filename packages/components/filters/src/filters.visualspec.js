import { argosScreenshot } from '@argos-ci/puppeteer';

describe('FiltersList', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/filters`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Filters');
    await argosScreenshot(page, 'Filters');
  });
});
