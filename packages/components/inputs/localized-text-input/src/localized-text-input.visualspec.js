import { argosScreenshot } from '@argos-ci/puppeteer';

describe('LocalizedTextInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/localized-text-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/hello world');
    await argosScreenshot(page, 'LocalizedTextInput');
  });
});
