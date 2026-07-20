import { argosScreenshot } from '@argos-ci/puppeteer';

describe('QuickFilters', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/quick-filters`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Renders an active + inactive item');
    await argosScreenshot(page, 'QuickFilters');
  });
});
