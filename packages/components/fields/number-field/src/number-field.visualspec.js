import { argosScreenshot } from '@argos-ci/puppeteer';

describe('NumberField', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/number-field`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Age');
    await argosScreenshot(page, 'NumberField');
  });
});
