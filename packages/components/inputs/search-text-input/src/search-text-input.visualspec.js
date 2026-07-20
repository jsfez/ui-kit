import { argosScreenshot } from '@argos-ci/puppeteer';

describe('SearchTextInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/search-text-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/hello world how are you');
    await argosScreenshot(page, 'SearchTextInput');
  });
});
