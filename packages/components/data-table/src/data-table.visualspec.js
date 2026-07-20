import { argosScreenshot } from '@argos-ci/puppeteer';

describe('DataTable', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/data-table`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/default');
    await argosScreenshot(page, 'DataTable');
  });
});
