import { argosScreenshot } from '@argos-ci/puppeteer';

describe('Text', () => {
  beforeAll(async () => {
    await page.goto(`${globalThis.HOST}/text`);
  });

  it('Default', async () => {
    await page.waitForSelector('text/Headline - h1');
    await argosScreenshot(page, 'Text');
  });
});
