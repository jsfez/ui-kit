import { argosScreenshot } from '@argos-ci/puppeteer';

describe('MultilineTextInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/multiline-text-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'MultilineTextInput');
  });
});
