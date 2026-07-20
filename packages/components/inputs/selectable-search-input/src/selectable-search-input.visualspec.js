import { argosScreenshot } from '@argos-ci/puppeteer';

describe('SelectableSearchInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/selectable-search-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/hello world');
    await argosScreenshot(page, 'SelectableSearchInput');
  });
});
