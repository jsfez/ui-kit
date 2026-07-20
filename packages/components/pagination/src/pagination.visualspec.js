import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Pagination', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/pagination`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/');
    await argosScreenshot(page, 'Pagination');
  });
});
