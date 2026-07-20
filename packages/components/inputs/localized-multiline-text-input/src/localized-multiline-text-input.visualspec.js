import { argosScreenshot } from '@argos-ci/puppeteer';

describe('LocalizedMultilineTextInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/localized-multiline-text-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'LocalizedMultilineTextInput');
  });
});
