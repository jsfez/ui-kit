import { argosScreenshot } from '@argos-ci/puppeteer';

describe('ViewSwitcher', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/view-switcher`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/View 1');
    await argosScreenshot(page, 'ViewSwitcher');
  });
});
