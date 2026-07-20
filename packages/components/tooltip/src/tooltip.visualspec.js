import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Tooltip', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/tooltip`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Closed');
    await argosScreenshot(page, 'Tooltip');
  });
});
