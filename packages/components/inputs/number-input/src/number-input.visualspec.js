import { argosScreenshot } from '@argos-ci/puppeteer';

describe('NumberInput', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/number-input`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/minimal');
    await argosScreenshot(page, 'NumberInput');
  });
});
